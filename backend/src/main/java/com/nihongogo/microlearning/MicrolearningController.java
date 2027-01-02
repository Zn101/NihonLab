package com.nihongogo.microlearning;

import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.ApiResponse;
import com.nihongogo.content.LearningCardEntity;
import com.nihongogo.content.LearningCardRepository;
import com.nihongogo.streak.StreakService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;

/**
 * FR-17, FR-18 / UC-13 (SRS v1.3):
 * Backed by MySQL (user_card_schedules, user_card_review_logs, user_streaks).
 */
@RestController
@RequestMapping({"/api/v1/microlearning", "/api/microlearning"})
public class MicrolearningController {

    private static final int BACKLOG_PAUSE_THRESHOLD = 25;
    private static final int[] INTERVAL_LADDER_DAYS = {1, 3, 7, 14, 30, 60};

    private final UserRepository userRepository;
    private final LearningCardRepository cardRepository;
    private final UserCardScheduleRepository scheduleRepository;
    private final UserCardReviewLogRepository reviewLogRepository;
    private final StreakService streakService;

    public MicrolearningController(
            UserRepository userRepository,
            LearningCardRepository cardRepository,
            UserCardScheduleRepository scheduleRepository,
            UserCardReviewLogRepository reviewLogRepository,
            StreakService streakService
    ) {
        this.userRepository = userRepository;
        this.cardRepository = cardRepository;
        this.scheduleRepository = scheduleRepository;
        this.reviewLogRepository = reviewLogRepository;
        this.streakService = streakService;
    }

    @GetMapping("/session")
    public ApiResponse<Map<String, Object>> getFiveCardSession(
            Authentication authentication,
            @RequestParam(required = false) Long unitId
    ) {
        User user = requireUser(authentication);
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        long dueBacklog = scheduleRepository.countByUserIdAndNextReviewDateLessThanEqual(user.getId(), today);
        boolean newCardsPaused = dueBacklog > BACKLOG_PAUSE_THRESHOLD;

        List<LearningCardEntity> cards = unitId != null
                ? cardRepository.findByUnitIdOrderByCardOrderAsc(unitId)
                : cardRepository.findAll().stream().limit(5).toList();

        return ApiResponse.ok(Map.of(
                "sessionSize", Math.min(5, cards.size()),
                "maxDailyReviews", user.getDailyReviewCap(),
                "dueBacklogCount", dueBacklog,
                "newCardsPaused", newCardsPaused,
                "intervalLadderDays", INTERVAL_LADDER_DAYS,
                "cards", cards.stream().limit(5).toList()
        ));
    }

    @PostMapping("/cards/{cardId}/answer")
    public ApiResponse<Map<String, Object>> submitCardAnswer(
            Authentication authentication,
            @PathVariable Long cardId,
            @RequestBody CardAnswerRequest request
    ) {
        User user = requireUser(authentication);
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));

        UserCardSchedule schedule = scheduleRepository.findByUserIdAndCardId(user.getId(), cardId)
                .orElseGet(() -> {
                    UserCardSchedule s = new UserCardSchedule();
                    s.setUserId(user.getId());
                    s.setCardId(cardId);
                    return s;
                });

        int previousInterval = schedule.getIntervalDays();
        int nextIntervalDays = computeNextIntervalDays(previousInterval, request.correct(), request.tooHard());

        schedule.setIntervalDays(nextIntervalDays);
        schedule.setNextReviewDate(today.plusDays(nextIntervalDays));
        schedule.setIsSaved(request.saved());
        schedule.setIsTooHard(request.tooHard());
        schedule.setLastQuizPassed(request.correct());
        schedule.setLastReviewedAt(Instant.now());
        scheduleRepository.save(schedule);

        // Log for SRS v1.3 Metric 3 (7-Day Delayed Retention Accuracy)
        UserCardReviewLog log = new UserCardReviewLog();
        log.setUserId(user.getId());
        log.setCardId(cardId);
        log.setScheduledIntervalDays(previousInterval);
        log.setPassed(request.correct() && !request.tooHard());
        reviewLogRepository.save(log);

        return ApiResponse.ok(Map.of(
                "cardId", cardId,
                "nextIntervalDays", nextIntervalDays,
                "nextReviewDate", schedule.getNextReviewDate(),
                "mastered", nextIntervalDays >= 60 && request.correct() && !request.tooHard(),
                "saved", request.saved()
        ));
    }

    @PostMapping("/session/complete")
    public ApiResponse<Map<String, Object>> completeSession(
            Authentication authentication,
            @RequestBody SessionCompleteRequest request
    ) {
        User user = requireUser(authentication);
        if (user.getFirstLessonCompletedAt() == null) {
            user.setFirstLessonCompletedAt(Instant.now());
            userRepository.save(user);
        }
        StreakService.StreakUpdateResult streakResult = streakService.recordCompletedActivity(user);
        return ApiResponse.ok(Map.of(
                "correctCount", request.correctCount(),
                "totalCards", request.totalCards(),
                "currentStreak", streakResult.streak().getCurrentStreak(),
                "freezeShields", streakResult.streak().getFreezeShields(),
                "incrementedToday", streakResult.incrementedToday()
        ));
    }

    private User requireUser(Authentication auth) {
        return userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new SecurityException("User not found"));
    }

    private int computeNextIntervalDays(int currentDays, boolean correct, boolean tooHard) {
        if (tooHard || !correct) {
            return currentDays >= 14 ? 3 : 1;
        }
        for (int step : INTERVAL_LADDER_DAYS) {
            if (step > currentDays) {
                return step;
            }
        }
        return 60;
    }

    public record CardAnswerRequest(
            boolean correct,
            boolean tooHard,
            boolean saved,
            int currentIntervalDays
    ) {}

    public record SessionCompleteRequest(
            Long unitId,
            int correctCount,
            int totalCards,
            int durationSeconds
    ) {}
}

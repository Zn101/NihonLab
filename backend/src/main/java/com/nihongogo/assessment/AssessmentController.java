package com.nihongogo.assessment;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.ApiResponse;
import com.nihongogo.common.DomainEnums.ReviewStatus;
import com.nihongogo.streak.StreakService;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;

/**
 * FR-09, FR-10, FR-11, FR-12, FR-13 (SRS v1.3):
 * Real MySQL-backed N5-Style Practice Checkpoints (>= 80% overall & >= 60% per section),
 * Result History, instant pre-approved option_explanations, and 60-day Mistake Notebook.
 */
@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    private static final int[] INTERVAL_LADDER = {1, 3, 7, 14, 30, 60};

    private final UserRepository userRepository;
    private final QuestionSetRepository questionSetRepository;
    private final QuestionSetItemRepository questionSetItemRepository;
    private final QuestionRepository questionRepository;
    private final TestAttemptRepository testAttemptRepository;
    private final MistakeReviewRepository mistakeReviewRepository;
    private final StreakService streakService;
    private final ObjectMapper objectMapper;

    public AssessmentController(
            UserRepository userRepository,
            QuestionSetRepository questionSetRepository,
            QuestionSetItemRepository questionSetItemRepository,
            QuestionRepository questionRepository,
            TestAttemptRepository testAttemptRepository,
            MistakeReviewRepository mistakeReviewRepository,
            StreakService streakService,
            ObjectMapper objectMapper
    ) {
        this.userRepository = userRepository;
        this.questionSetRepository = questionSetRepository;
        this.questionSetItemRepository = questionSetItemRepository;
        this.questionRepository = questionRepository;
        this.testAttemptRepository = testAttemptRepository;
        this.mistakeReviewRepository = mistakeReviewRepository;
        this.streakService = streakService;
        this.objectMapper = objectMapper;
    }

    @GetMapping("/question-sets")
    public ApiResponse<List<QuestionSetEntity>> listQuestionSets() {
        return ApiResponse.ok(questionSetRepository.findByIsPublishedTrueOrderByIdAsc());
    }

    @GetMapping("/question-sets/{setId}")
    public ApiResponse<Map<String, Object>> startQuestionSet(@PathVariable Long setId) throws Exception {
        QuestionSetEntity set = questionSetRepository.findById(setId)
                .orElseThrow(() -> new IllegalArgumentException("Question set not found: " + setId));

        List<QuestionSetItemEntity> items = questionSetItemRepository.findByQuestionSetIdOrderByDisplayOrderAsc(setId);
        List<Map<String, Object>> sanitizedQuestions = new ArrayList<>();

        for (QuestionSetItemEntity item : items) {
            QuestionEntity q = questionRepository.findById(item.getQuestionId()).orElse(null);
            if (q == null || q.getReviewStatus() != ReviewStatus.PUBLISHED) continue;

            // Strip correct_answer & option_explanations before returning to Learner
            Map<String, Object> qDto = new LinkedHashMap<>();
            qDto.put("id", q.getId());
            qDto.put("section", q.getJlptSectionType().name());
            qDto.put("topicTag", q.getTopicTag());
            qDto.put("questionText", q.getQuestionText());
            qDto.put("mediaAudioUrl", q.getMediaAudioUrl());
            qDto.put("readingPassage", q.getReadingPassage());
            qDto.put("options", objectMapper.readValue(q.getOptionsJson(), new TypeReference<Map<String, String>>() {}));
            sanitizedQuestions.add(qDto);
        }

        return ApiResponse.ok(Map.of(
                "questionSetId", set.getId(),
                "setType", set.getSetType().name(),
                "title", objectMapper.readTree(set.getTitleI18n()),
                "label", "N5-Style Practice",
                "timeLimitMinutes", set.getTimeLimitMinutes(),
                "passOverallPercent", set.getPassOverallPercent(),
                "minSectionPercent", set.getMinSectionPercent(),
                "questions", sanitizedQuestions
        ));
    }

    @PostMapping("/question-sets/{setId}/submit")
    @Transactional
    public ApiResponse<Map<String, Object>> submitAttempt(
            Authentication authentication,
            @PathVariable Long setId,
            @RequestBody Map<Long, String> answers
    ) throws Exception {
        User user = requireUser(authentication);
        QuestionSetEntity set = questionSetRepository.findById(setId)
                .orElseThrow(() -> new IllegalArgumentException("Question set not found: " + setId));

        List<QuestionSetItemEntity> items = questionSetItemRepository.findByQuestionSetIdOrderByDisplayOrderAsc(setId);
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));

        int totalCorrect = 0;
        int totalQuestions = 0;
        Map<String, int[]> sectionTotals = new LinkedHashMap<>();
        Set<String> weakTopicTags = new LinkedHashSet<>();
        List<Map<String, Object>> gradedDetails = new ArrayList<>();

        for (QuestionSetItemEntity item : items) {
            QuestionEntity q = questionRepository.findById(item.getQuestionId()).orElse(null);
            if (q == null || q.getReviewStatus() != ReviewStatus.PUBLISHED) continue;

            totalQuestions++;
            String chosen = answers.get(q.getId());
            boolean isCorrect = chosen != null && chosen.equalsIgnoreCase(q.getCorrectAnswer());
            if (isCorrect) totalCorrect++;

            String sec = q.getJlptSectionType().name();
            sectionTotals.computeIfAbsent(sec, k -> new int[2]);
            sectionTotals.get(sec)[1]++;
            if (isCorrect) {
                sectionTotals.get(sec)[0]++;
            } else {
                weakTopicTags.add(q.getTopicTag());
                upsertMistake(user.getId(), q.getId(), today);
            }

            Map<String, Object> optExplanations = objectMapper.readValue(
                    q.getOptionExplanationsI18n(), new TypeReference<>() {}
            );
            Map<String, Object> detail = new LinkedHashMap<>();
            detail.put("questionId", q.getId());
            detail.put("section", sec);
            detail.put("chosenOption", chosen);
            detail.put("correctOption", q.getCorrectAnswer());
            detail.put("isCorrect", isCorrect);
            detail.put("optionExplanations", optExplanations);
            gradedDetails.add(detail);
        }

        Map<String, Integer> sectionPercentMap = new LinkedHashMap<>();
        int minSectionAchieved = 100;
        for (var entry : sectionTotals.entrySet()) {
            int pct = entry.getValue()[1] == 0 ? 0 : (int) Math.round((entry.getValue()[0] * 100.0) / entry.getValue()[1]);
            sectionPercentMap.put(entry.getKey(), pct);
            if (pct < minSectionAchieved) {
                minSectionAchieved = pct;
            }
        }
        if (sectionTotals.isEmpty()) minSectionAchieved = 0;

        int overallPercent = totalQuestions == 0 ? 0 : (int) Math.round((totalCorrect * 100.0) / totalQuestions);
        boolean passed = overallPercent >= set.getPassOverallPercent()
                && minSectionAchieved >= set.getMinSectionPercent();

        TestAttemptEntity attempt = new TestAttemptEntity();
        attempt.setUserId(user.getId());
        attempt.setQuestionSetId(set.getId());
        attempt.setTotalScore(totalCorrect);
        attempt.setMaxScore(totalQuestions);
        attempt.setOverallPercent(overallPercent);
        attempt.setMinSectionAchievedPercent(minSectionAchieved);
        attempt.setPassed(passed);
        attempt.setSectionScoresJson(objectMapper.writeValueAsString(sectionPercentMap));
        attempt.setWeakTopicTagsJson(objectMapper.writeValueAsString(weakTopicTags));
        attempt.setSubmittedAt(Instant.now());
        TestAttemptEntity savedAttempt = testAttemptRepository.save(attempt);

        streakService.recordCompletedActivity(user);

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("attemptId", savedAttempt.getId());
        payload.put("questionSetId", set.getId());
        payload.put("label", "N5-Style Practice");
        payload.put("overallPercent", overallPercent);
        payload.put("minSectionAchievedPercent", minSectionAchieved);
        payload.put("passed", passed);
        payload.put("passOverallPercent", set.getPassOverallPercent());
        payload.put("minSectionPercent", set.getMinSectionPercent());
        payload.put("sectionScores", sectionPercentMap);
        payload.put("weakTopicTags", weakTopicTags);
        payload.put("details", gradedDetails);
        return ApiResponse.ok(payload);
    }

    @GetMapping("/history")
    public ApiResponse<List<TestAttemptEntity>> getResultHistory(Authentication authentication) {
        User user = requireUser(authentication);
        return ApiResponse.ok(testAttemptRepository.findByUserIdOrderBySubmittedAtDesc(user.getId()));
    }

    @GetMapping("/mistakes/due")
    public ApiResponse<Map<String, Object>> getDueMistakeReviews(Authentication authentication) throws Exception {
        User user = requireUser(authentication);
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        List<MistakeReviewEntity> allMistakes = mistakeReviewRepository.findByUserIdOrderByNextReviewDateAsc(user.getId());

        List<Map<String, Object>> items = new ArrayList<>();
        for (MistakeReviewEntity m : allMistakes.stream().limit(user.getDailyReviewCap()).toList()) {
            QuestionEntity q = questionRepository.findById(m.getQuestionId()).orElse(null);
            if (q == null) continue;
            Map<String, Object> dto = new LinkedHashMap<>();
            dto.put("mistakeId", m.getId());
            dto.put("questionId", q.getId());
            dto.put("questionText", q.getQuestionText());
            dto.put("topicTag", q.getTopicTag());
            dto.put("options", objectMapper.readValue(q.getOptionsJson(), new TypeReference<Map<String, String>>() {}));
            dto.put("correctOption", q.getCorrectAnswer());
            dto.put("explanation", objectMapper.readTree(q.getExplanationI18n()));
            dto.put("intervalDays", m.getIntervalDays());
            dto.put("nextReviewDate", m.getNextReviewDate());
            dto.put("dueToday", !m.getNextReviewDate().isAfter(today));
            items.add(dto);
        }

        return ApiResponse.ok(Map.of(
                "maxDailyReviews", user.getDailyReviewCap(),
                "intervalLadderDays", List.of(1, 3, 7, 14, 30, 60),
                "items", items
        ));
    }

    @PostMapping("/mistakes/{mistakeId}/review")
    @Transactional
    public ApiResponse<Map<String, Object>> submitMistakeReview(
            Authentication authentication,
            @PathVariable Long mistakeId,
            @RequestBody MistakeReviewRequest req
    ) {
        User user = requireUser(authentication);
        MistakeReviewEntity m = mistakeReviewRepository.findById(mistakeId)
                .orElseThrow(() -> new IllegalArgumentException("Mistake record not found: " + mistakeId));
        if (!m.getUserId().equals(user.getId())) {
            throw new SecurityException("Unauthorized mistake review");
        }
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        int nextInterval;
        if (!req.passed()) {
            nextInterval = m.getIntervalDays() >= 14 ? 3 : 1;
            m.setWrongCount(m.getWrongCount() + 1);
            m.setNextReviewDate(today.plusDays(nextInterval));
            m.setStatus("ACTIVE");
        } else {
            nextInterval = 60;
            for (int step : INTERVAL_LADDER) {
                if (step > m.getIntervalDays()) {
                    nextInterval = step;
                    break;
                }
            }
            m.setNextReviewDate(today.plusDays(nextInterval));
            m.setStatus(nextInterval >= 60 ? "LONG_TERM_MASTERED" : "ACTIVE");
        }
        m.setIntervalDays(nextInterval);
        mistakeReviewRepository.save(m);
        streakService.recordCompletedActivity(user);

        return ApiResponse.ok(Map.of(
                "mistakeId", m.getId(),
                "intervalDays", m.getIntervalDays(),
                "nextReviewDate", m.getNextReviewDate(),
                "status", m.getStatus()
        ));
    }

    private void upsertMistake(Long userId, Long questionId, LocalDate today) {
        MistakeReviewEntity m = mistakeReviewRepository.findByUserIdAndQuestionId(userId, questionId)
                .orElseGet(() -> {
                    MistakeReviewEntity fresh = new MistakeReviewEntity();
                    fresh.setUserId(userId);
                    fresh.setQuestionId(questionId);
                    fresh.setWrongCount(0);
                    return fresh;
                });
        m.setWrongCount(m.getWrongCount() + 1);
        m.setIntervalDays(m.getIntervalDays() >= 14 ? 3 : 1);
        m.setNextReviewDate(today);
        m.setStatus("ACTIVE");
        mistakeReviewRepository.save(m);
    }

    private User requireUser(Authentication auth) {
        return userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new SecurityException("User not found"));
    }

    public record MistakeReviewRequest(boolean passed) {}
}

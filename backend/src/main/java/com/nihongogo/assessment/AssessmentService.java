package com.nihongogo.assessment;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nihongogo.assessment.AssessmentDtos.*;
import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.DomainEnums.ReviewStatus;
import com.nihongogo.streak.StreakService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Business logic for N5-Style Practice Checkpoints, sectional >= 60% floor grading,
 * batched question lookups (zero N+1 queries), and 60-day Leitner SRS mistake reviews.
 */
@Service
public class AssessmentService {

    private static final Logger log = LoggerFactory.getLogger(AssessmentService.class);
    private static final int[] INTERVAL_LADDER = {1, 3, 7, 14, 30, 60};
    private static final Set<String> VALID_OPTIONS = Set.of("A", "B", "C", "D");

    private final UserRepository userRepository;
    private final QuestionSetRepository questionSetRepository;
    private final QuestionSetItemRepository questionSetItemRepository;
    private final QuestionRepository questionRepository;
    private final TestAttemptRepository testAttemptRepository;
    private final MistakeReviewRepository mistakeReviewRepository;
    private final StreakService streakService;
    private final ObjectMapper objectMapper;

    public AssessmentService(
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

    public List<QuestionSetEntity> listPublishedQuestionSets() {
        return questionSetRepository.findByIsPublishedTrueOrderByIdAsc();
    }

    public Map<String, Object> startQuestionSet(Long setId) throws Exception {
        QuestionSetEntity set = questionSetRepository.findById(setId)
                .orElseThrow(() -> new IllegalArgumentException("Question set not found: " + setId));

        List<QuestionSetItemEntity> items =
                questionSetItemRepository.findByQuestionSetIdOrderByDisplayOrderAsc(setId);
        Map<Long, QuestionEntity> questionMap = loadQuestionsById(
                items.stream().map(QuestionSetItemEntity::getQuestionId).toList()
        );

        List<SanitizedQuestionDto> sanitized = new ArrayList<>();
        for (QuestionSetItemEntity item : items) {
            QuestionEntity q = questionMap.get(item.getQuestionId());
            if (q == null || q.getReviewStatus() != ReviewStatus.PUBLISHED) continue;

            Map<String, String> options = objectMapper.readValue(q.getOptionsJson(), new TypeReference<>() {});
            sanitized.add(new SanitizedQuestionDto(
                    q.getId(),
                    q.getJlptSectionType().name(),
                    q.getTopicTag(),
                    q.getQuestionText(),
                    q.getMediaAudioUrl(),
                    q.getReadingPassage(),
                    options
            ));
        }

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("questionSetId", set.getId());
        payload.put("setType", set.getSetType().name());
        payload.put("title", objectMapper.readTree(set.getTitleI18n()));
        payload.put("label", "N5-Style Practice");
        payload.put("timeLimitMinutes", set.getTimeLimitMinutes());
        payload.put("passOverallPercent", set.getPassOverallPercent());
        payload.put("minSectionPercent", set.getMinSectionPercent());
        payload.put("questions", sanitized);
        return payload;
    }

    @Transactional
    public AttemptSubmitResponse submitAttempt(String userEmail, Long setId, Map<Long, String> rawAnswers) throws Exception {
        User user = requireUser(userEmail);
        QuestionSetEntity set = questionSetRepository.findById(setId)
                .orElseThrow(() -> new IllegalArgumentException("Question set not found: " + setId));

        Map<Long, String> answers = rawAnswers == null ? Map.of() : rawAnswers;
        for (var entry : answers.entrySet()) {
            if (entry.getValue() != null && !entry.getValue().isBlank()
                    && !VALID_OPTIONS.contains(entry.getValue().trim().toUpperCase())) {
                throw new IllegalArgumentException("Invalid answer option for question " + entry.getKey() + ": must be A, B, C, or D");
            }
        }

        List<QuestionSetItemEntity> items =
                questionSetItemRepository.findByQuestionSetIdOrderByDisplayOrderAsc(setId);
        Map<Long, QuestionEntity> questionMap = loadQuestionsById(
                items.stream().map(QuestionSetItemEntity::getQuestionId).toList()
        );

        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));

        int totalCorrect = 0;
        int totalQuestions = 0;
        Map<String, int[]> sectionTotals = new LinkedHashMap<>();
        Set<String> weakTopicTags = new LinkedHashSet<>();
        List<GradedQuestionDetail> gradedDetails = new ArrayList<>();

        for (QuestionSetItemEntity item : items) {
            QuestionEntity q = questionMap.get(item.getQuestionId());
            if (q == null || q.getReviewStatus() != ReviewStatus.PUBLISHED) continue;

            totalQuestions++;
            String chosen = answers.get(q.getId());
            String normalizedChosen = chosen == null ? null : chosen.trim().toUpperCase();
            boolean isCorrect = normalizedChosen != null && normalizedChosen.equalsIgnoreCase(q.getCorrectAnswer());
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
            gradedDetails.add(new GradedQuestionDetail(
                    q.getId(),
                    sec,
                    normalizedChosen,
                    q.getCorrectAnswer(),
                    isCorrect,
                    optExplanations
            ));
        }

        Map<String, Integer> sectionPercentMap = new LinkedHashMap<>();
        int minSectionAchieved = 100;
        for (var entry : sectionTotals.entrySet()) {
            int pct = entry.getValue()[1] == 0 ? 0
                    : (int) Math.round((entry.getValue()[0] * 100.0) / entry.getValue()[1]);
            sectionPercentMap.put(entry.getKey(), pct);
            if (pct < minSectionAchieved) {
                minSectionAchieved = pct;
            }
        }
        if (sectionTotals.isEmpty()) minSectionAchieved = 0;

        int overallPercent = totalQuestions == 0 ? 0
                : (int) Math.round((totalCorrect * 100.0) / totalQuestions);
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
        log.info("Graded attemptId={} user={} setId={} overall={}% minSection={}% passed={}",
                savedAttempt.getId(), user.getEmail(), setId, overallPercent, minSectionAchieved, passed);

        return new AttemptSubmitResponse(
                savedAttempt.getId(),
                set.getId(),
                "N5-Style Practice",
                overallPercent,
                minSectionAchieved,
                passed,
                set.getPassOverallPercent(),
                set.getMinSectionPercent(),
                sectionPercentMap,
                weakTopicTags,
                gradedDetails
        );
    }

    public List<TestAttemptEntity> getResultHistory(String userEmail, int page, int size) {
        User user = requireUser(userEmail);
        int clampedSize = Math.min(Math.max(size, 1), 100);
        Page<TestAttemptEntity> result = testAttemptRepository.findByUserIdOrderBySubmittedAtDesc(
                user.getId(), PageRequest.of(Math.max(page, 0), clampedSize)
        );
        return result.getContent();
    }

    public Map<String, Object> getDueMistakeReviews(String userEmail, int page, int size) throws Exception {
        User user = requireUser(userEmail);
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        int effectiveSize = Math.min(Math.max(size, 1), Math.max(user.getDailyReviewCap(), 1));

        Page<MistakeReviewEntity> mistakePage = mistakeReviewRepository.findByUserIdOrderByNextReviewDateAsc(
                user.getId(), PageRequest.of(Math.max(page, 0), effectiveSize)
        );
        Map<Long, QuestionEntity> questionMap = loadQuestionsById(
                mistakePage.getContent().stream().map(MistakeReviewEntity::getQuestionId).toList()
        );

        List<Map<String, Object>> items = new ArrayList<>();
        for (MistakeReviewEntity m : mistakePage.getContent()) {
            QuestionEntity q = questionMap.get(m.getQuestionId());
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

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("maxDailyReviews", user.getDailyReviewCap());
        response.put("intervalLadderDays", List.of(1, 3, 7, 14, 30, 60));
        response.put("page", mistakePage.getNumber());
        response.put("size", mistakePage.getSize());
        response.put("totalElements", mistakePage.getTotalElements());
        response.put("totalPages", mistakePage.getTotalPages());
        response.put("items", items);
        return response;
    }

    @Transactional
    public MistakeReviewResult submitMistakeReview(String userEmail, Long mistakeId, boolean passed) {
        User user = requireUser(userEmail);
        MistakeReviewEntity m = mistakeReviewRepository.findById(mistakeId)
                .orElseThrow(() -> new IllegalArgumentException("Mistake record not found: " + mistakeId));
        if (!m.getUserId().equals(user.getId())) {
            throw new SecurityException("Unauthorized mistake review");
        }
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        int nextInterval = computeNextInterval(m.getIntervalDays(), passed);
        if (!passed) {
            m.setWrongCount(m.getWrongCount() + 1);
            m.setStatus("ACTIVE");
        } else {
            m.setStatus(nextInterval >= 60 ? "LONG_TERM_MASTERED" : "ACTIVE");
        }
        m.setIntervalDays(nextInterval);
        m.setNextReviewDate(today.plusDays(nextInterval));
        mistakeReviewRepository.save(m);
        streakService.recordCompletedActivity(user);

        return new MistakeReviewResult(m.getId(), m.getIntervalDays(), m.getNextReviewDate(), m.getStatus());
    }

    int computeNextInterval(int currentInterval, boolean passed) {
        if (!passed) {
            return currentInterval >= 14 ? 3 : 1;
        }
        for (int step : INTERVAL_LADDER) {
            if (step > currentInterval) {
                return step;
            }
        }
        return 60;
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

    private Map<Long, QuestionEntity> loadQuestionsById(List<Long> ids) {
        if (ids.isEmpty()) return Map.of();
        return questionRepository.findAllById(ids).stream()
                .collect(Collectors.toMap(QuestionEntity::getId, Function.identity(), (a, b) -> a));
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new SecurityException("User not found"));
    }
}

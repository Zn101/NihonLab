package com.nihongogo.assessment;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Typed request/response DTOs for Assessment & Mistake Review endpoints (API Level 4-6).
 */
public final class AssessmentDtos {

    private AssessmentDtos() {}

    public record MistakeReviewRequest(@NotNull Boolean passed) {}

    public record SanitizedQuestionDto(
            Long id,
            String section,
            String topicTag,
            String questionText,
            String mediaAudioUrl,
            String readingPassage,
            Map<String, String> options
    ) {}

    public record GradedQuestionDetail(
            Long questionId,
            String section,
            String chosenOption,
            String correctOption,
            boolean isCorrect,
            Map<String, Object> optionExplanations
    ) {}

    public record AttemptSubmitResponse(
            Long attemptId,
            Long questionSetId,
            String label,
            int overallPercent,
            int minSectionAchievedPercent,
            boolean passed,
            int passOverallPercent,
            int minSectionPercent,
            Map<String, Integer> sectionScores,
            Set<String> weakTopicTags,
            List<GradedQuestionDetail> details
    ) {}

    public record MistakeReviewResult(
            Long mistakeId,
            int intervalDays,
            LocalDate nextReviewDate,
            String status
    ) {}
}

package com.nihongogo.assessment;

import com.nihongogo.assessment.AssessmentDtos.*;
import com.nihongogo.common.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Thin REST controller for N5-Style Practice Checkpoints, Attempt History, and 60-day Mistake Reviews.
 * Dual-mapped to /api/v1/assessments (canonical) and /api/assessments (backward-compatible).
 */
@RestController
@RequestMapping({"/api/v1/assessments", "/api/assessments"})
public class AssessmentController {

    private final AssessmentService assessmentService;

    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @GetMapping("/question-sets")
    public ApiResponse<List<QuestionSetEntity>> listQuestionSets() {
        return ApiResponse.ok(assessmentService.listPublishedQuestionSets());
    }

    @GetMapping("/question-sets/{setId}")
    public ApiResponse<Map<String, Object>> startQuestionSet(@PathVariable Long setId) throws Exception {
        return ApiResponse.ok(assessmentService.startQuestionSet(setId));
    }

    @PostMapping("/question-sets/{setId}/submit")
    public ApiResponse<AttemptSubmitResponse> submitAttempt(
            Authentication authentication,
            @PathVariable Long setId,
            @RequestBody Map<Long, String> answers
    ) throws Exception {
        return ApiResponse.ok(assessmentService.submitAttempt(authentication.getName(), setId, answers));
    }

    @GetMapping("/history")
    public ApiResponse<List<TestAttemptEntity>> getResultHistory(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return ApiResponse.ok(assessmentService.getResultHistory(authentication.getName(), page, size));
    }

    @GetMapping("/mistakes/due")
    public ApiResponse<Map<String, Object>> getDueMistakeReviews(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "25") int size
    ) throws Exception {
        return ApiResponse.ok(assessmentService.getDueMistakeReviews(authentication.getName(), page, size));
    }

    @PostMapping("/mistakes/{mistakeId}/review")
    public ApiResponse<MistakeReviewResult> submitMistakeReview(
            Authentication authentication,
            @PathVariable Long mistakeId,
            @Valid @RequestBody MistakeReviewRequest req
    ) {
        return ApiResponse.ok(assessmentService.submitMistakeReview(authentication.getName(), mistakeId, req.passed()));
    }
}

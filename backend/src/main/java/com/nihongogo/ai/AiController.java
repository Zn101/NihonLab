package com.nihongogo.ai;

import com.nihongogo.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * FR-12 / UC-09: AI Wrong-Answer Explanation (Vietnamese / English) with DB cache per (question_id, chosen_option)
 * and graceful fallback to admin-approved static explanation (NFR-06, NFR-09).
 */
@RestController
@RequestMapping({"/api/v1/ai", "/api/ai"})
public class AiController {

    private final LlmClient llmClient;

    public AiController(LlmClient llmClient) {
        this.llmClient = llmClient;
    }

    @PostMapping("/explain-wrong-answer")
    public ApiResponse<Map<String, Object>> explainWrongAnswer(@RequestBody ExplainRequest req) {
        // TODO: Check ai_explanation_caches first; enforce 20 req/hr/learner rate limit (NFR-09); log to ai_generation_logs (NFR-10)
        return ApiResponse.ok(Map.of(
                "provider", llmClient.providerName(),
                "question_id", req.questionId(),
                "chosen_option", req.chosenOption(),
                "correct_option", "B",
                "why_chosen_is_wrong_vi", "Phương án bạn chọn chưa phù hợp với ngữ pháp N5 của câu này.",
                "why_correct_is_right_vi", "Trợ từ chủ đề luôn viết bằng Hiragana は (đọc là wa).",
                "memory_tip_vi", "Mẹo nhớ: Trợ từ chủ đề 'wa' luôn viết là は, không viết わ.",
                "cached", false
        ));
    }

    public record ExplainRequest(Long questionId, String chosenOption, String locale) {}
}

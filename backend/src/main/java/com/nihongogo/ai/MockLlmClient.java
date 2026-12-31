package com.nihongogo.ai;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Zero-cost Placebo / Local Mock LLM Adapter (default).
 * Cycles through curated, SRS v1.3 schema-valid JLPT N5 questions with full 4-option explanations
 * so Admin review, JSON Schema validation, and audit logging work with $0 API cost.
 */
@Component
@ConditionalOnProperty(name = "app.llm.provider", havingValue = "mock", matchIfMissing = true)
public class MockLlmClient implements LlmClient {

    private final AtomicInteger cursor = new AtomicInteger(0);

    private static final List<String> PLACEBO_POOL = List.of(
            """
            {
              "question_text": "リンさんは 学生です。ミンさん（ ＿＿ ）学生です。",
              "options": {
                "A": "はも",
                "B": "も",
                "C": "の",
                "D": "か"
              },
              "correct_answer": "B",
              "explanation": "Trợ từ も (cũng) thay thế hoàn toàn trợ từ は khi chủ thể thứ hai có cùng tính chất.",
              "option_explanations": {
                "A": "Sai: Không bao giờ viết は và も đứng cạnh nhau (はも là lỗi ngữ pháp).",
                "B": "Đúng: も (cũng) thay thế hoàn toàn は để nối hai chủ thể cùng đặc điểm.",
                "C": "Sai: の dùng để liên kết hai danh từ sở hữu/thuộc tổ chức, không mang nghĩa 'cũng'.",
                "D": "Sai: か là trợ từ nghi vấn đặt ở cuối câu, không đặt sau chủ ngữ."
              },
              "n5_compliance_check": {
                "single_unambiguous_answer": true,
                "uses_only_n5_vocab": true
              },
              "source_unit": { "unit_id": 1, "unit_number": 1 },
              "jlpt_section_type": "GRAMMAR"
            }
            """,
            """
            {
              "question_text": "わたしは まいあさ コーヒー（ ＿＿ ）のみます。",
              "options": {
                "A": "を",
                "B": "に",
                "C": "で",
                "D": "へ"
              },
              "correct_answer": "A",
              "explanation": "Động từ のみます (uống) tác động trực tiếp lên tân ngữ コーヒー (cà phê) nên dùng trợ từ を.",
              "option_explanations": {
                "A": "Đúng: を đánh dấu tân ngữ trực tiếp (đồ uống) của ngoại động từ のみます.",
                "B": "Sai: に chỉ thời điểm cụ thể hoặc điểm đến, không đặt sau tên đồ uống.",
                "C": "Sai: で chỉ địa điểm diễn ra hành động hoặc phương tiện, không đặt sau コーヒー.",
                "D": "Sai: へ chỉ phương hướng di chuyển, không đi với のみます."
              },
              "n5_compliance_check": {
                "single_unambiguous_answer": true,
                "uses_only_n5_vocab": true
              },
              "source_unit": { "unit_id": 2, "unit_number": 2 },
              "jlpt_section_type": "GRAMMAR"
            }
            """,
            """
            {
              "question_text": "まいあさ 6時（ ＿＿ ）おきます。",
              "options": {
                "A": "を",
                "B": "に",
                "C": "で",
                "D": "も"
              },
              "correct_answer": "B",
              "explanation": "Mốc thời gian cụ thể có số (6時) luôn đi kèm trợ từ に trước động từ.",
              "option_explanations": {
                "A": "Sai: を dùng cho tân ngữ trực tiếp, không dùng cho mốc giờ giấc.",
                "B": "Đúng: に đánh dấu thời điểm cụ thể (lúc 6 giờ) diễn ra hành động おきます.",
                "C": "Sai: で chỉ nơi chốn hoặc phương tiện, không gắn sau mốc giờ 6時.",
                "D": "Sai: も mang nghĩa 'cũng', không dùng để chỉ thời điểm 'lúc 6 giờ'."
              },
              "n5_compliance_check": {
                "single_unambiguous_answer": true,
                "uses_only_n5_vocab": true
              },
              "source_unit": { "unit_id": 3, "unit_number": 3 },
              "jlpt_section_type": "GRAMMAR"
            }
            """
    );

    @Override
    public String providerName() {
        return "placebo-local";
    }

    @Override
    public LlmRawResponse generateStrictJson(String systemInstruction, String userPrompt, double temperature) {
        long start = System.currentTimeMillis();
        int idx = Math.floorMod(cursor.getAndIncrement(), PLACEBO_POOL.size());
        String json = PLACEBO_POOL.get(idx);
        int latency = (int) (System.currentTimeMillis() - start);
        return new LlmRawResponse(json, Math.max(latency, 12), 0);
    }
}

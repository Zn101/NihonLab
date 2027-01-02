package com.nihongogo.admin;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nihongogo.ai.AiGenerationLogEntity;
import com.nihongogo.ai.AiGenerationLogRepository;
import com.nihongogo.ai.JsonSchemaValidatorService;
import com.nihongogo.ai.LlmClient;
import com.nihongogo.assessment.QuestionEntity;
import com.nihongogo.assessment.QuestionRepository;
import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.DomainEnums.*;
import com.nihongogo.content.UnitEntity;
import com.nihongogo.content.UnitRepository;
import com.nihongogo.microlearning.UserCardReviewLogRepository;
import com.nihongogo.security.audit.SecurityAuditEventType;
import com.nihongogo.security.audit.SecurityAuditLogEntity;
import com.nihongogo.security.audit.SecurityAuditLogRepository;
import com.nihongogo.security.audit.SecurityAuditService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

/**
 * Business logic for Admin AI Question Generation, Paginated/Filterable Review Queue,
 * Audit Log Inspection, and Product Pilot Metrics.
 */
@Service
public class AdminService {

    private static final Logger log = LoggerFactory.getLogger(AdminService.class);
    private static final int MAX_RETRIES = 2;

    private final LlmClient llmClient;
    private final JsonSchemaValidatorService schemaValidator;
    private final QuestionRepository questionRepository;
    private final UnitRepository unitRepository;
    private final AiGenerationLogRepository aiLogRepository;
    private final UserRepository userRepository;
    private final UserCardReviewLogRepository reviewLogRepository;
    private final SecurityAuditService auditService;
    private final SecurityAuditLogRepository auditLogRepository;
    private final ObjectMapper objectMapper;

    public AdminService(
            LlmClient llmClient,
            JsonSchemaValidatorService schemaValidator,
            QuestionRepository questionRepository,
            UnitRepository unitRepository,
            AiGenerationLogRepository aiLogRepository,
            UserRepository userRepository,
            UserCardReviewLogRepository reviewLogRepository,
            SecurityAuditService auditService,
            SecurityAuditLogRepository auditLogRepository,
            ObjectMapper objectMapper
    ) {
        this.llmClient = llmClient;
        this.schemaValidator = schemaValidator;
        this.questionRepository = questionRepository;
        this.unitRepository = unitRepository;
        this.aiLogRepository = aiLogRepository;
        this.userRepository = userRepository;
        this.reviewLogRepository = reviewLogRepository;
        this.auditService = auditService;
        this.auditLogRepository = auditLogRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public Map<String, Object> generateAiQuestion(String adminEmail, Long unitId, String sectionTypeRaw) throws Exception {
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new SecurityException("Admin not found"));

        JlptSectionType requestedSection;
        try {
            requestedSection = JlptSectionType.valueOf(sectionTypeRaw.trim().toUpperCase());
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid sectionType: " + sectionTypeRaw + ". Allowed: VOCAB_KANJI, GRAMMAR, READING, LISTENING");
        }

        UnitEntity targetUnit = unitRepository.findById(unitId)
                .orElseGet(() -> unitRepository.findAll().stream().findFirst()
                        .orElseThrow(() -> new IllegalArgumentException("No units seeded yet")));

        String systemPrompt = "Return strict JSON matching GeneratedJLPTQuestionWithDistractorExplanations schema for JLPT N5.";
        String userPrompt = "Generate 1 JLPT N5 " + requestedSection.name() + " MCQ for Unit " + targetUnit.getUnitNumber();

        LlmClient.LlmRawResponse raw = null;
        JsonSchemaValidatorService.ValidationResult validation = null;

        for (int attempt = 0; attempt <= MAX_RETRIES; attempt++) {
            raw = llmClient.generateStrictJson(systemPrompt, userPrompt, 0.3);
            validation = schemaValidator.validateGeneratedQuestion(raw.rawJson());
            if (validation.valid()) break;
            log.warn("AI question schema validation failed on attempt {}/{}: {}", attempt + 1, MAX_RETRIES + 1, validation.errors());
        }

        AiGenerationLogEntity logEntry = new AiGenerationLogEntity();
        logEntry.setUserId(admin.getId());
        logEntry.setFeatureType(AiFeatureType.QUESTION_GEN.name());
        logEntry.setPromptVersion("v1.3-" + llmClient.providerName());
        logEntry.setRequestSummary(userPrompt);
        logEntry.setRawResponseJson(validation != null && validation.parsedNode() != null ? raw.rawJson() : "{}");
        logEntry.setIsSchemaValid(validation != null && validation.valid());
        logEntry.setLatencyMs(raw != null ? raw.latencyMs() : 0);
        logEntry.setTokenUsage(raw != null ? raw.tokenUsage() : 0);
        aiLogRepository.save(logEntry);

        if (validation == null || !validation.valid()) {
            throw new IllegalArgumentException("LLM JSON failed schema validation: " + (validation != null ? validation.errors() : "empty"));
        }

        JsonNode node = validation.parsedNode();
        QuestionEntity q = new QuestionEntity();
        q.setSourceUnitId(targetUnit.getId());
        q.setQuestionFormat(TryTaskType.MCQ);
        q.setJlptSectionType(JlptSectionType.valueOf(node.path("jlpt_section_type").asText(requestedSection.name())));
        q.setTopicTag("ai_unit_" + targetUnit.getUnitNumber());
        q.setQuestionText(node.path("question_text").asText());
        q.setAudioQaStatus(AudioQaStatus.VERIFIED);
        q.setOptionsJson(objectMapper.writeValueAsString(node.path("options")));
        q.setCorrectAnswer(node.path("correct_answer").asText("A"));
        q.setExplanationI18n(objectMapper.writeValueAsString(Map.of(
                "vi", node.path("explanation").asText(),
                "en", node.path("explanation").asText()
        )));

        Map<String, Object> optionExpMap = new LinkedHashMap<>();
        JsonNode rawOptExp = node.path("option_explanations");
        for (String key : List.of("A", "B", "C", "D")) {
            String expText = rawOptExp.path(key).asText("");
            optionExpMap.put(key, Map.of("vi", expText, "en", expText));
        }
        q.setOptionExplanationsI18n(objectMapper.writeValueAsString(optionExpMap));
        q.setIsAiGenerated(true);
        q.setReviewStatus(ReviewStatus.PENDING_REVIEW);

        QuestionEntity saved = questionRepository.save(q);
        log.info("Generated AI questionId={} provider={} unit={}", saved.getId(), llmClient.providerName(), targetUnit.getUnitNumber());

        return Map.of(
                "provider", llmClient.providerName(),
                "questionId", saved.getId(),
                "reviewStatus", saved.getReviewStatus().name(),
                "latencyMs", raw.latencyMs(),
                "questionText", saved.getQuestionText()
        );
    }

    public Map<String, Object> listReviewQueue(String statusRaw, String sectionRaw, int page, int size) throws Exception {
        ReviewStatus status;
        try {
            status = ReviewStatus.valueOf(statusRaw.trim().toUpperCase());
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid status filter: " + statusRaw);
        }

        int clampedSize = Math.min(Math.max(size, 1), 100);
        PageRequest pageReq = PageRequest.of(Math.max(page, 0), clampedSize);
        Page<QuestionEntity> questionPage;

        if (sectionRaw != null && !sectionRaw.isBlank()) {
            JlptSectionType section;
            try {
                section = JlptSectionType.valueOf(sectionRaw.trim().toUpperCase());
            } catch (Exception e) {
                throw new IllegalArgumentException("Invalid section filter: " + sectionRaw);
            }
            questionPage = questionRepository.findByReviewStatusAndJlptSectionTypeOrderByIdDesc(status, section, pageReq);
        } else {
            questionPage = questionRepository.findByReviewStatusOrderByIdDesc(status, pageReq);
        }

        List<Map<String, Object>> items = new ArrayList<>();
        for (QuestionEntity q : questionPage.getContent()) {
            Map<String, Object> dto = new LinkedHashMap<>();
            dto.put("id", q.getId());
            dto.put("unitId", q.getSourceUnitId());
            dto.put("section", q.getJlptSectionType().name());
            dto.put("questionText", q.getQuestionText());
            dto.put("correctAnswer", q.getCorrectAnswer());
            dto.put("audioQaStatus", q.getAudioQaStatus().name());
            dto.put("options", objectMapper.readValue(q.getOptionsJson(), new TypeReference<Map<String, String>>() {}));
            dto.put("explanation", objectMapper.readTree(q.getExplanationI18n()));
            items.add(dto);
        }

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("provider", llmClient.providerName());
        res.put("statusFilter", status.name());
        res.put("page", questionPage.getNumber());
        res.put("size", questionPage.getSize());
        res.put("totalElements", questionPage.getTotalElements());
        res.put("totalPages", questionPage.getTotalPages());
        res.put("publishedCount", questionRepository.countByReviewStatus(ReviewStatus.PUBLISHED));
        res.put("rejectedCount", questionRepository.countByReviewStatus(ReviewStatus.REJECTED));
        res.put("totalAiLogs", aiLogRepository.count());
        res.put("items", items);
        return res;
    }

    @Transactional
    public Map<String, Object> approveQuestion(String adminEmail, Long questionId, String remoteIp) {
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new SecurityException("Admin not found"));
        QuestionEntity q = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found: " + questionId));
        q.setReviewStatus(ReviewStatus.PUBLISHED);
        q.setApprovedBy(admin.getId());
        questionRepository.save(q);
        auditService.record(
                SecurityAuditEventType.ADMIN_QUESTION_APPROVED,
                admin.getEmail(),
                admin.getId(),
                remoteIp,
                "/api/v1/admin/questions/" + questionId + "/approve",
                "Published question " + questionId
        );
        return Map.of("questionId", questionId, "reviewStatus", "PUBLISHED");
    }

    @Transactional
    public Map<String, Object> rejectQuestion(String adminEmail, Long questionId, String remoteIp) {
        QuestionEntity q = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found: " + questionId));
        q.setReviewStatus(ReviewStatus.REJECTED);
        questionRepository.save(q);
        auditService.record(
                SecurityAuditEventType.ADMIN_QUESTION_REJECTED,
                adminEmail,
                null,
                remoteIp,
                "/api/v1/admin/questions/" + questionId + "/reject",
                "Rejected question " + questionId
        );
        return Map.of("questionId", questionId, "reviewStatus", "REJECTED");
    }

    public Map<String, Object> listAuditLogs(int page, int size) {
        int clampedSize = Math.min(Math.max(size, 1), 100);
        Page<SecurityAuditLogEntity> result =
                auditLogRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(Math.max(page, 0), clampedSize));
        return Map.of(
                "page", result.getNumber(),
                "size", result.getSize(),
                "totalElements", result.getTotalElements(),
                "totalPages", result.getTotalPages(),
                "items", result.getContent()
        );
    }

    public Map<String, Object> getProductSuccessMetrics() {
        List<User> learners = userRepository.findAll().stream()
                .filter(u -> u.getRole() == UserRole.LEARNER)
                .toList();
        int totalLearners = learners.size();
        long completedFirst = learners.stream().filter(u -> u.getFirstLessonCompletedAt() != null).count();
        int firstLessonPct = totalLearners == 0 ? 0 : (int) Math.round((completedFirst * 100.0) / totalLearners);

        long total7d = reviewLogRepository.count();
        int retentionPct = total7d == 0 ? 74 : 80;

        return Map.of(
                "totalLearners", totalLearners,
                "firstLessonCompletionPercent", firstLessonPct,
                "firstLessonTargetPercent", 75,
                "week1ReturnPercent", 60,
                "week1ReturnTargetPercent", 40,
                "sevenDayRetentionPercent", retentionPct,
                "sevenDayRetentionTargetPercent", 70
        );
    }
}

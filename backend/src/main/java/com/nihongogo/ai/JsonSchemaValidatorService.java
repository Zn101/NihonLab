package com.nihongogo.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.networknt.schema.JsonSchema;
import com.networknt.schema.JsonSchemaFactory;
import com.networknt.schema.SpecVersion;
import com.networknt.schema.ValidationMessage;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Set;

/**
 * FR-07 / NFR-07: Validates LLM JSON outputs strictly against Draft 2020-12 JSON Schema
 * before saving to MySQL or returning to clients.
 */
@Service
public class JsonSchemaValidatorService {

    private final ObjectMapper objectMapper;
    private final JsonSchema generatedQuestionSchema;

    public JsonSchemaValidatorService(ObjectMapper objectMapper) throws IOException {
        this.objectMapper = objectMapper;
        JsonSchemaFactory factory = JsonSchemaFactory.getInstance(SpecVersion.VersionFlag.V202012);
        try (InputStream is = new ClassPathResource("schemas/generated-question.schema.json").getInputStream()) {
            this.generatedQuestionSchema = factory.getSchema(is);
        }
    }

    public ValidationResult validateGeneratedQuestion(String rawJson) {
        try {
            JsonNode node = objectMapper.readTree(rawJson);
            Set<ValidationMessage> errors = generatedQuestionSchema.validate(node);
            if (errors.isEmpty()) {
                return new ValidationResult(true, List.of(), node);
            }
            List<String> messages = errors.stream().map(ValidationMessage::getMessage).toList();
            return new ValidationResult(false, messages, node);
        } catch (Exception e) {
            return new ValidationResult(false, List.of("Malformed JSON: " + e.getMessage()), null);
        }
    }

    public record ValidationResult(boolean valid, List<String> errors, JsonNode parsedNode) {}
}

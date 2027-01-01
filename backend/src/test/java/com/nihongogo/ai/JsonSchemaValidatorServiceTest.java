package com.nihongogo.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JsonSchemaValidatorServiceTest {

    private JsonSchemaValidatorService validator;

    @BeforeEach
    void setUp() throws Exception {
        validator = new JsonSchemaValidatorService(new ObjectMapper());
    }

    @Test
    void acceptsValidMockLlmQuestionJson() {
        MockLlmClient mockClient = new MockLlmClient();
        String rawJson = mockClient.generateStrictJson("system", "Generate N5 grammar question", 0.2).rawJson();

        JsonSchemaValidatorService.ValidationResult result = validator.validateGeneratedQuestion(rawJson);

        assertTrue(result.valid(), "Expected MockLlmClient output to satisfy schema, errors: " + result.errors());
        assertTrue(result.errors().isEmpty());
        assertNotNull(result.parsedNode());
    }

    @Test
    void rejectsQuestionMissingRequiredFields() {
        String incompleteJson = """
                {
                  "section": "GRAMMAR",
                  "questionText": "わたしは パン（ ＿＿ ）たべます。"
                }
                """;

        JsonSchemaValidatorService.ValidationResult result = validator.validateGeneratedQuestion(incompleteJson);

        assertFalse(result.valid());
        assertFalse(result.errors().isEmpty());
    }

    @Test
    void rejectsMalformedJson() {
        JsonSchemaValidatorService.ValidationResult result = validator.validateGeneratedQuestion("{not-valid-json");

        assertFalse(result.valid());
        assertEquals(1, result.errors().size());
        assertTrue(result.errors().get(0).startsWith("Malformed JSON:"));
    }
}

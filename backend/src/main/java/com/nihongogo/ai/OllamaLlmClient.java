package com.nihongogo.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.time.Duration;
import java.util.List;
import java.util.Map;

/**
 * 100% Free Local LLM Adapter using Ollama (http://localhost:11434/api/chat) with strict JSON mode,
 * HTTP timeouts, and Resilience4j circuit breaker + retry protection.
 */
@Component
@ConditionalOnProperty(name = "app.llm.provider", havingValue = "ollama")
public class OllamaLlmClient implements LlmClient {

    private static final Logger log = LoggerFactory.getLogger(OllamaLlmClient.class);

    private final RestClient restClient;
    private final ObjectMapper objectMapper;
    private final String baseUrl;
    private final String model;

    public OllamaLlmClient(
            ObjectMapper objectMapper,
            @Value("${app.llm.ollama-base-url:http://localhost:11434}") String baseUrl,
            @Value("${app.llm.model:qwen2.5:7b}") String model,
            @Value("${app.llm.timeout-seconds:20}") int timeoutSeconds
    ) {
        SimpleClientHttpRequestFactory rf = new SimpleClientHttpRequestFactory();
        rf.setConnectTimeout(Duration.ofSeconds(5));
        rf.setReadTimeout(Duration.ofSeconds(Math.max(timeoutSeconds, 5)));
        this.restClient = RestClient.builder().requestFactory(rf).build();
        this.objectMapper = objectMapper;
        this.baseUrl = baseUrl;
        this.model = model;
    }

    @Override
    public String providerName() {
        return "ollama:" + model;
    }

    @Override
    @CircuitBreaker(name = "ollamaLlm", fallbackMethod = "fallbackResponse")
    @Retry(name = "ollamaLlm")
    public LlmRawResponse generateStrictJson(String systemInstruction, String userPrompt, double temperature) {
        long start = System.currentTimeMillis();
        Map<String, Object> body = Map.of(
                "model", model,
                "format", "json",
                "stream", false,
                "options", Map.of("temperature", temperature),
                "messages", List.of(
                        Map.of("role", "system", "content", systemInstruction),
                        Map.of("role", "user", "content", userPrompt)
                )
        );

        String responseStr = restClient.post()
                .uri(baseUrl + "/api/chat")
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);

        int latency = (int) (System.currentTimeMillis() - start);
        try {
            JsonNode root = objectMapper.readTree(responseStr);
            String content = root.path("message").path("content").asText("{}");
            int tokens = root.path("eval_count").asInt(0) + root.path("prompt_eval_count").asInt(0);
            return new LlmRawResponse(content, Math.max(latency, 1), tokens);
        } catch (Exception e) {
            log.warn("Failed to parse Ollama response JSON: {}", e.getMessage());
            return new LlmRawResponse("{}", Math.max(latency, 1), 0);
        }
    }

    @SuppressWarnings("unused")
    private LlmRawResponse fallbackResponse(String systemInstruction, String userPrompt, double temperature, Throwable cause) {
        log.warn("Ollama circuit breaker / retry fallback triggered: {}", cause.getMessage());
        return new LlmRawResponse("{}", 1, 0);
    }
}

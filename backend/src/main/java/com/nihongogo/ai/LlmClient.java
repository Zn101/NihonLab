package com.nihongogo.ai;

/**
 * SRS 5.2: Provider-agnostic LLM Client (Strategy/Adapter Pattern).
 * Swap between Mock, Gemini, or OpenAI via application.yml without touching business logic.
 */
public interface LlmClient {
    String providerName();

    LlmRawResponse generateStrictJson(String systemInstruction, String userPrompt, double temperature);

    record LlmRawResponse(
            String rawJson,
            int latencyMs,
            int tokenUsage
    ) {}
}

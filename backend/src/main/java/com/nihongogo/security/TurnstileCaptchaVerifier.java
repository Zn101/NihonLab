package com.nihongogo.security;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.time.Duration;
import java.util.Map;

/**
 * Verifies Cloudflare Turnstile tokens server-side with strict HTTP timeouts
 * and Resilience4j circuit breaker + retry protection.
 */
@Component
@ConditionalOnProperty(name = "app.captcha.provider", havingValue = "turnstile")
public class TurnstileCaptchaVerifier implements CaptchaVerifier {

    private static final Logger log = LoggerFactory.getLogger(TurnstileCaptchaVerifier.class);
    private static final String VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    private final RestClient restClient;
    private final String secretKey;

    public TurnstileCaptchaVerifier(
            @Value("${app.captcha.turnstile-secret-key:}") String secretKey
    ) {
        SimpleClientHttpRequestFactory rf = new SimpleClientHttpRequestFactory();
        rf.setConnectTimeout(Duration.ofSeconds(3));
        rf.setReadTimeout(Duration.ofSeconds(5));
        this.restClient = RestClient.builder().requestFactory(rf).build();
        this.secretKey = secretKey;
    }

    @Override
    public String providerName() {
        return "turnstile";
    }

    @Override
    @SuppressWarnings("unchecked")
    @CircuitBreaker(name = "turnstileCaptcha", fallbackMethod = "verifyFallback")
    @Retry(name = "turnstileCaptcha")
    public boolean verify(String token, String remoteIp) {
        if (token == null || token.isBlank() || secretKey == null || secretKey.isBlank()) {
            return false;
        }
        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("secret", secretKey);
        form.add("response", token);
        if (remoteIp != null && !remoteIp.isBlank()) {
            form.add("remoteip", remoteIp);
        }

        Map<String, Object> response = restClient.post()
                .uri(VERIFY_URL)
                .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                .body(form)
                .retrieve()
                .body(Map.class);
        return response != null && Boolean.TRUE.equals(response.get("success"));
    }

    @SuppressWarnings("unused")
    private boolean verifyFallback(String token, String remoteIp, Throwable cause) {
        log.warn("Turnstile verification failed/circuit open: {}", cause.getMessage());
        return false;
    }
}

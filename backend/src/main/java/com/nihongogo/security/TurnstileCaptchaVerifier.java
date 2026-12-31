package com.nihongogo.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.util.Map;

/**
 * Verifies Cloudflare Turnstile tokens server-side against challenges.cloudflare.com/turnstile/v0/siteverify.
 * Enable via env vars: CAPTCHA_PROVIDER=turnstile and TURNSTILE_SECRET_KEY=<secret>.
 */
@Component
@ConditionalOnProperty(name = "app.captcha.provider", havingValue = "turnstile")
public class TurnstileCaptchaVerifier implements CaptchaVerifier {

    private static final String VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    private final RestClient restClient;
    private final String secretKey;

    public TurnstileCaptchaVerifier(
            @Value("${app.captcha.turnstile-secret-key:}") String secretKey
    ) {
        this.restClient = RestClient.create();
        this.secretKey = secretKey;
    }

    @Override
    public String providerName() {
        return "turnstile";
    }

    @Override
    @SuppressWarnings("unchecked")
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

        try {
            Map<String, Object> response = restClient.post()
                    .uri(VERIFY_URL)
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(form)
                    .retrieve()
                    .body(Map.class);
            return response != null && Boolean.TRUE.equals(response.get("success"));
        } catch (Exception e) {
            return false;
        }
    }
}

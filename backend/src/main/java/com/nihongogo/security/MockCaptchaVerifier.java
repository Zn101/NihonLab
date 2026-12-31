package com.nihongogo.security;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

/**
 * Local-dev CAPTCHA verifier so registration/login works smoothly before Turnstile keys are provisioned.
 */
@Component
@ConditionalOnProperty(name = "app.captcha.provider", havingValue = "mock", matchIfMissing = true)
public class MockCaptchaVerifier implements CaptchaVerifier {

    @Override
    public String providerName() {
        return "mock";
    }

    @Override
    public boolean verify(String token, String remoteIp) {
        return token != null && !token.isBlank();
    }
}

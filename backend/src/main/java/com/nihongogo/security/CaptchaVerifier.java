package com.nihongogo.security;

/**
 * Provider-agnostic CAPTCHA verifier (default: mock in local dev, turnstile in production).
 */
public interface CaptchaVerifier {
    String providerName();
    boolean verify(String token, String remoteIp);
}

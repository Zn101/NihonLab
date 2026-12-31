package com.nihongogo.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class AuthDtos {
    private AuthDtos() {}

    public record RegisterRequest(
            @NotBlank @Email String email,
            @NotBlank @Size(min = 8, message = "Password must be at least 8 characters") String password,
            @NotBlank @Size(max = 120) String fullName,
            String uiLocale,
            String timezone,
            @NotBlank(message = "CAPTCHA verification is required") String captchaToken
    ) {}

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password,
            @NotBlank(message = "CAPTCHA verification is required") String captchaToken
    ) {}

    public record UserProfile(
            Long id,
            String email,
            String fullName,
            String role,
            String uiLocale,
            String timezone,
            Integer currentUnitOrder,
            Boolean kanaCheckPassed
    ) {
        public static UserProfile from(User user) {
            return new UserProfile(
                    user.getId(),
                    user.getEmail(),
                    user.getFullName(),
                    user.getRole().name(),
                    user.getUiLocale(),
                    user.getTimezone(),
                    user.getCurrentUnitOrder(),
                    user.getKanaCheckPassed()
            );
        }
    }

    public record AuthResponse(
            String accessToken,
            UserProfile user
    ) {}

    public record UpdatePreferencesRequest(
            String uiLocale,
            String timezone
    ) {}
}

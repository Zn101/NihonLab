package com.nihongogo.auth;

import com.nihongogo.auth.AuthDtos.*;
import com.nihongogo.common.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ApiResponse<AuthResponse> register(
            @Valid @RequestBody RegisterRequest req,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok("Đăng ký thành công", authService.register(req, httpRequest.getRemoteAddr()));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(
            @Valid @RequestBody LoginRequest req,
            HttpServletRequest httpRequest
    ) {
        return ApiResponse.ok("Đăng nhập thành công", authService.login(req, httpRequest.getRemoteAddr()));
    }

    @GetMapping("/me")
    public ApiResponse<UserProfile> me(Authentication authentication) {
        return ApiResponse.ok(authService.getCurrentProfile(authentication.getName()));
    }

    @PatchMapping("/preferences")
    public ApiResponse<UserProfile> updatePreferences(
            Authentication authentication,
            @RequestBody UpdatePreferencesRequest req
    ) {
        return ApiResponse.ok(authService.updatePreferences(authentication.getName(), req));
    }

    @PostMapping("/kana-check-pass")
    public ApiResponse<UserProfile> markKanaCheckPassed(Authentication authentication) {
        return ApiResponse.ok("Kana Check passed", authService.markKanaCheckPassed(authentication.getName()));
    }
}

package com.nihongogo.auth;

import com.nihongogo.auth.AuthDtos.*;
import com.nihongogo.common.ApiResponse;
import com.nihongogo.security.TokenRevocationService;
import com.nihongogo.security.audit.SecurityAuditEventType;
import com.nihongogo.security.audit.SecurityAuditService;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({"/api/v1/auth", "/api/auth"})
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;
    private final TokenRevocationService tokenRevocationService;
    private final SecurityAuditService auditService;

    public AuthController(
            AuthService authService,
            JwtService jwtService,
            TokenRevocationService tokenRevocationService,
            SecurityAuditService auditService
    ) {
        this.authService = authService;
        this.jwtService = jwtService;
        this.tokenRevocationService = tokenRevocationService;
        this.auditService = auditService;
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

    @PostMapping("/logout")
    public ApiResponse<Void> logout(Authentication authentication, HttpServletRequest httpRequest) {
        String header = httpRequest.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            try {
                Claims claims = jwtService.parseToken(header.substring(7));
                tokenRevocationService.revoke(claims.getId(), claims.getExpiration());
            } catch (Exception ignored) {
                // Token already invalid/expired; idempotent logout succeeds cleanly
            }
        }
        String actor = authentication != null ? authentication.getName() : "anonymous";
        auditService.record(SecurityAuditEventType.LOGOUT, actor, null, httpRequest.getRemoteAddr(), "/api/v1/auth/logout", "JWT revoked");
        return ApiResponse.ok("Đăng xuất thành công", null);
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

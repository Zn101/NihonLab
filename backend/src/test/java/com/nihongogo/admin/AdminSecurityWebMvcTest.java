package com.nihongogo.admin;

import com.nihongogo.auth.JwtAuthFilter;
import com.nihongogo.auth.JwtService;
import com.nihongogo.auth.User;
import com.nihongogo.common.DomainEnums.UserRole;
import com.nihongogo.common.HealthController;
import com.nihongogo.config.SecurityConfig;
import com.nihongogo.security.RateLimitFilter;
import com.nihongogo.security.TokenRevocationService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.nullable;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Security RBAC & HTTP Security Header verification via MockMvc (Testing Level 7).
 */
@WebMvcTest(controllers = {AdminController.class, HealthController.class})
@Import({SecurityConfig.class, JwtService.class, JwtAuthFilter.class, TokenRevocationService.class, RateLimitFilter.class})
@TestPropertySource(properties = {
        "app.jwt.secret=test-suite-strong-secret-key-at-least-32-characters-long!",
        "app.jwt.expiration-ms=3600000",
        "app.redis.enabled=false"
})
class AdminSecurityWebMvcTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private JwtService jwtService;
    @Autowired private TokenRevocationService tokenRevocationService;

    @MockitoBean private AdminService adminService;

    private String tokenFor(UserRole role) {
        User u = new User();
        u.setId(role == UserRole.ADMIN_TEACHER ? 1L : 2L);
        u.setEmail(role == UserRole.ADMIN_TEACHER ? "admin@nihonlab.local" : "learner@nihonlab.local");
        u.setRole(role);
        return jwtService.generateToken(u);
    }

    @Test
    void healthEndpointIsPublicAndReturnsHardenedSecurityHeaders() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Content-Type-Options", "nosniff"))
                .andExpect(header().string("X-Frame-Options", "DENY"))
                .andExpect(header().string("Referrer-Policy", "strict-origin-when-cross-origin"))
                .andExpect(header().exists("Content-Security-Policy"))
                .andExpect(header().exists("X-RateLimit-Limit"));
    }

    @Test
    void adminEndpointRejectsUnauthenticatedAndLearnerButAllowsAdmin() throws Exception {
        when(adminService.listReviewQueue(anyString(), nullable(String.class), anyInt(), anyInt()))
                .thenReturn(Map.of("items", java.util.List.of()));

        // 1. Unauthenticated -> rejected
        mockMvc.perform(get("/api/v1/admin/review-queue"))
                .andExpect(status().isForbidden());

        // 2. Authenticated LEARNER -> 403 Forbidden
        mockMvc.perform(get("/api/v1/admin/review-queue")
                        .header("Authorization", "Bearer " + tokenFor(UserRole.LEARNER)))
                .andExpect(status().isForbidden());

        // 3. Authenticated ADMIN_TEACHER -> 200 OK
        String adminJwt = tokenFor(UserRole.ADMIN_TEACHER);
        mockMvc.perform(get("/api/v1/admin/review-queue")
                        .header("Authorization", "Bearer " + adminJwt))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // 4. Revoked ADMIN_TEACHER JWT (after logout) -> rejected
        var claims = jwtService.parseToken(adminJwt);
        tokenRevocationService.revoke(claims.getId(), claims.getExpiration());
        mockMvc.perform(get("/api/v1/admin/review-queue")
                        .header("Authorization", "Bearer " + adminJwt))
                .andExpect(status().isForbidden());
    }
}

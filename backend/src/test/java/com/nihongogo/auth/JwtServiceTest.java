package com.nihongogo.auth;

import com.nihongogo.common.DomainEnums.UserRole;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import org.springframework.mock.env.MockEnvironment;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    @Test
    void refusesDefaultDevSecretInProdProfile() {
        MockEnvironment prodEnv = new MockEnvironment().withProperty("spring.profiles.active", "prod");
        prodEnv.setActiveProfiles("prod");

        assertThrows(IllegalStateException.class, () ->
                new JwtService("dev-only-nihongogo-jwt-secret-key-change-this-in-production-256bit", 3600000L, prodEnv)
        );
    }

    @Test
    void refusesTooShortSecret() {
        MockEnvironment devEnv = new MockEnvironment();
        devEnv.setActiveProfiles("dev");

        assertThrows(IllegalStateException.class, () ->
                new JwtService("short-secret", 3600000L, devEnv)
        );
    }

    @Test
    void generatesAndParsesJwtWithUniqueJti() {
        MockEnvironment prodEnv = new MockEnvironment();
        prodEnv.setActiveProfiles("prod");
        JwtService jwtService = new JwtService("a-very-strong-production-random-secret-key-at-least-32-bytes!", 3600000L, prodEnv);

        User user = new User();
        user.setId(7L);
        user.setEmail("learner@nihonlab.local");
        user.setRole(UserRole.LEARNER);

        String token1 = jwtService.generateToken(user);
        String token2 = jwtService.generateToken(user);
        Claims claims1 = jwtService.parseToken(token1);
        Claims claims2 = jwtService.parseToken(token2);

        assertEquals("learner@nihonlab.local", claims1.getSubject());
        assertEquals("LEARNER", claims1.get("role", String.class));
        assertNotNull(claims1.getId());
        assertNotEquals(claims1.getId(), claims2.getId());
    }
}

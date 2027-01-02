package com.nihongogo.auth;

import com.nihongogo.auth.AuthDtos.*;
import com.nihongogo.common.DomainEnums.UserRole;
import com.nihongogo.security.CaptchaVerifier;
import com.nihongogo.security.audit.SecurityAuditEventType;
import com.nihongogo.security.audit.SecurityAuditService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private JwtService jwtService;
    @Mock private CaptchaVerifier captchaVerifier;
    @Mock private SecurityAuditService auditService;

    private PasswordEncoder passwordEncoder;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        authService = new AuthService(userRepository, passwordEncoder, jwtService, captchaVerifier, auditService);
    }

    @Test
    void registerHashesPasswordAndCreatesLearner() {
        when(captchaVerifier.verify("tok", "127.0.0.1")).thenReturn(true);
        when(userRepository.existsByEmail("new@nihonlab.local")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(10L);
            return u;
        });
        when(jwtService.generateToken(any(User.class))).thenReturn("jwt-token-123");

        AuthResponse res = authService.register(
                new RegisterRequest("  New@NihonLab.local ", "password123", "Minh", "vi", "Asia/Ho_Chi_Minh", "tok"),
                "127.0.0.1"
        );

        assertEquals("jwt-token-123", res.accessToken());
        assertEquals("new@nihonlab.local", res.user().email());
        assertEquals("LEARNER", res.user().role());
        verify(auditService).record(eq(SecurityAuditEventType.REGISTER_SUCCESS), eq("new@nihonlab.local"), eq(10L), eq("127.0.0.1"), anyString(), anyString());
    }

    @Test
    void registerRejectsDuplicateEmail() {
        when(captchaVerifier.verify("tok", "127.0.0.1")).thenReturn(true);
        when(userRepository.existsByEmail("dup@nihonlab.local")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () ->
                authService.register(
                        new RegisterRequest("dup@nihonlab.local", "password123", "Dup", "vi", "Asia/Ho_Chi_Minh", "tok"),
                        "127.0.0.1"
                )
        );
        verify(userRepository, never()).save(any());
    }

    @Test
    void loginFailsAndAuditsWhenCaptchaFails() {
        when(captchaVerifier.verify("bad", "1.2.3.4")).thenReturn(false);

        assertThrows(SecurityException.class, () ->
                authService.login(new LoginRequest("a@b.com", "pass", "bad"), "1.2.3.4")
        );
        verify(auditService).record(eq(SecurityAuditEventType.CAPTCHA_FAILED), eq("a@b.com"), isNull(), eq("1.2.3.4"), anyString(), anyString());
    }

    @Test
    void loginSucceedsWithValidBcryptPassword() {
        User user = new User();
        user.setId(5L);
        user.setEmail("learner@nihonlab.local");
        user.setFullName("Demo");
        user.setRole(UserRole.LEARNER);
        user.setPasswordHash(passwordEncoder.encode("secret123"));

        when(captchaVerifier.verify("ok", "127.0.0.1")).thenReturn(true);
        when(userRepository.findByEmail("learner@nihonlab.local")).thenReturn(Optional.of(user));
        when(jwtService.generateToken(user)).thenReturn("signed-jwt");

        AuthResponse res = authService.login(new LoginRequest("learner@nihonlab.local", "secret123", "ok"), "127.0.0.1");

        assertEquals("signed-jwt", res.accessToken());
        verify(auditService).record(eq(SecurityAuditEventType.LOGIN_SUCCESS), eq("learner@nihonlab.local"), eq(5L), eq("127.0.0.1"), anyString(), anyString());
    }

    @Test
    void loginRejectsWrongPasswordAndAuditsFailure() {
        User user = new User();
        user.setId(5L);
        user.setEmail("learner@nihonlab.local");
        user.setPasswordHash(passwordEncoder.encode("correct-pass"));

        when(captchaVerifier.verify("ok", "127.0.0.1")).thenReturn(true);
        when(userRepository.findByEmail("learner@nihonlab.local")).thenReturn(Optional.of(user));

        assertThrows(SecurityException.class, () ->
                authService.login(new LoginRequest("learner@nihonlab.local", "wrong-pass", "ok"), "127.0.0.1")
        );
        verify(auditService).record(eq(SecurityAuditEventType.LOGIN_FAILED), eq("learner@nihonlab.local"), eq(5L), eq("127.0.0.1"), anyString(), anyString());
    }
}

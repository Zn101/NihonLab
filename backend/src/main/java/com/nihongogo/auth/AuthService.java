package com.nihongogo.auth;

import com.nihongogo.auth.AuthDtos.*;
import com.nihongogo.common.DomainEnums.UserRole;
import com.nihongogo.security.CaptchaVerifier;
import com.nihongogo.security.audit.SecurityAuditEventType;
import com.nihongogo.security.audit.SecurityAuditService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.ZoneId;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final CaptchaVerifier captchaVerifier;
    private final SecurityAuditService auditService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            CaptchaVerifier captchaVerifier,
            SecurityAuditService auditService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.captchaVerifier = captchaVerifier;
        this.auditService = auditService;
    }

    public AuthResponse register(RegisterRequest req, String remoteIp) {
        String normalizedEmail = req.email().trim().toLowerCase();
        if (!captchaVerifier.verify(req.captchaToken(), remoteIp)) {
            auditService.record(SecurityAuditEventType.CAPTCHA_FAILED, normalizedEmail, null, remoteIp, "/api/auth/register", "CAPTCHA failed on register");
            throw new SecurityException("Xác minh bảo mật thất bại / CAPTCHA verification failed");
        }
        if (userRepository.existsByEmail(normalizedEmail)) {
            log.info("Registration rejected for existing email={}", normalizedEmail);
            throw new IllegalArgumentException("Email đã được đăng ký / Email already exists");
        }
        User user = new User();
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setFullName(req.fullName().trim());
        user.setRole(UserRole.LEARNER);
        user.setUiLocale("en".equalsIgnoreCase(req.uiLocale()) ? "en" : "vi");
        user.setTimezone(validateTimezone(req.timezone()));

        User saved = userRepository.save(user);
        auditService.record(SecurityAuditEventType.REGISTER_SUCCESS, saved.getEmail(), saved.getId(), remoteIp, "/api/auth/register", "New learner registered");
        return new AuthResponse(jwtService.generateToken(saved), UserProfile.from(saved));
    }

    public AuthResponse login(LoginRequest req, String remoteIp) {
        String normalizedEmail = req.email().trim().toLowerCase();
        if (!captchaVerifier.verify(req.captchaToken(), remoteIp)) {
            auditService.record(SecurityAuditEventType.CAPTCHA_FAILED, normalizedEmail, null, remoteIp, "/api/auth/login", "CAPTCHA failed on login");
            throw new SecurityException("Xác minh bảo mật thất bại / CAPTCHA verification failed");
        }
        User user = userRepository.findByEmail(normalizedEmail).orElse(null);
        if (user == null || !passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            auditService.record(SecurityAuditEventType.LOGIN_FAILED, normalizedEmail, user != null ? user.getId() : null, remoteIp, "/api/auth/login", "Invalid credentials");
            throw new SecurityException("Email hoặc mật khẩu không chính xác");
        }
        auditService.record(SecurityAuditEventType.LOGIN_SUCCESS, user.getEmail(), user.getId(), remoteIp, "/api/auth/login", "Authenticated");
        return new AuthResponse(jwtService.generateToken(user), UserProfile.from(user));
    }

    public UserProfile getCurrentProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SecurityException("User not found"));
        return UserProfile.from(user);
    }

    public UserProfile updatePreferences(String email, UpdatePreferencesRequest req) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SecurityException("User not found"));
        if (req.uiLocale() != null && (req.uiLocale().equals("vi") || req.uiLocale().equals("en"))) {
            user.setUiLocale(req.uiLocale());
        }
        if (req.timezone() != null && !req.timezone().isBlank()) {
            user.setTimezone(validateTimezone(req.timezone()));
        }
        return UserProfile.from(userRepository.save(user));
    }

    public UserProfile markKanaCheckPassed(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SecurityException("User not found"));
        user.setKanaCheckPassed(true);
        if (user.getCurrentUnitOrder() < 1) {
            user.setCurrentUnitOrder(1);
        }
        return UserProfile.from(userRepository.save(user));
    }

    private String validateTimezone(String tz) {
        if (tz == null || tz.isBlank()) {
            return "Asia/Ho_Chi_Minh";
        }
        try {
            ZoneId.of(tz);
            return tz;
        } catch (Exception e) {
            return "Asia/Ho_Chi_Minh";
        }
    }
}

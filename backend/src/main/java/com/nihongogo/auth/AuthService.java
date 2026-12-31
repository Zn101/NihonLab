package com.nihongogo.auth;

import com.nihongogo.auth.AuthDtos.*;
import com.nihongogo.common.DomainEnums.UserRole;
import com.nihongogo.security.CaptchaVerifier;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.ZoneId;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final CaptchaVerifier captchaVerifier;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            CaptchaVerifier captchaVerifier
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.captchaVerifier = captchaVerifier;
    }

    public AuthResponse register(RegisterRequest req, String remoteIp) {
        if (!captchaVerifier.verify(req.captchaToken(), remoteIp)) {
            throw new SecurityException("Xác minh bảo mật thất bại / CAPTCHA verification failed");
        }
        if (userRepository.existsByEmail(req.email())) {
            throw new IllegalArgumentException("Email đã được đăng ký / Email already exists");
        }
        User user = new User();
        user.setEmail(req.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setFullName(req.fullName().trim());
        user.setRole(UserRole.LEARNER);
        user.setUiLocale("en".equalsIgnoreCase(req.uiLocale()) ? "en" : "vi");
        user.setTimezone(validateTimezone(req.timezone()));

        User saved = userRepository.save(user);
        return new AuthResponse(jwtService.generateToken(saved), UserProfile.from(saved));
    }

    public AuthResponse login(LoginRequest req, String remoteIp) {
        if (!captchaVerifier.verify(req.captchaToken(), remoteIp)) {
            throw new SecurityException("Xác minh bảo mật thất bại / CAPTCHA verification failed");
        }
        User user = userRepository.findByEmail(req.email().trim().toLowerCase())
                .orElseThrow(() -> new SecurityException("Email hoặc mật khẩu không chính xác"));
        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new SecurityException("Email hoặc mật khẩu không chính xác");
        }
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

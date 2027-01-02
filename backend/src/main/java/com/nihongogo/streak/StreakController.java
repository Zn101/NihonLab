package com.nihongogo.streak;

import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.ApiResponse;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/api/v1/streak", "/api/streak"})
public class StreakController {

    private final StreakService streakService;
    private final UserRepository userRepository;

    public StreakController(StreakService streakService, UserRepository userRepository) {
        this.streakService = streakService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ApiResponse<UserStreak> getMyStreak(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new SecurityException("User not found"));
        return ApiResponse.ok(streakService.getOrCreate(user.getId()));
    }
}

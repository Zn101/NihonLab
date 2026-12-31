package com.nihongogo.streak;

import com.nihongogo.auth.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;

/**
 * FR-19 / UC-14: Timezone-safe Daily Streak & Automatic Freeze Shield (+1 every 7 days, max 2).
 */
@Service
public class StreakService {

    private static final int MAX_FREEZE_SHIELDS = 2;

    private final UserStreakRepository streakRepository;

    public StreakService(UserStreakRepository streakRepository) {
        this.streakRepository = streakRepository;
    }

    public UserStreak getOrCreate(Long userId) {
        return streakRepository.findById(userId).orElseGet(() -> {
            UserStreak streak = new UserStreak();
            streak.setUserId(userId);
            return streakRepository.save(streak);
        });
    }

    /**
     * Records a completed real study activity (5-min lesson, review session, or test).
     * Idempotent within the same local calendar day.
     */
    @Transactional
    public StreakUpdateResult recordCompletedActivity(User user) {
        ZoneId zoneId = ZoneId.of(user.getTimezone());
        LocalDate today = Instant.now().atZone(zoneId).toLocalDate();
        UserStreak streak = getOrCreate(user.getId());

        LocalDate lastActive = streak.getLastActiveLocalDate();
        boolean freezeShieldUsed = false;
        boolean freezeShieldEarned = false;

        if (lastActive == null) {
            streak.setCurrentStreak(1);
        } else {
            long daysBetween = ChronoUnit.DAYS.between(lastActive, today);
            if (daysBetween <= 0) {
                // Already recorded today -> idempotent
                return new StreakUpdateResult(streak, false, false, false);
            } else if (daysBetween == 1) {
                streak.setCurrentStreak(streak.getCurrentStreak() + 1);
            } else if (daysBetween == 2 && streak.getFreezeShields() > 0) {
                // Missed exactly 1 day -> auto-consume 1 Freeze Shield
                streak.setFreezeShields(streak.getFreezeShields() - 1);
                streak.setCurrentStreak(streak.getCurrentStreak() + 1);
                freezeShieldUsed = true;
            } else {
                streak.setCurrentStreak(1);
            }
        }

        if (streak.getCurrentStreak() > streak.getLongestStreak()) {
            streak.setLongestStreak(streak.getCurrentStreak());
        }

        if (streak.getCurrentStreak() % 7 == 0 && streak.getFreezeShields() < MAX_FREEZE_SHIELDS) {
            streak.setFreezeShields(streak.getFreezeShields() + 1);
            freezeShieldEarned = true;
        }

        streak.setLastActiveLocalDate(today);
        UserStreak saved = streakRepository.save(streak);
        return new StreakUpdateResult(saved, true, freezeShieldUsed, freezeShieldEarned);
    }

    public record StreakUpdateResult(
            UserStreak streak,
            boolean incrementedToday,
            boolean freezeShieldUsed,
            boolean freezeShieldEarned
    ) {}
}

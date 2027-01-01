package com.nihongogo.streak;

import com.nihongogo.auth.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StreakServiceTest {

    @Mock
    private UserStreakRepository streakRepository;

    private StreakService streakService;

    @BeforeEach
    void setUp() {
        streakService = new StreakService(streakRepository);
        lenient().when(streakRepository.save(any(UserStreak.class))).thenAnswer(inv -> inv.getArgument(0));
    }

    private User demoUser() {
        User user = new User();
        user.setId(42L);
        user.setTimezone("Asia/Ho_Chi_Minh");
        return user;
    }

    @Test
    void firstCompletedActivityStartsStreakAtOne() {
        User user = demoUser();
        UserStreak fresh = new UserStreak();
        fresh.setUserId(42L);
        fresh.setCurrentStreak(0);
        fresh.setLongestStreak(0);
        fresh.setFreezeShields(0);
        when(streakRepository.findById(42L)).thenReturn(Optional.of(fresh));

        StreakService.StreakUpdateResult result = streakService.recordCompletedActivity(user);

        assertTrue(result.incrementedToday());
        assertEquals(1, result.streak().getCurrentStreak());
        assertEquals(1, result.streak().getLongestStreak());
        assertFalse(result.freezeShieldUsed());
    }

    @Test
    void sameDayActivityIsIdempotent() {
        User user = demoUser();
        LocalDate today = Instant.now().atZone(ZoneId.of(user.getTimezone())).toLocalDate();
        UserStreak existing = new UserStreak();
        existing.setUserId(42L);
        existing.setCurrentStreak(3);
        existing.setLongestStreak(3);
        existing.setLastActiveLocalDate(today);
        when(streakRepository.findById(42L)).thenReturn(Optional.of(existing));

        StreakService.StreakUpdateResult result = streakService.recordCompletedActivity(user);

        assertFalse(result.incrementedToday());
        assertEquals(3, result.streak().getCurrentStreak());
    }

    @Test
    void missedOneDayConsumesFreezeShieldAndPreservesStreak() {
        User user = demoUser();
        LocalDate twoDaysAgo = Instant.now().atZone(ZoneId.of(user.getTimezone())).toLocalDate().minusDays(2);
        UserStreak existing = new UserStreak();
        existing.setUserId(42L);
        existing.setCurrentStreak(5);
        existing.setLongestStreak(5);
        existing.setFreezeShields(1);
        existing.setLastActiveLocalDate(twoDaysAgo);
        when(streakRepository.findById(42L)).thenReturn(Optional.of(existing));

        StreakService.StreakUpdateResult result = streakService.recordCompletedActivity(user);

        assertTrue(result.incrementedToday());
        assertTrue(result.freezeShieldUsed());
        assertEquals(6, result.streak().getCurrentStreak());
        assertEquals(0, result.streak().getFreezeShields());
    }

    @Test
    void seventhConsecutiveDayEarnsFreezeShieldUpToCapTwo() {
        User user = demoUser();
        LocalDate yesterday = Instant.now().atZone(ZoneId.of(user.getTimezone())).toLocalDate().minusDays(1);
        UserStreak existing = new UserStreak();
        existing.setUserId(42L);
        existing.setCurrentStreak(6);
        existing.setLongestStreak(6);
        existing.setFreezeShields(1);
        existing.setLastActiveLocalDate(yesterday);
        when(streakRepository.findById(42L)).thenReturn(Optional.of(existing));

        StreakService.StreakUpdateResult result = streakService.recordCompletedActivity(user);

        assertTrue(result.incrementedToday());
        assertTrue(result.freezeShieldEarned());
        assertEquals(7, result.streak().getCurrentStreak());
        assertEquals(2, result.streak().getFreezeShields());
    }
}

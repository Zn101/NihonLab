package com.nihongogo.streak;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "user_streaks")
public class UserStreak {
    @Id
    @Column(name = "user_id")
    private Long userId;

    @Column(name = "current_streak", nullable = false)
    private Integer currentStreak = 0;

    @Column(name = "longest_streak", nullable = false)
    private Integer longestStreak = 0;

    @Column(name = "freeze_shields", nullable = false)
    private Integer freezeShields = 1;

    @Column(name = "last_active_local_date")
    private LocalDate lastActiveLocalDate;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Integer getCurrentStreak() { return currentStreak; }
    public void setCurrentStreak(Integer currentStreak) { this.currentStreak = currentStreak; }
    public Integer getLongestStreak() { return longestStreak; }
    public void setLongestStreak(Integer longestStreak) { this.longestStreak = longestStreak; }
    public Integer getFreezeShields() { return freezeShields; }
    public void setFreezeShields(Integer freezeShields) { this.freezeShields = freezeShields; }
    public LocalDate getLastActiveLocalDate() { return lastActiveLocalDate; }
    public void setLastActiveLocalDate(LocalDate lastActiveLocalDate) { this.lastActiveLocalDate = lastActiveLocalDate; }
}

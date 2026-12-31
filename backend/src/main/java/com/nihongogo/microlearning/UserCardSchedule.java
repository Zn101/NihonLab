package com.nihongogo.microlearning;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "user_card_schedules")
public class UserCardSchedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "card_id", nullable = false)
    private Long cardId;

    @Column(name = "interval_days", nullable = false)
    private Integer intervalDays = 1;

    @Column(name = "next_review_date", nullable = false)
    private LocalDate nextReviewDate = LocalDate.now().plusDays(1);

    @Column(name = "is_saved", nullable = false)
    private Boolean isSaved = false;

    @Column(name = "is_too_hard", nullable = false)
    private Boolean isTooHard = false;

    @Column(name = "last_quiz_passed", nullable = false)
    private Boolean lastQuizPassed = false;

    @Column(name = "last_reviewed_at", nullable = false)
    private Instant lastReviewedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCardId() { return cardId; }
    public void setCardId(Long cardId) { this.cardId = cardId; }
    public Integer getIntervalDays() { return intervalDays; }
    public void setIntervalDays(Integer intervalDays) { this.intervalDays = intervalDays; }
    public LocalDate getNextReviewDate() { return nextReviewDate; }
    public void setNextReviewDate(LocalDate nextReviewDate) { this.nextReviewDate = nextReviewDate; }
    public Boolean getIsSaved() { return isSaved; }
    public void setIsSaved(Boolean saved) { isSaved = saved; }
    public Boolean getIsTooHard() { return isTooHard; }
    public void setIsTooHard(Boolean tooHard) { isTooHard = tooHard; }
    public Boolean getLastQuizPassed() { return lastQuizPassed; }
    public void setLastQuizPassed(Boolean lastQuizPassed) { this.lastQuizPassed = lastQuizPassed; }
    public Instant getLastReviewedAt() { return lastReviewedAt; }
    public void setLastReviewedAt(Instant lastReviewedAt) { this.lastReviewedAt = lastReviewedAt; }
}

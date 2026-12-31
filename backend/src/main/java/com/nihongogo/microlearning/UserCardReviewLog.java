package com.nihongogo.microlearning;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "user_card_review_logs")
public class UserCardReviewLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "card_id", nullable = false)
    private Long cardId;

    @Column(name = "scheduled_interval_days", nullable = false)
    private Integer scheduledIntervalDays;

    @Column(nullable = false)
    private Boolean passed;

    @Column(name = "reviewed_at", nullable = false)
    private Instant reviewedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCardId() { return cardId; }
    public void setCardId(Long cardId) { this.cardId = cardId; }
    public Integer getScheduledIntervalDays() { return scheduledIntervalDays; }
    public void setScheduledIntervalDays(Integer scheduledIntervalDays) { this.scheduledIntervalDays = scheduledIntervalDays; }
    public Boolean getPassed() { return passed; }
    public void setPassed(Boolean passed) { this.passed = passed; }
    public Instant getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(Instant reviewedAt) { this.reviewedAt = reviewedAt; }
}

package com.nihongogo.auth;

import com.nihongogo.common.DomainEnums.UserRole;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private UserRole role = UserRole.LEARNER;

    @Column(name = "ui_locale", nullable = false, length = 5)
    private String uiLocale = "vi";

    @Column(nullable = false, length = 64)
    private String timezone = "Asia/Ho_Chi_Minh";

    @Column(name = "daily_review_cap", nullable = false)
    private Integer dailyReviewCap = 25;

    @Column(name = "kana_check_passed", nullable = false)
    private Boolean kanaCheckPassed = false;

    @Column(name = "current_unit_order", nullable = false)
    private Integer currentUnitOrder = 0;

    @Column(name = "first_lesson_completed_at")
    private Instant firstLessonCompletedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }
    public String getUiLocale() { return uiLocale; }
    public void setUiLocale(String uiLocale) { this.uiLocale = uiLocale; }
    public String getTimezone() { return timezone; }
    public void setTimezone(String timezone) { this.timezone = timezone; }
    public Integer getDailyReviewCap() { return dailyReviewCap; }
    public void setDailyReviewCap(Integer dailyReviewCap) { this.dailyReviewCap = dailyReviewCap; }
    public Boolean getKanaCheckPassed() { return kanaCheckPassed; }
    public void setKanaCheckPassed(Boolean kanaCheckPassed) { this.kanaCheckPassed = kanaCheckPassed; }
    public Integer getCurrentUnitOrder() { return currentUnitOrder; }
    public void setCurrentUnitOrder(Integer currentUnitOrder) { this.currentUnitOrder = currentUnitOrder; }
    public Instant getFirstLessonCompletedAt() { return firstLessonCompletedAt; }
    public void setFirstLessonCompletedAt(Instant firstLessonCompletedAt) { this.firstLessonCompletedAt = firstLessonCompletedAt; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

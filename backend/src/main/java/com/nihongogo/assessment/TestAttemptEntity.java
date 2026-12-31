package com.nihongogo.assessment;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "test_attempts")
public class TestAttemptEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "question_set_id", nullable = false)
    private Long questionSetId;

    @Column(name = "total_score", nullable = false)
    private Integer totalScore = 0;

    @Column(name = "max_score", nullable = false)
    private Integer maxScore = 0;

    @Column(name = "overall_percent", nullable = false)
    private Integer overallPercent = 0;

    @Column(name = "min_section_achieved_percent", nullable = false)
    private Integer minSectionAchievedPercent = 0;

    @Column(nullable = false)
    private Boolean passed = false;

    @Column(name = "section_scores_json", nullable = false, columnDefinition = "json")
    private String sectionScoresJson;

    @Column(name = "weak_topic_tags_json", columnDefinition = "json")
    private String weakTopicTagsJson;

    @Column(name = "started_at", nullable = false)
    private Instant startedAt = Instant.now();

    @Column(name = "submitted_at")
    private Instant submittedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getQuestionSetId() { return questionSetId; }
    public void setQuestionSetId(Long questionSetId) { this.questionSetId = questionSetId; }
    public Integer getTotalScore() { return totalScore; }
    public void setTotalScore(Integer totalScore) { this.totalScore = totalScore; }
    public Integer getMaxScore() { return maxScore; }
    public void setMaxScore(Integer maxScore) { this.maxScore = maxScore; }
    public Integer getOverallPercent() { return overallPercent; }
    public void setOverallPercent(Integer overallPercent) { this.overallPercent = overallPercent; }
    public Integer getMinSectionAchievedPercent() { return minSectionAchievedPercent; }
    public void setMinSectionAchievedPercent(Integer minSectionAchievedPercent) { this.minSectionAchievedPercent = minSectionAchievedPercent; }
    public Boolean getPassed() { return passed; }
    public void setPassed(Boolean passed) { this.passed = passed; }
    public String getSectionScoresJson() { return sectionScoresJson; }
    public void setSectionScoresJson(String sectionScoresJson) { this.sectionScoresJson = sectionScoresJson; }
    public String getWeakTopicTagsJson() { return weakTopicTagsJson; }
    public void setWeakTopicTagsJson(String weakTopicTagsJson) { this.weakTopicTagsJson = weakTopicTagsJson; }
    public Instant getStartedAt() { return startedAt; }
    public void setStartedAt(Instant startedAt) { this.startedAt = startedAt; }
    public Instant getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(Instant submittedAt) { this.submittedAt = submittedAt; }
}

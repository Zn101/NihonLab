package com.nihongogo.content;

import com.nihongogo.common.DomainEnums.AudioQaStatus;
import jakarta.persistence.*;

@Entity
@Table(name = "units")
public class UnitEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "unit_number", nullable = false)
    private Integer unitNumber;

    @Column(name = "title_i18n", nullable = false, columnDefinition = "json")
    private String titleI18n;

    @Column(name = "situation_topic_i18n", columnDefinition = "json")
    private String situationTopicI18n;

    @Column(name = "can_do_goal_i18n", nullable = false, columnDefinition = "json")
    private String canDoGoalI18n;

    @Column(name = "estimated_minutes", nullable = false)
    private Integer estimatedMinutes = 30;

    @Column(name = "shadowing_audio_url", length = 500)
    private String shadowingAudioUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "audio_qa_status", nullable = false, length = 20)
    private AudioQaStatus audioQaStatus = AudioQaStatus.NONE;

    @Column(name = "shadowing_script", columnDefinition = "text")
    private String shadowingScript;

    @Column(nullable = false, length = 20)
    private String status = "DRAFT";

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Integer getUnitNumber() { return unitNumber; }
    public void setUnitNumber(Integer unitNumber) { this.unitNumber = unitNumber; }
    public String getTitleI18n() { return titleI18n; }
    public void setTitleI18n(String titleI18n) { this.titleI18n = titleI18n; }
    public String getSituationTopicI18n() { return situationTopicI18n; }
    public void setSituationTopicI18n(String situationTopicI18n) { this.situationTopicI18n = situationTopicI18n; }
    public String getCanDoGoalI18n() { return canDoGoalI18n; }
    public void setCanDoGoalI18n(String canDoGoalI18n) { this.canDoGoalI18n = canDoGoalI18n; }
    public Integer getEstimatedMinutes() { return estimatedMinutes; }
    public void setEstimatedMinutes(Integer estimatedMinutes) { this.estimatedMinutes = estimatedMinutes; }
    public String getShadowingAudioUrl() { return shadowingAudioUrl; }
    public void setShadowingAudioUrl(String shadowingAudioUrl) { this.shadowingAudioUrl = shadowingAudioUrl; }
    public AudioQaStatus getAudioQaStatus() { return audioQaStatus; }
    public void setAudioQaStatus(AudioQaStatus audioQaStatus) { this.audioQaStatus = audioQaStatus; }
    public String getShadowingScript() { return shadowingScript; }
    public void setShadowingScript(String shadowingScript) { this.shadowingScript = shadowingScript; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}

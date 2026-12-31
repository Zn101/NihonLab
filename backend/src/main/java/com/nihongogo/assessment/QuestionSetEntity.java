package com.nihongogo.assessment;

import com.nihongogo.common.DomainEnums.QuestionSetType;
import jakarta.persistence.*;

@Entity
@Table(name = "question_sets")
public class QuestionSetEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "unit_id")
    private Long unitId;

    @Enumerated(EnumType.STRING)
    @Column(name = "set_type", nullable = false, length = 30)
    private QuestionSetType setType;

    @Column(name = "title_i18n", nullable = false, columnDefinition = "json")
    private String titleI18n;

    @Column(name = "time_limit_minutes", nullable = false)
    private Integer timeLimitMinutes = 15;

    @Column(name = "pass_overall_percent", nullable = false)
    private Integer passOverallPercent = 80;

    @Column(name = "min_section_percent", nullable = false)
    private Integer minSectionPercent = 60;

    @Column(name = "is_published", nullable = false)
    private Boolean isPublished = false;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Long getUnitId() { return unitId; }
    public void setUnitId(Long unitId) { this.unitId = unitId; }
    public QuestionSetType getSetType() { return setType; }
    public void setSetType(QuestionSetType setType) { this.setType = setType; }
    public String getTitleI18n() { return titleI18n; }
    public void setTitleI18n(String titleI18n) { this.titleI18n = titleI18n; }
    public Integer getTimeLimitMinutes() { return timeLimitMinutes; }
    public void setTimeLimitMinutes(Integer timeLimitMinutes) { this.timeLimitMinutes = timeLimitMinutes; }
    public Integer getPassOverallPercent() { return passOverallPercent; }
    public void setPassOverallPercent(Integer passOverallPercent) { this.passOverallPercent = passOverallPercent; }
    public Integer getMinSectionPercent() { return minSectionPercent; }
    public void setMinSectionPercent(Integer minSectionPercent) { this.minSectionPercent = minSectionPercent; }
    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean published) { isPublished = published; }
}

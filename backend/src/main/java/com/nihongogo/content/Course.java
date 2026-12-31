package com.nihongogo.content;

import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "jlpt_level", nullable = false, length = 10)
    private String jlptLevel = "N5";

    @Column(name = "title_i18n", nullable = false, columnDefinition = "json")
    private String titleI18n;

    @Column(name = "description_i18n", columnDefinition = "json")
    private String descriptionI18n;

    @Column(name = "estimated_total_hours", nullable = false)
    private Integer estimatedTotalHours = 30;

    @Column(name = "is_published", nullable = false)
    private Boolean isPublished = false;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getJlptLevel() { return jlptLevel; }
    public void setJlptLevel(String jlptLevel) { this.jlptLevel = jlptLevel; }
    public String getTitleI18n() { return titleI18n; }
    public void setTitleI18n(String titleI18n) { this.titleI18n = titleI18n; }
    public String getDescriptionI18n() { return descriptionI18n; }
    public void setDescriptionI18n(String descriptionI18n) { this.descriptionI18n = descriptionI18n; }
    public Integer getEstimatedTotalHours() { return estimatedTotalHours; }
    public void setEstimatedTotalHours(Integer estimatedTotalHours) { this.estimatedTotalHours = estimatedTotalHours; }
    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean published) { isPublished = published; }
}

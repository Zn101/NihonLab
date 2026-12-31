package com.nihongogo.assessment;

import com.nihongogo.common.DomainEnums.AudioQaStatus;
import com.nihongogo.common.DomainEnums.JlptSectionType;
import com.nihongogo.common.DomainEnums.ReviewStatus;
import com.nihongogo.common.DomainEnums.TryTaskType;
import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class QuestionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "source_unit_id", nullable = false)
    private Long sourceUnitId;

    @Enumerated(EnumType.STRING)
    @Column(name = "question_format", nullable = false, length = 30)
    private TryTaskType questionFormat = TryTaskType.MCQ;

    @Enumerated(EnumType.STRING)
    @Column(name = "jlpt_section_type", nullable = false, length = 20)
    private JlptSectionType jlptSectionType;

    @Column(name = "topic_tag", nullable = false, length = 60)
    private String topicTag = "general";

    @Column(name = "question_text", nullable = false, columnDefinition = "text")
    private String questionText;

    @Column(name = "media_audio_url", length = 500)
    private String mediaAudioUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "audio_qa_status", nullable = false, length = 20)
    private AudioQaStatus audioQaStatus = AudioQaStatus.NONE;

    @Column(name = "reading_passage", columnDefinition = "text")
    private String readingPassage;

    @Column(name = "options_json", nullable = false, columnDefinition = "json")
    private String optionsJson;

    @Column(name = "correct_answer", nullable = false, length = 1, columnDefinition = "char(1)")
    private String correctAnswer;

    @Column(name = "explanation_i18n", nullable = false, columnDefinition = "json")
    private String explanationI18n;

    @Column(name = "option_explanations_i18n", nullable = false, columnDefinition = "json")
    private String optionExplanationsI18n;

    @Column(name = "is_ai_generated", nullable = false)
    private Boolean isAiGenerated = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "review_status", nullable = false, length = 20)
    private ReviewStatus reviewStatus = ReviewStatus.PENDING_REVIEW;

    @Column(name = "approved_by")
    private Long approvedBy;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getSourceUnitId() { return sourceUnitId; }
    public void setSourceUnitId(Long sourceUnitId) { this.sourceUnitId = sourceUnitId; }
    public TryTaskType getQuestionFormat() { return questionFormat; }
    public void setQuestionFormat(TryTaskType questionFormat) { this.questionFormat = questionFormat; }
    public JlptSectionType getJlptSectionType() { return jlptSectionType; }
    public void setJlptSectionType(JlptSectionType jlptSectionType) { this.jlptSectionType = jlptSectionType; }
    public String getTopicTag() { return topicTag; }
    public void setTopicTag(String topicTag) { this.topicTag = topicTag; }
    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public String getMediaAudioUrl() { return mediaAudioUrl; }
    public void setMediaAudioUrl(String mediaAudioUrl) { this.mediaAudioUrl = mediaAudioUrl; }
    public AudioQaStatus getAudioQaStatus() { return audioQaStatus; }
    public void setAudioQaStatus(AudioQaStatus audioQaStatus) { this.audioQaStatus = audioQaStatus; }
    public String getReadingPassage() { return readingPassage; }
    public void setReadingPassage(String readingPassage) { this.readingPassage = readingPassage; }
    public String getOptionsJson() { return optionsJson; }
    public void setOptionsJson(String optionsJson) { this.optionsJson = optionsJson; }
    public String getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }
    public String getExplanationI18n() { return explanationI18n; }
    public void setExplanationI18n(String explanationI18n) { this.explanationI18n = explanationI18n; }
    public String getOptionExplanationsI18n() { return optionExplanationsI18n; }
    public void setOptionExplanationsI18n(String optionExplanationsI18n) { this.optionExplanationsI18n = optionExplanationsI18n; }
    public Boolean getIsAiGenerated() { return isAiGenerated; }
    public void setIsAiGenerated(Boolean aiGenerated) { isAiGenerated = aiGenerated; }
    public ReviewStatus getReviewStatus() { return reviewStatus; }
    public void setReviewStatus(ReviewStatus reviewStatus) { this.reviewStatus = reviewStatus; }
    public Long getApprovedBy() { return approvedBy; }
    public void setApprovedBy(Long approvedBy) { this.approvedBy = approvedBy; }
}

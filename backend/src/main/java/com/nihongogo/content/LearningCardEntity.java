package com.nihongogo.content;

import com.nihongogo.common.DomainEnums.AudioQaStatus;
import com.nihongogo.common.DomainEnums.TryTaskType;
import jakarta.persistence.*;

@Entity
@Table(name = "learning_cards")
public class LearningCardEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "unit_id", nullable = false)
    private Long unitId;

    @Column(name = "card_order", nullable = false)
    private Integer cardOrder = 1;

    @Column(name = "topic_tag", nullable = false, length = 60)
    private String topicTag;

    @Enumerated(EnumType.STRING)
    @Column(name = "try_task_type", nullable = false, length = 30)
    private TryTaskType tryTaskType = TryTaskType.MCQ;

    @Column(name = "difficulty_tier", nullable = false)
    private Integer difficultyTier = 1;

    @Column(name = "japanese_focus", nullable = false)
    private String japaneseFocus;

    @Column(name = "han_viet_or_mnemonic_i18n", columnDefinition = "json")
    private String hanVietOrMnemonicI18n;

    @Column(name = "hook_i18n", nullable = false, columnDefinition = "json")
    private String hookI18n;

    @Column(name = "learn_content_i18n", nullable = false, columnDefinition = "json")
    private String learnContentI18n;

    @Column(name = "short_media_url", length = 500)
    private String shortMediaUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "audio_qa_status", nullable = false, length = 20)
    private AudioQaStatus audioQaStatus = AudioQaStatus.NONE;

    @Column(name = "try_payload_i18n", nullable = false, columnDefinition = "json")
    private String tryPayloadI18n;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUnitId() { return unitId; }
    public void setUnitId(Long unitId) { this.unitId = unitId; }
    public Integer getCardOrder() { return cardOrder; }
    public void setCardOrder(Integer cardOrder) { this.cardOrder = cardOrder; }
    public String getTopicTag() { return topicTag; }
    public void setTopicTag(String topicTag) { this.topicTag = topicTag; }
    public TryTaskType getTryTaskType() { return tryTaskType; }
    public void setTryTaskType(TryTaskType tryTaskType) { this.tryTaskType = tryTaskType; }
    public Integer getDifficultyTier() { return difficultyTier; }
    public void setDifficultyTier(Integer difficultyTier) { this.difficultyTier = difficultyTier; }
    public String getJapaneseFocus() { return japaneseFocus; }
    public void setJapaneseFocus(String japaneseFocus) { this.japaneseFocus = japaneseFocus; }
    public String getHanVietOrMnemonicI18n() { return hanVietOrMnemonicI18n; }
    public void setHanVietOrMnemonicI18n(String hanVietOrMnemonicI18n) { this.hanVietOrMnemonicI18n = hanVietOrMnemonicI18n; }
    public String getHookI18n() { return hookI18n; }
    public void setHookI18n(String hookI18n) { this.hookI18n = hookI18n; }
    public String getLearnContentI18n() { return learnContentI18n; }
    public void setLearnContentI18n(String learnContentI18n) { this.learnContentI18n = learnContentI18n; }
    public String getShortMediaUrl() { return shortMediaUrl; }
    public void setShortMediaUrl(String shortMediaUrl) { this.shortMediaUrl = shortMediaUrl; }
    public AudioQaStatus getAudioQaStatus() { return audioQaStatus; }
    public void setAudioQaStatus(AudioQaStatus audioQaStatus) { this.audioQaStatus = audioQaStatus; }
    public String getTryPayloadI18n() { return tryPayloadI18n; }
    public void setTryPayloadI18n(String tryPayloadI18n) { this.tryPayloadI18n = tryPayloadI18n; }
}

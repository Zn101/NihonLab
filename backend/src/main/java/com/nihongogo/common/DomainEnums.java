package com.nihongogo.common;

public final class DomainEnums {
    private DomainEnums() {}

    public enum UserRole {
        LEARNER,
        ADMIN_TEACHER
    }

    public enum PublishStatus {
        DRAFT,
        PUBLISHED
    }

    public enum AudioQaStatus {
        NONE,
        PENDING_QA,
        VERIFIED
    }

    public enum TryTaskType {
        MCQ,
        TYPED_KANA,
        SENTENCE_ORDER,
        GUIDED_ROLEPLAY
    }

    public enum QuestionSetType {
        UNIT_PRACTICE,
        KANA_CHECK,
        PLACEMENT_SKIP,
        N5_STYLE_CHECKPOINT
    }

    public enum JlptSectionType {
        KANA,
        VOCAB_KANJI,
        GRAMMAR,
        READING,
        LISTENING
    }

    public enum ReviewStatus {
        PENDING_REVIEW,
        PUBLISHED,
        REJECTED
    }

    public enum AiFeatureType {
        QUESTION_GEN,
        WRONG_ANSWER_EXPLAIN,
        SENTENCE_FEEDBACK
    }
}

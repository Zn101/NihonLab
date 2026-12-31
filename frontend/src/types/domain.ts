export type Locale = 'vi' | 'en';

export type TryTaskType = 'MCQ' | 'TYPED_KANA' | 'SENTENCE_ORDER' | 'GUIDED_ROLEPLAY';

export type AudioQaStatus = 'NONE' | 'PENDING_QA' | 'VERIFIED';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface RoleplayTurn {
  partnerLineJp: string;
  partnerLineTranslation: LocalizedText;
  prompt: LocalizedText;
  options: string[];
  correctIndex: number;
  correctFeedback: LocalizedText;
  wrongFeedback: LocalizedText;
}

export interface LearningCard {
  id: number;
  cardOrder: number;
  topicTag: string;
  tryTaskType: TryTaskType;
  audioQaStatus: AudioQaStatus;
  audioSampleJp: string;
  japaneseFocus: string;
  hanVietOrMnemonic: LocalizedText;
  hook: LocalizedText;
  learn: LocalizedText;
  tryPayload: {
    prompt: LocalizedText;
    options?: string[];
    correctIndex?: number;
    acceptedAnswers?: string[];
    placeholder?: LocalizedText;
    tiles?: string[];
    expectedOrder?: string[];
    /** Used by 2-turn GUIDED_ROLEPLAY */
    roleplayTurns?: RoleplayTurn[];
    correctFeedback: LocalizedText;
    wrongFeedback: LocalizedText;
  };
}

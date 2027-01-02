export type Locale = 'vi' | 'en';

export type JlptLevel = 'n5' | 'n4' | 'n3';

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

export interface UnitDeck {
  unitNumber: number;
  level?: JlptLevel;
  title: LocalizedText;
  jpTitle?: string;
  canDo: LocalizedText;
  allowRomajiBridge: boolean;
  cards: LearningCard[];
}

export type KanjiCategory =
  | 'numbers_time'
  | 'people_school'
  | 'nature_place'
  | 'direction_travel'
  | 'actions_adj';

export interface KanjiExample {
  word: string;
  reading: string;
  meaning: LocalizedText;
}

export interface KanjiItem {
  char: string;
  category: KanjiCategory;
  hanViet: string;
  mnemonicEn: string;
  meaning: LocalizedText;
  onyomi: string;
  kunyomi: string;
  examples: [KanjiExample, KanjiExample];
}

export type ExamSection = 'VOCAB_KANJI' | 'GRAMMAR' | 'READING' | 'LISTENING';

export interface MockExamQuestion {
  id: number;
  section: ExamSection;
  topicTag: string;
  isStarOrder?: boolean;
  readingPassage?: string;
  questionText: LocalizedText;
  mediaAudioUrl?: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanations: Record<'A' | 'B' | 'C' | 'D', LocalizedText>;
}

export interface ParticleRow {
  particle: string;
  reading: string;
  role: LocalizedText;
  exampleJp: string;
  exampleMeaning: LocalizedText;
  pitfall: LocalizedText;
}

export interface GrammarPatternRow {
  unit: number;
  level?: JlptLevel;
  pattern: string;
  meaning: LocalizedText;
  exampleJp: string;
  exampleMeaning: LocalizedText;
}

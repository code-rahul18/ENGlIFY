// ============================================================
// ENGLIFY – Modals Learning Module Types
// ============================================================

export type ModalVerbType = 'pure' | 'semi';

export type ModalCategoryId =
  | 'ability'
  | 'permission'
  | 'possibility'
  | 'obligation'
  | 'advice'
  | 'offers_future'
  | 'past_habits';

export type ModalSentenceType = 'positive' | 'negative' | 'question' | 'conversation';

export interface ModalCategory {
  id: ModalCategoryId;
  name: string;
  hindiName: string;
  description: string;
  hindiDescription: string;
  color: 'emerald' | 'amber' | 'violet' | 'rose' | 'cyan' | 'brand';
  modalIds: string[];
  comparisonTip: string;
}

export interface ModalUseCase {
  title: string;
  hindiTitle: string;
  explanation: string;
  example: string;
  exampleHindi: string;
  tone?: string; // e.g., 'Informal', 'Formal', 'Strong', 'Polite'
}

export interface ModalSentence {
  id: string;
  type: ModalSentenceType;
  english: string;
  hindi: string;
  situation: string;
}

export interface ModalMistake {
  wrong: string;
  right: string;
  reason: string;
}

export interface ModalQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hindiHint?: string;
}

export interface ModalItem {
  id: string;
  word: string; // e.g. "Can", "Could", "Should"
  pastOrNegativeForm: string; // e.g. "can't / cannot"
  type: ModalVerbType;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2';
  categories: ModalCategoryId[];
  color: 'emerald' | 'amber' | 'violet' | 'rose' | 'cyan' | 'brand';
  meaning: string;
  hindiMeaning: string;
  shortTagline: string;
  strengthLabel?: string; // e.g. "100% Ability", "50% Possibility"
  formula: {
    positive: string;
    negative: string;
    question: string;
  };
  uses: ModalUseCase[];
  sentences: ModalSentence[];
  commonMistakes: ModalMistake[];
  quiz: ModalQuizQuestion[];
}

export interface DailyModalModule {
  id: string;
  dayNumber: number; // 1..14 rotating daily curriculum
  title: string;
  hindiTitle: string;
  subtitle: string;
  categoryId: ModalCategoryId;
  focusModalIds: string[];
  estimatedMinutes: number;
  keyTakeaways: {
    point: string;
    hindiPoint: string;
  }[];
  comparisonRows: {
    modal: string;
    meaning: string;
    whenToUse: string;
    sampleSentence: string;
  }[];
  dailySentences: {
    english: string;
    hindi: string;
    highlightModal: string;
  }[];
  dailyQuiz: ModalQuizQuestion[];
}

export interface ModalsProgressState {
  learnedModalIds: string[];
  learnedConnectorIds?: string[];
  bookmarkedSentenceIds: string[];
  completedDailyModuleIds: string[];
  lastDailyCompletedDate: string | null; // YYYY-MM-DD
  dailyStreak: number;
  quizCorrectCount: number;
  quizAttemptedCount: number;
}

// ============================================================
// ENGLIFY – Connectors & Linking Words Module Types
// ============================================================

export type ConnectorType =
  | 'coordinating'
  | 'subordinating'
  | 'correlative'
  | 'transition';

export type ConnectorCategoryId =
  | 'addition'
  | 'contrast'
  | 'cause_reason'
  | 'result_effect'
  | 'time_sequence'
  | 'condition_purpose'
  | 'examples_summary';

export interface ConnectorCategory {
  id: ConnectorCategoryId;
  name: string;
  hindiName: string;
  description: string;
  hindiDescription: string;
  connectorIds: string[];
  comparisonTip: string;
}

export interface ConnectorItem {
  id: string;
  word: string;
  relatedForms: string;
  type: ConnectorType;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2';
  categories: ConnectorCategoryId[];
  meaning: string;
  hindiMeaning: string;
  shortTagline: string;
  toneLabel: string;
  formula: {
    startOfSentence: string;
    middleOfSentence: string;
    punctuationRule: string;
  };
  uses: ModalUseCase[];
  sentences: ModalSentence[];
  commonMistakes: ModalMistake[];
  quiz: ModalQuizQuestion[];
}

// ============================================================
// ENGLIFY – Tenses Module State Types
// ============================================================

export type TenseStatus = 'not_started' | 'in_progress' | 'completed';
export type TestMode = 'quick' | 'standard' | 'challenge' | 'writing';
export type ExerciseType =
  | 'fill_blank'
  | 'multiple_choice'
  | 'sentence_correction'
  | 'sentence_builder'
  | 'sentence_transformation'
  | 'context_based'
  | 'hindi_to_english';

export type LearningSection =
  | 'introduction'
  | 'formula'
  | 'examples'
  | 'sentences'
  | 'practice'
  | 'test'
  | 'mistakes'
  | 'revision';

export type HindiSentenceType = 'positive' | 'negative' | 'interrogative' | 'wh';
export type HindiSentenceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface HindiPracticeSentence {
  id: string;
  tenseId: string;
  hindi: string;
  english: string;
  acceptableAnswers?: string[];
  sentenceType: HindiSentenceType;
  level: HindiSentenceLevel;
  hint?: string;
  explanation?: string;
  hindiExplanation?: string;
  isCustom?: boolean;
}

export interface TenseSentenceProgress {
  lastIndex: number;
  attemptedIds: string[];
  correctIds: string[];
  totalInPool: number;
  lastPracticedAt: string | null;
}

export interface LastSentenceSession {
  tenseId: string;
  tenseName: string;
  hindiName: string;
  nextIndex: number;
  completedCount: number;
  totalCount: number;
  updatedAt: string;
}

export interface TestResult {
  id: string;
  date: string; // ISO date string
  score: number;
  total: number;
  type: TestMode;
  accuracy: number; // 0–100
  timeTaken?: number; // seconds
  writingScore?: number;
  writingTotal?: number;
}

export interface MistakeRecord {
  id: string;
  tenseId: string;
  tenseName: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: string; // ISO date string
  retried: boolean;
  retriedCorrectly: boolean;
  exerciseType: ExerciseType;
}

export interface TenseProgress {
  tenseId: string;
  status: TenseStatus;
  completionPercent: number; // 0–100
  sectionsCompleted: LearningSection[];
  exercisesAttempted: number;
  exercisesCorrect: number;
  testScores: TestResult[];
  lastStudied: string | null; // ISO date string
  bookmarkedExamples: string[]; // example sentence strings
  currentSection: LearningSection;
}

export interface OverallStats {
  totalTensesStarted: number;
  totalTensesCompleted: number;
  totalExercisesAttempted: number;
  totalExercisesCorrect: number;
  overallAccuracy: number; // 0–100
  totalSentencesAttempted: number;
  totalSentencesCorrect: number;
  sentenceAccuracy: number; // 0–100
  weakTenseIds: string[]; // tenses with accuracy < 60%
  totalMistakes: number;
  bestTestScore: number; // highest accuracy across all tests
  currentStreak: number; // consecutive days studied
}

export interface TensesProgressStore {
  progress: Record<string, TenseProgress>;
  mistakes: MistakeRecord[];
  sentenceProgress?: Record<string, TenseSentenceProgress>;
  lastSentenceSession?: LastSentenceSession | null;
  lastUpdated: string;
}

// Default progress for a tense not yet started
export const DEFAULT_TENSE_PROGRESS: Omit<TenseProgress, 'tenseId'> = {
  status: 'not_started',
  completionPercent: 0,
  sectionsCompleted: [],
  exercisesAttempted: 0,
  exercisesCorrect: 0,
  testScores: [],
  lastStudied: null,
  bookmarkedExamples: [],
  currentSection: 'introduction',
};

// Section weights for calculating completion %
export const SECTION_WEIGHTS: Record<LearningSection, number> = {
  introduction: 10,
  formula: 10,
  examples: 10,
  sentences: 25,
  practice: 15,
  test: 20,
  mistakes: 5,
  revision: 5,
};

export const SECTION_ORDER: LearningSection[] = [
  'introduction',
  'formula',
  'examples',
  'sentences',
  'practice',
  'test',
  'mistakes',
  'revision',
];

export const SECTION_LABELS: Record<LearningSection, string> = {
  introduction: 'Introduction',
  formula: 'Formula',
  examples: 'Examples',
  sentences: 'Make Sentences',
  practice: 'Practice',
  test: 'Test',
  mistakes: 'Mistakes',
  revision: 'Revision',
};

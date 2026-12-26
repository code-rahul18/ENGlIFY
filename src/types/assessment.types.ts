import { CEFRLevel } from './user.types';

export type AssessmentType =
  | 'practice_quiz'
  | 'weekly_assessment'
  | 'daily_challenge'
  | 'topic_diagnostic';

export type QuestionSkillType =
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'modals'
  | 'conversations';

export type WeeklyTestMode = 'full_weekly' | 'quick_sprint' | 'weak_area_rescue';

export type QuestionFormat = 'mcq' | 'translation_input';

export interface QuizQuestion {
  id: string;
  skillType: QuestionSkillType;
  questionFormat?: QuestionFormat; // defaults to 'mcq'
  topicRef: string;          // e.g. 'simple_present' or 'can' or 'story-1'
  topicLabel?: string;       // Human-friendly label e.g. 'Simple Present Tense'
  contextPassage?: string;   // Reading passage or conversation prompt context
  prompt: string;
  hindiPrompt?: string;
  options: string[];
  correctOptionIndex: number;
  expectedAnswerText?: string; // for translation_input
  acceptableAnswers?: string[]; // alternative valid English translations
  hint?: string;
  explanation: string;
  hindiExplanation: string;
  sourcePath?: string;       // Deep link e.g. '/tenses/simple_present'
}

export interface UserAnswerRecord {
  questionId: string;
  skillType?: QuestionSkillType;
  questionFormat?: QuestionFormat;
  selectedOptionIndex: number;
  correctOptionIndex?: number;
  userTypedAnswer?: string;
  expectedAnswerText?: string;
  isCorrect: boolean;
  timeSpentSec: number;
  topicRef: string;
  topicLabel?: string;
  prompt?: string;
  hindiPrompt?: string;
  options?: string[];
  explanation?: string;
  hindiExplanation?: string;
}

export interface SkillBreakdownItem {
  skill: QuestionSkillType;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface AssessmentResult {
  id: string;
  assessmentTitle: string;
  assessmentType: AssessmentType;
  mode?: WeeklyTestMode;
  weekKey?: string;          // ISO week e.g. '2026-W49'
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  accuracyPercentage: number;
  timeTakenSec: number;
  xpEarned: number;
  estimatedCefrLevel: CEFRLevel;
  answers: UserAnswerRecord[];
  weakTopicsIdentified: string[];
  skillBreakdown?: SkillBreakdownItem[];
  flaggedCount?: number;
}

export interface DailyActivityEntry {
  date: string;              // YYYY-MM-DD
  xpEarned: number;
  studyMinutes: number;
  testsCompleted: number;
  questionsAnswered: number;
}

export interface WeeklyGoalConfig {
  weeklyTestsTarget: number;
  weeklyXpTarget: number;
  dailyMinutesTarget: number;
}

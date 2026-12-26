import {
  AssessmentResult,
  DailyActivityEntry,
  QuestionSkillType,
  QuizQuestion,
  WeeklyGoalConfig,
} from '../../types';

export interface IAssessmentService {
  getQuestionsBySkill(skill: QuestionSkillType, count?: number): Promise<QuizQuestion[]>;
  getWeeklyAssessmentQuestions(): Promise<QuizQuestion[]>;
  saveAssessmentResult(result: AssessmentResult): Promise<boolean>;
  getAssessmentHistory(): Promise<AssessmentResult[]>;
  getWeakTopics(): Promise<{ topic: string; incorrectCount: number }[]>;
  getWeeklyActivity(): Promise<DailyActivityEntry[]>;
  recordDailyActivity(entry: Omit<DailyActivityEntry, 'date'> & { date?: string }): Promise<DailyActivityEntry[]>;
  getWeeklyGoal(): Promise<WeeklyGoalConfig>;
  saveWeeklyGoal(goal: Partial<WeeklyGoalConfig>): Promise<WeeklyGoalConfig>;
}

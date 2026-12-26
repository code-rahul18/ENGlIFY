import { UserProfile, LearningGoal, CEFRLevel } from '../../types';

export interface IUserService {
  getUserProfile(): Promise<UserProfile>;
  updateGoal(goal: Partial<LearningGoal>): Promise<UserProfile>;
  incrementStreak(): Promise<UserProfile>;
  addXp(amount: number): Promise<UserProfile>;
  recordAssessmentCompletion(params: {
    xpEarned: number;
    accuracyPercentage: number;
    studyMinutes: number;
    estimatedCefrLevel: CEFRLevel;
  }): Promise<UserProfile>;
  resetProgress(): Promise<UserProfile>;
}

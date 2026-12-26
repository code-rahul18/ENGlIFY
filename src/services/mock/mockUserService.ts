import { IUserService } from '../interfaces/IUserService';
import { UserProfile, LearningGoal, CEFRLevel } from '../../types';
import { INITIAL_MOCK_USER } from './data/mockUser';
import { LocalStorageService } from '../storage/localStorageService';
import { appConfig } from '../../config/appConfig';

export class MockUserService implements IUserService {
  private getStoredUser(): UserProfile {
    return LocalStorageService.getItem<UserProfile>(
      appConfig.storageKeys.userProfile,
      INITIAL_MOCK_USER
    );
  }

  private saveUser(user: UserProfile): void {
    LocalStorageService.setItem(appConfig.storageKeys.userProfile, user);
  }

  public async getUserProfile(): Promise<UserProfile> {
    return this.getStoredUser();
  }

  public async updateGoal(goal: Partial<LearningGoal>): Promise<UserProfile> {
    const user = this.getStoredUser();
    user.goal = { ...user.goal, ...goal };
    this.saveUser(user);
    return user;
  }

  public async incrementStreak(): Promise<UserProfile> {
    const user = this.getStoredUser();
    const today = new Date().toISOString().split('T')[0];

    if (user.streak.lastActiveDate !== today) {
      user.streak.currentStreak += 1;
      if (user.streak.currentStreak > user.streak.longestStreak) {
        user.streak.longestStreak = user.streak.currentStreak;
      }
      user.streak.lastActiveDate = today;
      user.streak.activeToday = true;
      this.saveUser(user);
    }

    return user;
  }

  public async addXp(amount: number): Promise<UserProfile> {
    const user = this.getStoredUser();
    user.stats.currentXp += amount;
    // Level up calculation: each level needs 500 XP per tier
    const calculatedLevel = Math.floor(user.stats.currentXp / 500) + 1;
    user.stats.currentLevel = calculatedLevel;
    this.saveUser(user);
    return user;
  }

  public async recordAssessmentCompletion(params: {
    xpEarned: number;
    accuracyPercentage: number;
    studyMinutes: number;
    estimatedCefrLevel: CEFRLevel;
  }): Promise<UserProfile> {
    const user = this.getStoredUser();
    const prevQuizzes = user.stats.totalQuizzesTaken;
    const nextQuizzes = prevQuizzes + 1;
    const weightedAvg = Math.round(
      (user.stats.averageAccuracy * prevQuizzes + params.accuracyPercentage) / nextQuizzes
    );

    user.stats.totalQuizzesTaken = nextQuizzes;
    user.stats.averageAccuracy = weightedAvg;
    user.stats.totalStudyMinutes += Math.max(1, params.studyMinutes);
    user.stats.currentXp += params.xpEarned;
    user.stats.currentLevel = Math.floor(user.stats.currentXp / 500) + 1;
    user.stats.cefrLevel = params.estimatedCefrLevel;

    // Unlock/advance badges dynamically
    user.badges = user.badges.map((badge) => {
      if (badge.id === 'b-4' && params.accuracyPercentage >= 80) {
        const nextProg = Math.min(100, badge.progressPercent + 25);
        return {
          ...badge,
          progressPercent: nextProg,
          unlockedAt: nextProg >= 100 && !badge.unlockedAt ? new Date().toISOString().split('T')[0] : badge.unlockedAt,
        };
      }
      return badge;
    });

    this.saveUser(user);
    return user;
  }

  public async resetProgress(): Promise<UserProfile> {
    this.saveUser(INITIAL_MOCK_USER);
    return INITIAL_MOCK_USER;
  }
}

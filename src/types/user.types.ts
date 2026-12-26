export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  streakFreezesAvailable: number;
  activeToday: boolean;
}

export interface UserStats {
  totalWordsLearned: number;
  totalStoriesRead: number;
  totalQuizzesTaken: number;
  averageAccuracy: number;
  totalStudyMinutes: number;
  currentXp: number;
  currentLevel: number;
  cefrLevel: CEFRLevel;
}

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  category: 'streak' | 'vocab' | 'grammar' | 'reading' | 'assessment';
  icon: string;
  unlockedAt: string | null;
  progressPercent: number;
}

export interface LearningGoal {
  dailyMinutesTarget: number;
  dailyWordsTarget: number;
  preferredReminderTime: string; // HH:mm
  primaryFocus: 'speaking' | 'grammar' | 'reading' | 'career';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  nativeLanguage: 'hi' | string;
  targetLanguage: 'en';
  joinedDate: string;
  stats: UserStats;
  streak: StreakInfo;
  goal: LearningGoal;
  badges: BadgeItem[];
}

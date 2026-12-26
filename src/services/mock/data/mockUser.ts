import { UserProfile } from '../../../types';

export const INITIAL_MOCK_USER: UserProfile = {
  id: 'user-001',
  name: 'Aarav Sharma',
  email: 'aarav.learner@englify.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  nativeLanguage: 'en',
  targetLanguage: 'en',
  joinedDate: '2026-10-15',
  stats: {
    totalWordsLearned: 142,
    totalStoriesRead: 18,
    totalQuizzesTaken: 24,
    averageAccuracy: 88,
    totalStudyMinutes: 340,
    currentXp: 1850,
    currentLevel: 4,
    cefrLevel: 'B1',
  },
  streak: {
    currentStreak: 7,
    longestStreak: 14,
    lastActiveDate: new Date().toISOString().split('T')[0],
    streakFreezesAvailable: 2,
    activeToday: true,
  },
  goal: {
    dailyMinutesTarget: 25,
    dailyWordsTarget: 10,
    preferredReminderTime: '08:30',
    primaryFocus: 'speaking',
  },
  badges: [
    {
      id: 'b-1',
      name: '7-Day Streak Master',
      description: 'Maintained a flawless English study streak for 7 consecutive days',
      category: 'streak',
      icon: 'Flame',
      unlockedAt: '2026-11-01',
      progressPercent: 100,
    },
    {
      id: 'b-2',
      name: 'Centurion of Words',
      description: 'Mastered over 100 new vocabulary words with Hindi context',
      category: 'vocab',
      icon: 'Library',
      unlockedAt: '2026-10-28',
      progressPercent: 100,
    },
    {
      id: 'b-3',
      name: 'Tense Architect',
      description: 'Completed all 12 Tense modules and passed the checkpoint quiz',
      category: 'grammar',
      icon: 'CheckCircle2',
      unlockedAt: null,
      progressPercent: 75,
    },
    {
      id: 'b-4',
      name: 'Fluent Orator',
      description: 'Achieved 90%+ pronunciation accuracy on 10 speaking drills',
      category: 'assessment',
      icon: 'Mic',
      unlockedAt: null,
      progressPercent: 50,
    }
  ]
};

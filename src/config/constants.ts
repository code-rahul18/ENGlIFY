import { CEFRLevel } from '../types';

export const APP_NAME = 'ENGLIFY';
export const APP_TAGLINE = 'Learn. Practice. Speak. Grow.';

export const CEFR_LEVELS: { level: CEFRLevel; title: string; description: string }[] = [
  { level: 'A1', title: 'Beginner', description: 'Basic phrases and everyday expressions' },
  { level: 'A2', title: 'Elementary', description: 'Simple routine communication and past events' },
  { level: 'B1', title: 'Intermediate', description: 'Work, travel, hobbies, and personal opinions' },
  { level: 'B2', title: 'Upper Intermediate', description: 'Fluent technical and abstract discussions' },
  { level: 'C1', title: 'Advanced', description: 'Complex professional communication and nuances' },
  { level: 'C2', title: 'Mastery', description: 'Near-native fluency, spontaneous precision' },
];

export const XP_CONFIG = {
  STORY_READ: 25,
  WORD_MASTERED: 10,
  QUIZ_QUESTION_CORRECT: 5,
  DAILY_CHALLENGE_COMPLETED: 50,
  SPEAKING_PRACTICE_COMPLETED: 20,
};

export const DEFAULT_DAILY_WORD_TARGET = 10;

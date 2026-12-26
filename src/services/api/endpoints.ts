/**
 * Future ASP.NET Core REST API Endpoints
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
    ME: '/auth/me',
  },
  VOCABULARY: {
    ALL: '/vocabulary',
    DAILY_TARGET: '/vocabulary/daily',
    BY_ID: (id: string) => `/vocabulary/${id}`,
    SAVE_WORD: (id: string) => `/vocabulary/${id}/save`,
    MARK_DIFFICULT: (id: string) => `/vocabulary/${id}/difficult`,
    MARK_MASTERED: (id: string) => `/vocabulary/${id}/mastered`,
  },
  READING: {
    STORIES: '/reading/stories',
    STORY_BY_ID: (id: string) => `/reading/stories/${id}`,
    COMPLETE_STORY: (id: string) => `/reading/stories/${id}/complete`,
  },
  GRAMMAR: {
    TOPICS: '/grammar/topics',
    TOPIC_BY_ID: (id: string) => `/grammar/topics/${id}`,
  },
  ASSESSMENTS: {
    PRACTICE_TESTS: '/assessments/practice',
    WEEKLY_EXAMS: '/assessments/weekly',
    SUBMIT_RESULT: '/assessments/submit',
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE_GOAL: '/user/goals',
    UPDATE_STREAK: '/user/streak',
    STATS: '/user/stats',
  },
};

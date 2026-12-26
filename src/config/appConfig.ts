export const appConfig = {
  appName: 'ENGLIFY',
  tagline: 'Learn. Practice. Speak. Grow.',
  version: '1.0.0',
  isMockData: true,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  speechSynthesis: {
    defaultRate: 1.0,
    defaultPitch: 1.0,
    preferredVoiceLanguages: ['en-US', 'en-GB', 'en-IN'],
  },
  storageKeys: {
    userProfile: 'englify_user_profile',
    savedWords: 'englify_saved_words',
    learningProgress: 'englify_progress',
    themePreference: 'englify_theme',
    settings: 'englify_settings',
  },
};

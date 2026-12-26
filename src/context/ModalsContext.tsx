import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ModalsProgressState } from '../types/modals.types';
import { getTodayIsoDate } from '../data/modalsData';
import { LocalStorageService } from '../services/storage/localStorageService';

const STORAGE_KEY = 'englify_modals_progress_v1';

const DEFAULT_PROGRESS: ModalsProgressState = {
  learnedModalIds: [],
  learnedConnectorIds: [],
  bookmarkedSentenceIds: [],
  completedDailyModuleIds: [],
  lastDailyCompletedDate: null,
  dailyStreak: 0,
  quizCorrectCount: 0,
  quizAttemptedCount: 0,
};

interface ModalsContextValue {
  progress: ModalsProgressState;
  isModalLearned: (modalId: string) => boolean;
  toggleModalLearned: (modalId: string) => void;
  isConnectorLearned: (connectorId: string) => boolean;
  toggleConnectorLearned: (connectorId: string) => void;
  isSentenceBookmarked: (sentenceId: string) => boolean;
  toggleSentenceBookmark: (sentenceId: string) => void;
  isDailyModuleCompleted: (moduleId: string) => boolean;
  completeDailyModule: (moduleId: string) => void;
  recordQuizAttempt: (isCorrect: boolean) => void;
  resetModalsProgress: () => void;
  quizAccuracy: number;
}

const ModalsContext = createContext<ModalsContextValue | undefined>(undefined);

function getYesterdayIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayIsoDate(d);
}

export const ModalsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [progress, setProgress] = useState<ModalsProgressState>(() =>
    LocalStorageService.getItem<ModalsProgressState>(
      STORAGE_KEY,
      DEFAULT_PROGRESS,
    ),
  );

  useEffect(() => {
    LocalStorageService.setItem(STORAGE_KEY, progress);
  }, [progress]);

  const isModalLearned = useCallback(
    (modalId: string) => progress.learnedModalIds.includes(modalId),
    [progress.learnedModalIds],
  );

  const toggleModalLearned = useCallback((modalId: string) => {
    setProgress((prev) => {
      const exists = prev.learnedModalIds.includes(modalId);
      return {
        ...prev,
        learnedModalIds: exists
          ? prev.learnedModalIds.filter((id) => id !== modalId)
          : [...prev.learnedModalIds, modalId],
      };
    });
  }, []);

  const isConnectorLearned = useCallback(
    (connectorId: string) =>
      (progress.learnedConnectorIds ?? []).includes(connectorId),
    [progress.learnedConnectorIds],
  );

  const toggleConnectorLearned = useCallback((connectorId: string) => {
    setProgress((prev) => {
      const current = prev.learnedConnectorIds ?? [];
      const exists = current.includes(connectorId);
      return {
        ...prev,
        learnedConnectorIds: exists
          ? current.filter((id) => id !== connectorId)
          : [...current, connectorId],
      };
    });
  }, []);

  const isSentenceBookmarked = useCallback(
    (sentenceId: string) => progress.bookmarkedSentenceIds.includes(sentenceId),
    [progress.bookmarkedSentenceIds],
  );

  const toggleSentenceBookmark = useCallback((sentenceId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSentenceIds.includes(sentenceId);
      return {
        ...prev,
        bookmarkedSentenceIds: exists
          ? prev.bookmarkedSentenceIds.filter((id) => id !== sentenceId)
          : [...prev.bookmarkedSentenceIds, sentenceId],
      };
    });
  }, []);

  const isDailyModuleCompleted = useCallback(
    (moduleId: string) => progress.completedDailyModuleIds.includes(moduleId),
    [progress.completedDailyModuleIds],
  );

  const completeDailyModule = useCallback((moduleId: string) => {
    const today = getTodayIsoDate();
    const yesterday = getYesterdayIsoDate();

    setProgress((prev) => {
      const alreadyDone = prev.completedDailyModuleIds.includes(moduleId);
      let nextStreak = prev.dailyStreak;

      if (prev.lastDailyCompletedDate !== today) {
        if (prev.lastDailyCompletedDate === yesterday) {
          nextStreak = prev.dailyStreak + 1;
        } else {
          nextStreak = 1;
        }
      }

      return {
        ...prev,
        completedDailyModuleIds: alreadyDone
          ? prev.completedDailyModuleIds
          : [...prev.completedDailyModuleIds, moduleId],
        lastDailyCompletedDate: today,
        dailyStreak: Math.max(1, nextStreak),
      };
    });
  }, []);

  const recordQuizAttempt = useCallback((isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizAttemptedCount: prev.quizAttemptedCount + 1,
      quizCorrectCount: prev.quizCorrectCount + (isCorrect ? 1 : 0),
    }));
  }, []);

  const resetModalsProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    LocalStorageService.removeItem(STORAGE_KEY);
  }, []);

  const quizAccuracy = useMemo(() => {
    if (progress.quizAttemptedCount === 0) return 0;
    return Math.round(
      (progress.quizCorrectCount / progress.quizAttemptedCount) * 100,
    );
  }, [progress.quizAttemptedCount, progress.quizCorrectCount]);

  const value = useMemo<ModalsContextValue>(
    () => ({
      progress,
      isModalLearned,
      toggleModalLearned,
      isConnectorLearned,
      toggleConnectorLearned,
      isSentenceBookmarked,
      toggleSentenceBookmark,
      isDailyModuleCompleted,
      completeDailyModule,
      recordQuizAttempt,
      resetModalsProgress,
      quizAccuracy,
    }),
    [
      progress,
      isModalLearned,
      toggleModalLearned,
      isConnectorLearned,
      toggleConnectorLearned,
      isSentenceBookmarked,
      toggleSentenceBookmark,
      isDailyModuleCompleted,
      completeDailyModule,
      recordQuizAttempt,
      resetModalsProgress,
      quizAccuracy,
    ],
  );

  return (
    <ModalsContext.Provider value={value}>{children}</ModalsContext.Provider>
  );
};

export function useModals(): ModalsContextValue {
  const ctx = useContext(ModalsContext);
  if (!ctx) {
    throw new Error('useModals must be used inside ModalsProvider');
  }
  return ctx;
}

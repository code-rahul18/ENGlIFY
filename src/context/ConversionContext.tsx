import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ConversationProgressState } from '../types/conversion.types';
import { LocalStorageService } from '../services/storage/localStorageService';

const STORAGE_KEY = 'englify_conversations_progress_v1';

const DEFAULT_PROGRESS: ConversationProgressState = {
  completedScenarioIds: [],
  bookmarkedPhraseIds: [],
  roleplayCorrectCount: 0,
  roleplayAttemptedCount: 0,
};

interface ConversionContextValue {
  progress: ConversationProgressState;
  isScenarioCompleted: (scenarioId: string) => boolean;
  toggleScenarioCompleted: (scenarioId: string) => void;
  isPhraseBookmarked: (phraseId: string) => boolean;
  togglePhraseBookmark: (phraseId: string) => void;
  recordRoleplayAttempt: (isCorrect: boolean) => void;
  resetProgress: () => void;
  roleplayAccuracy: number;
}

const ConversionContext = createContext<ConversionContextValue | undefined>(
  undefined,
);

export const ConversionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [progress, setProgress] = useState<ConversationProgressState>(() =>
    LocalStorageService.getItem<ConversationProgressState>(
      STORAGE_KEY,
      DEFAULT_PROGRESS,
    ),
  );

  useEffect(() => {
    LocalStorageService.setItem(STORAGE_KEY, progress);
  }, [progress]);

  const isScenarioCompleted = useCallback(
    (scenarioId: string) => progress.completedScenarioIds.includes(scenarioId),
    [progress.completedScenarioIds],
  );

  const toggleScenarioCompleted = useCallback((scenarioId: string) => {
    setProgress((prev) => {
      const exists = prev.completedScenarioIds.includes(scenarioId);
      return {
        ...prev,
        completedScenarioIds: exists
          ? prev.completedScenarioIds.filter((id) => id !== scenarioId)
          : [...prev.completedScenarioIds, scenarioId],
      };
    });
  }, []);

  const isPhraseBookmarked = useCallback(
    (phraseId: string) => progress.bookmarkedPhraseIds.includes(phraseId),
    [progress.bookmarkedPhraseIds],
  );

  const togglePhraseBookmark = useCallback((phraseId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedPhraseIds.includes(phraseId);
      return {
        ...prev,
        bookmarkedPhraseIds: exists
          ? prev.bookmarkedPhraseIds.filter((id) => id !== phraseId)
          : [...prev.bookmarkedPhraseIds, phraseId],
      };
    });
  }, []);

  const recordRoleplayAttempt = useCallback((isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      roleplayAttemptedCount: prev.roleplayAttemptedCount + 1,
      roleplayCorrectCount: prev.roleplayCorrectCount + (isCorrect ? 1 : 0),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    LocalStorageService.removeItem(STORAGE_KEY);
  }, []);

  const roleplayAccuracy = useMemo(() => {
    if (progress.roleplayAttemptedCount === 0) return 0;
    return Math.round(
      (progress.roleplayCorrectCount / progress.roleplayAttemptedCount) * 100,
    );
  }, [progress.roleplayAttemptedCount, progress.roleplayCorrectCount]);

  const value = useMemo<ConversionContextValue>(
    () => ({
      progress,
      isScenarioCompleted,
      toggleScenarioCompleted,
      isPhraseBookmarked,
      togglePhraseBookmark,
      recordRoleplayAttempt,
      resetProgress,
      roleplayAccuracy,
    }),
    [
      progress,
      isScenarioCompleted,
      toggleScenarioCompleted,
      isPhraseBookmarked,
      togglePhraseBookmark,
      recordRoleplayAttempt,
      resetProgress,
      roleplayAccuracy,
    ],
  );

  return (
    <ConversionContext.Provider value={value}>
      {children}
    </ConversionContext.Provider>
  );
};

export function useConversion(): ConversionContextValue {
  const ctx = useContext(ConversionContext);
  if (!ctx) {
    throw new Error('useConversion must be used inside ConversionProvider');
  }
  return ctx;
}

import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';
import {
  TenseProgress,
  MistakeRecord,
  TestResult,
  OverallStats,
  LearningSection,
  TensesProgressStore,
  DEFAULT_TENSE_PROGRESS,
  SECTION_WEIGHTS,
  ExerciseType,
  TenseSentenceProgress,
  LastSentenceSession,
} from '../types/tenses.types';

const STORAGE_KEY = 'englify_tenses_progress_v1';

const DEFAULT_SENTENCE_PROGRESS: TenseSentenceProgress = {
  lastIndex: 0,
  attemptedIds: [],
  correctIds: [],
  totalInPool: 0,
  lastPracticedAt: null,
};

// ─── Context Shape ────────────────────────────────────────────
interface TensesContextType {
  progress: Record<string, TenseProgress>;
  mistakes: MistakeRecord[];
  sentenceProgress: Record<string, TenseSentenceProgress>;
  lastSentenceSession: LastSentenceSession | null;
  overallStats: OverallStats;

  // Progress mutations
  markSectionComplete: (tenseId: string, section: LearningSection) => void;
  setCurrentSection: (tenseId: string, section: LearningSection) => void;
  recordExerciseAnswer: (tenseId: string, correct: boolean) => void;
  recordTestResult: (tenseId: string, result: TestResult) => void;
  getTenseProgress: (tenseId: string) => TenseProgress;

  // Sentence-making progress & resume session
  getTenseSentenceProgress: (tenseId: string) => TenseSentenceProgress;
  recordSentenceAttempt: (params: {
    tenseId: string;
    tenseName: string;
    hindiName: string;
    sentenceId: string;
    nextIndex: number;
    totalCount: number;
    correct: boolean;
  }) => void;
  setLastSentencePosition: (params: {
    tenseId: string;
    tenseName: string;
    hindiName: string;
    nextIndex: number;
    totalCount: number;
  }) => void;
  resetTenseSentenceProgress: (tenseId: string) => void;

  // Bookmarks
  toggleBookmark: (tenseId: string, example: string) => void;
  isBookmarked: (tenseId: string, example: string) => boolean;

  // Mistakes
  recordMistake: (params: {
    tenseId: string;
    tenseName: string;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    exerciseType: ExerciseType;
  }) => void;
  getMistakesForTense: (tenseId: string) => MistakeRecord[];
  markMistakeRetried: (mistakeId: string, correctly: boolean) => void;
  clearMistakesForTense: (tenseId: string) => void;
}

// ─── Context ─────────────────────────────────────────────────
const TensesContext = createContext<TensesContextType | undefined>(undefined);

// ─── Helper: Compute completion percent ──────────────────────
function computeCompletion(sectionsCompleted: LearningSection[]): number {
  const total = Object.values(SECTION_WEIGHTS).reduce((a, b) => a + b, 0);
  const earned = sectionsCompleted.reduce(
    (sum, sec) => sum + (SECTION_WEIGHTS[sec] ?? 0),
    0,
  );
  return Math.min(100, Math.round((earned / total) * 100));
}

// ─── Helper: Compute overall stats ───────────────────────────
function computeOverallStats(
  progress: Record<string, TenseProgress>,
  mistakes: MistakeRecord[],
  sentenceProgress: Record<string, TenseSentenceProgress>,
): OverallStats {
  const values = Object.values(progress);
  const totalTensesStarted = values.filter((p) => p.status !== 'not_started').length;
  const totalTensesCompleted = values.filter((p) => p.status === 'completed').length;
  const totalExercisesAttempted = values.reduce((s, p) => s + p.exercisesAttempted, 0);
  const totalExercisesCorrect = values.reduce((s, p) => s + p.exercisesCorrect, 0);
  const overallAccuracy =
    totalExercisesAttempted === 0
      ? 0
      : Math.round((totalExercisesCorrect / totalExercisesAttempted) * 100);

  const sentenceValues = Object.values(sentenceProgress);
  const totalSentencesAttempted = sentenceValues.reduce(
    (s, sp) => s + sp.attemptedIds.length,
    0,
  );
  const totalSentencesCorrect = sentenceValues.reduce(
    (s, sp) => s + sp.correctIds.length,
    0,
  );
  const sentenceAccuracy =
    totalSentencesAttempted === 0
      ? 0
      : Math.round((totalSentencesCorrect / totalSentencesAttempted) * 100);

  const weakTenseIds = values
    .filter((p) => {
      if (p.exercisesAttempted < 5) return false;
      return p.exercisesAttempted > 0 &&
        (p.exercisesCorrect / p.exercisesAttempted) * 100 < 60;
    })
    .map((p) => p.tenseId);

  const allScores = values.flatMap((p) => p.testScores.map((t) => t.accuracy));
  const bestTestScore = allScores.length > 0 ? Math.max(...allScores) : 0;

  return {
    totalTensesStarted,
    totalTensesCompleted,
    totalExercisesAttempted,
    totalExercisesCorrect,
    overallAccuracy,
    totalSentencesAttempted,
    totalSentencesCorrect,
    sentenceAccuracy,
    weakTenseIds,
    totalMistakes: mistakes.length,
    bestTestScore,
    currentStreak: 0, // Extended via AuthContext in future
  };
}

// ─── Provider ────────────────────────────────────────────────
export const TensesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<Record<string, TenseProgress>>({});
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [sentenceProgress, setSentenceProgress] = useState<Record<string, TenseSentenceProgress>>({});
  const [lastSentenceSession, setLastSentenceSession] = useState<LastSentenceSession | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [overallStats, setOverallStats] = useState<OverallStats>({
    totalTensesStarted: 0,
    totalTensesCompleted: 0,
    totalExercisesAttempted: 0,
    totalExercisesCorrect: 0,
    overallAccuracy: 0,
    totalSentencesAttempted: 0,
    totalSentencesCorrect: 0,
    sentenceAccuracy: 0,
    weakTenseIds: [],
    totalMistakes: 0,
    bestTestScore: 0,
    currentStreak: 0,
  });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const store: TensesProgressStore = JSON.parse(raw);
        setProgress(store.progress ?? {});
        setMistakes(store.mistakes ?? []);
        setSentenceProgress(store.sentenceProgress ?? {});
        setLastSentenceSession(store.lastSentenceSession ?? null);
      }
    } catch {
      /* ignore corrupted storage */
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (!hydrated) return;
    try {
      const store: TensesProgressStore = {
        progress,
        mistakes,
        sentenceProgress,
        lastSentenceSession,
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      setOverallStats(computeOverallStats(progress, mistakes, sentenceProgress));
    } catch {
      /* ignore quota errors */
    }
  }, [progress, mistakes, sentenceProgress, lastSentenceSession, hydrated]);

  // ─── Get or initialize tense progress ────────────────────
  const getTenseProgress = useCallback(
    (tenseId: string): TenseProgress => {
      return (
        progress[tenseId] ?? {
          ...DEFAULT_TENSE_PROGRESS,
          tenseId,
        }
      );
    },
    [progress],
  );

  // ─── Mark a section complete ──────────────────────────────
  const markSectionComplete = useCallback(
    (tenseId: string, section: LearningSection) => {
      setProgress((prev) => {
        const existing = prev[tenseId] ?? { ...DEFAULT_TENSE_PROGRESS, tenseId };
        const sections = existing.sectionsCompleted.includes(section)
          ? existing.sectionsCompleted
          : [...existing.sectionsCompleted, section];
        const completion = computeCompletion(sections);
        const updated: TenseProgress = {
          ...existing,
          sectionsCompleted: sections,
          completionPercent: completion,
          status:
            completion >= 100
              ? 'completed'
              : sections.length > 0
              ? 'in_progress'
              : 'not_started',
          lastStudied: new Date().toISOString(),
        };
        return { ...prev, [tenseId]: updated };
      });
    },
    [],
  );

  // ─── Set current section ─────────────────────────────────
  const setCurrentSection = useCallback(
    (tenseId: string, section: LearningSection) => {
      setProgress((prev) => {
        const existing = prev[tenseId] ?? { ...DEFAULT_TENSE_PROGRESS, tenseId };
        return {
          ...prev,
          [tenseId]: {
            ...existing,
            currentSection: section,
            status: existing.status === 'not_started' ? 'in_progress' : existing.status,
            lastStudied: new Date().toISOString(),
          },
        };
      });
    },
    [],
  );

  // ─── Record exercise answer ───────────────────────────────
  const recordExerciseAnswer = useCallback(
    (tenseId: string, correct: boolean) => {
      setProgress((prev) => {
        const existing = prev[tenseId] ?? { ...DEFAULT_TENSE_PROGRESS, tenseId };
        return {
          ...prev,
          [tenseId]: {
            ...existing,
            exercisesAttempted: existing.exercisesAttempted + 1,
            exercisesCorrect: existing.exercisesCorrect + (correct ? 1 : 0),
            status: existing.status === 'not_started' ? 'in_progress' : existing.status,
            lastStudied: new Date().toISOString(),
          },
        };
      });
    },
    [],
  );

  // ─── Record test result ───────────────────────────────────
  const recordTestResult = useCallback(
    (tenseId: string, result: TestResult) => {
      setProgress((prev) => {
        const existing = prev[tenseId] ?? { ...DEFAULT_TENSE_PROGRESS, tenseId };
        const scores = [...existing.testScores, result];
        const sections = existing.sectionsCompleted.includes('test')
          ? existing.sectionsCompleted
          : [...existing.sectionsCompleted, 'test' as LearningSection];
        const completion = computeCompletion(sections);
        return {
          ...prev,
          [tenseId]: {
            ...existing,
            testScores: scores,
            sectionsCompleted: sections,
            completionPercent: completion,
            status:
              completion >= 100
                ? 'completed'
                : 'in_progress',
            lastStudied: new Date().toISOString(),
          },
        };
      });
    },
    [],
  );

  // ─── Sentence-Making Progress & Resume Session ─────────────
  const getTenseSentenceProgress = useCallback(
    (tenseId: string): TenseSentenceProgress => {
      return sentenceProgress[tenseId] ?? { ...DEFAULT_SENTENCE_PROGRESS };
    },
    [sentenceProgress],
  );

  const recordSentenceAttempt = useCallback(
    (params: {
      tenseId: string;
      tenseName: string;
      hindiName: string;
      sentenceId: string;
      nextIndex: number;
      totalCount: number;
      correct: boolean;
    }) => {
      const now = new Date().toISOString();
      let updatedCompleted = 0;

      setSentenceProgress((prev) => {
        const existing = prev[params.tenseId] ?? { ...DEFAULT_SENTENCE_PROGRESS };
        const attemptedIds = existing.attemptedIds.includes(params.sentenceId)
          ? existing.attemptedIds
          : [...existing.attemptedIds, params.sentenceId];
        const correctIds =
          params.correct && !existing.correctIds.includes(params.sentenceId)
            ? [...existing.correctIds, params.sentenceId]
            : existing.correctIds;

        updatedCompleted = attemptedIds.length;

        return {
          ...prev,
          [params.tenseId]: {
            lastIndex: Math.max(0, params.nextIndex),
            attemptedIds,
            correctIds,
            totalInPool: params.totalCount,
            lastPracticedAt: now,
          },
        };
      });

      setLastSentenceSession((prev) => {
        const prevCount =
          prev && prev.tenseId === params.tenseId ? prev.completedCount : 0;
        const completedCount = Math.max(updatedCompleted, prevCount);
        return {
          tenseId: params.tenseId,
          tenseName: params.tenseName,
          hindiName: params.hindiName,
          nextIndex: Math.max(0, params.nextIndex),
          completedCount,
          totalCount: params.totalCount,
          updatedAt: now,
        };
      });
    },
    [],
  );

  const setLastSentencePosition = useCallback(
    (params: {
      tenseId: string;
      tenseName: string;
      hindiName: string;
      nextIndex: number;
      totalCount: number;
    }) => {
      const now = new Date().toISOString();
      setSentenceProgress((prev) => {
        const existing = prev[params.tenseId] ?? { ...DEFAULT_SENTENCE_PROGRESS };
        return {
          ...prev,
          [params.tenseId]: {
            ...existing,
            lastIndex: Math.max(0, params.nextIndex),
            totalInPool: params.totalCount,
            lastPracticedAt: now,
          },
        };
      });
      setLastSentenceSession((prev) => ({
        tenseId: params.tenseId,
        tenseName: params.tenseName,
        hindiName: params.hindiName,
        nextIndex: Math.max(0, params.nextIndex),
        completedCount:
          prev && prev.tenseId === params.tenseId
            ? prev.completedCount
            : (sentenceProgress[params.tenseId]?.attemptedIds.length ?? 0),
        totalCount: params.totalCount,
        updatedAt: now,
      }));
    },
    [sentenceProgress],
  );

  const resetTenseSentenceProgress = useCallback((tenseId: string) => {
    setSentenceProgress((prev) => ({
      ...prev,
      [tenseId]: { ...DEFAULT_SENTENCE_PROGRESS },
    }));
  }, []);

  // ─── Bookmarks ────────────────────────────────────────────
  const toggleBookmark = useCallback(
    (tenseId: string, example: string) => {
      setProgress((prev) => {
        const existing = prev[tenseId] ?? { ...DEFAULT_TENSE_PROGRESS, tenseId };
        const bookmarks = existing.bookmarkedExamples.includes(example)
          ? existing.bookmarkedExamples.filter((e) => e !== example)
          : [...existing.bookmarkedExamples, example];
        return {
          ...prev,
          [tenseId]: { ...existing, bookmarkedExamples: bookmarks },
        };
      });
    },
    [],
  );

  const isBookmarked = useCallback(
    (tenseId: string, example: string): boolean => {
      return (progress[tenseId]?.bookmarkedExamples ?? []).includes(example);
    },
    [progress],
  );

  // ─── Mistakes ─────────────────────────────────────────────
  const recordMistake = useCallback(
    (params: {
      tenseId: string;
      tenseName: string;
      question: string;
      userAnswer: string;
      correctAnswer: string;
      explanation: string;
      exerciseType: ExerciseType;
    }) => {
      const record: MistakeRecord = {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        ...params,
        timestamp: new Date().toISOString(),
        retried: false,
        retriedCorrectly: false,
      };
      setMistakes((prev) => [record, ...prev.slice(0, 199)]); // cap at 200
    },
    [],
  );

  const getMistakesForTense = useCallback(
    (tenseId: string): MistakeRecord[] => {
      return mistakes.filter((m) => m.tenseId === tenseId);
    },
    [mistakes],
  );

  const markMistakeRetried = useCallback(
    (mistakeId: string, correctly: boolean) => {
      setMistakes((prev) =>
        prev.map((m) =>
          m.id === mistakeId ? { ...m, retried: true, retriedCorrectly: correctly } : m,
        ),
      );
    },
    [],
  );

  const clearMistakesForTense = useCallback((tenseId: string) => {
    setMistakes((prev) => prev.filter((m) => m.tenseId !== tenseId));
  }, []);

  return (
    <TensesContext.Provider
      value={{
        progress,
        mistakes,
        sentenceProgress,
        lastSentenceSession,
        overallStats,
        markSectionComplete,
        setCurrentSection,
        recordExerciseAnswer,
        recordTestResult,
        getTenseProgress,
        getTenseSentenceProgress,
        recordSentenceAttempt,
        setLastSentencePosition,
        resetTenseSentenceProgress,
        toggleBookmark,
        isBookmarked,
        recordMistake,
        getMistakesForTense,
        markMistakeRetried,
        clearMistakesForTense,
      }}
    >
      {children}
    </TensesContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────
export const useTenses = (): TensesContextType => {
  const ctx = useContext(TensesContext);
  if (!ctx) throw new Error('useTenses must be used inside TensesProvider');
  return ctx;
};

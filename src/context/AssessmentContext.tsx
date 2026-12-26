import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AssessmentResult,
  DailyActivityEntry,
  QuestionSkillType,
  QuizQuestion,
  StoryItem,
  UserAnswerRecord,
  WeeklyGoalConfig,
  WeeklyTestMode,
} from '../types';
import { assessmentService, readingService } from '../services';
import { useAuth } from './AuthContext';
import { useAdmin } from './AdminContext';
import { useVocabulary } from './VocabularyContext';
import { useTenses } from './TensesContext';
import { useModals } from './ModalsContext';
import { useConversion } from './ConversionContext';
import { XP_CONFIG } from '../config/constants';
import { calculateCefrLevel } from '../utils/cefrCalculator';
import { evaluateSentenceTranslation } from '../utils/tenseSentenceUtils';
import {
  computeSkillBreakdown,
  formatIsoWeekLabel,
  generateWeeklyTestQuestions,
  getIsoWeekKey,
  WEEKLY_TEST_MODES,
} from '../utils/weeklyTestGenerator';
import { computeCrossModuleAnalytics, CrossModuleAnalytics } from '../utils/progressAnalytics';

interface SubmitWeeklyTestParams {
  mode: WeeklyTestMode;
  focusSkill: QuestionSkillType | 'all';
  questions: QuizQuestion[];
  selectedAnswers: Record<string, number>;
  typedAnswers?: Record<string, string>;
  flaggedIds: string[];
  timeTakenSec: number;
}

interface AssessmentContextValue {
  loading: boolean;
  history: AssessmentResult[];
  weakTopics: { topic: string; incorrectCount: number }[];
  weeklyActivity: DailyActivityEntry[];
  weeklyGoal: WeeklyGoalConfig;
  currentWeekKey: string;
  currentWeekLabel: string;
  thisWeekResults: AssessmentResult[];
  hasCompletedWeeklyFullTest: boolean;
  analytics: CrossModuleAnalytics;
  startWeeklyTest: (mode: WeeklyTestMode, focusSkill?: QuestionSkillType | 'all') => QuizQuestion[];
  submitWeeklyTest: (params: SubmitWeeklyTestParams) => Promise<AssessmentResult>;
  updateWeeklyGoal: (goal: Partial<WeeklyGoalConfig>) => Promise<void>;
  refreshAssessmentData: () => Promise<void>;
}

const AssessmentContext = createContext<AssessmentContextValue | undefined>(undefined);

export const AssessmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, checkInToday, recordAssessmentCompletion } = useAuth();
  const { cms } = useAdmin();
  const { words, masteredWords, difficultWords } = useVocabulary();
  const { overallStats: tensesStats } = useTenses();
  const { progress: modalsProgress, quizAccuracy: modalsAccuracy } = useModals();
  const { progress: conversionProgress, roleplayAccuracy: conversionAccuracy } = useConversion();

  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<AssessmentResult[]>([]);
  const [weakTopics, setWeakTopics] = useState<{ topic: string; incorrectCount: number }[]>([]);
  const [weeklyActivity, setWeeklyActivity] = useState<DailyActivityEntry[]>([]);
  const [weeklyGoal, setWeeklyGoal] = useState<WeeklyGoalConfig>({
    weeklyTestsTarget: 2,
    weeklyXpTarget: 350,
    dailyMinutesTarget: 25,
  });
  const [stories, setStories] = useState<StoryItem[]>([]);

  const currentWeekKey = useMemo(() => getIsoWeekKey(), []);
  const currentWeekLabel = useMemo(() => formatIsoWeekLabel(currentWeekKey), [currentWeekKey]);

  const refreshAssessmentData = useCallback(async () => {
    try {
      const [hist, weak, activity, goal, allStories] = await Promise.all([
        assessmentService.getAssessmentHistory(),
        assessmentService.getWeakTopics(),
        assessmentService.getWeeklyActivity(),
        assessmentService.getWeeklyGoal(),
        readingService.getAllStories(),
      ]);
      setHistory(hist);
      setWeakTopics(weak);
      setWeeklyActivity(activity);
      setWeeklyGoal(goal);
      setStories(allStories);
    } catch (err) {
      console.error('Failed to load assessment analytics:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAssessmentData();
  }, [refreshAssessmentData]);

  const thisWeekResults = useMemo(
    () => history.filter((item) => item.weekKey === currentWeekKey),
    [history, currentWeekKey]
  );

  const hasCompletedWeeklyFullTest = useMemo(
    () => thisWeekResults.some((item) => item.mode === 'full_weekly' || item.assessmentType === 'weekly_assessment'),
    [thisWeekResults]
  );

  const startWeeklyTest = useCallback(
    (mode: WeeklyTestMode, focusSkill: QuestionSkillType | 'all' = 'all'): QuizQuestion[] => {
      return generateWeeklyTestQuestions({
        mode,
        focusSkill,
        weakTopics: weakTopics.map((w) => w.topic),
        weakTenseIds: tensesStats.weakTenseIds,
        difficultWords: difficultWords.map((w) => w.word),
        customTenseSentences: cms.customTenseSentences,
      });
    },
    [weakTopics, tensesStats.weakTenseIds, difficultWords, cms.customTenseSentences]
  );

  const submitWeeklyTest = useCallback(
    async ({
      mode,
      focusSkill,
      questions,
      selectedAnswers,
      typedAnswers = {},
      flaggedIds,
      timeTakenSec,
    }: SubmitWeeklyTestParams): Promise<AssessmentResult> => {
      const totalQuestions = Math.max(1, questions.length);
      const perQuestionAvgSec = Math.max(3, Math.round(timeTakenSec / totalQuestions));

      const answerRecords: UserAnswerRecord[] = questions.map((q) => {
        if (q.questionFormat === 'translation_input') {
          const userTyped = (typedAnswers[q.id] ?? '').trim();
          const expectedText = q.expectedAnswerText ?? '';
          const evalRes = evaluateSentenceTranslation(
            userTyped,
            expectedText,
            q.acceptableAnswers ?? []
          );
          return {
            questionId: q.id,
            skillType: q.skillType,
            questionFormat: 'translation_input',
            selectedOptionIndex: -1,
            userTypedAnswer: userTyped,
            expectedAnswerText: expectedText,
            isCorrect: evalRes.isCorrect,
            timeSpentSec: perQuestionAvgSec,
            topicRef: q.topicRef,
            topicLabel: q.topicLabel,
            prompt: q.prompt,
            hindiPrompt: q.hindiPrompt,
            explanation: q.explanation,
            hindiExplanation: q.hindiExplanation,
          };
        }

        const selectedOptionIndex = selectedAnswers[q.id] ?? -1;
        const isCorrect = selectedOptionIndex === q.correctOptionIndex;
        return {
          questionId: q.id,
          skillType: q.skillType,
          questionFormat: 'mcq',
          selectedOptionIndex,
          correctOptionIndex: q.correctOptionIndex,
          isCorrect,
          timeSpentSec: perQuestionAvgSec,
          topicRef: q.topicRef,
          topicLabel: q.topicLabel,
          prompt: q.prompt,
          hindiPrompt: q.hindiPrompt,
          options: q.options,
          explanation: q.explanation,
          hindiExplanation: q.hindiExplanation,
        };
      });

      const correctCount = answerRecords.filter((a) => a.isCorrect).length;
      const accuracyPercentage = Math.round((correctCount / totalQuestions) * 100);

      const modeSpec = WEEKLY_TEST_MODES.find((m) => m.id === mode) ?? WEEKLY_TEST_MODES[0];
      const completionBonus = accuracyPercentage >= 60 ? modeSpec.bonusXp : Math.round(modeSpec.bonusXp * 0.4);
      const xpEarned = correctCount * XP_CONFIG.QUIZ_QUESTION_CORRECT + completionBonus;

      const weakTopicMap = new Map<string, number>();
      answerRecords.forEach((ans) => {
        if (!ans.isCorrect) {
          const label = ans.topicLabel || ans.topicRef;
          weakTopicMap.set(label, (weakTopicMap.get(label) ?? 0) + 1);
        }
      });

      const weakTopicsIdentified = Array.from(weakTopicMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([topic]) => topic);

      const totalCompletedAssessments = (user?.stats.totalQuizzesTaken ?? 0) + 1;
      const estimatedCefrLevel = calculateCefrLevel(accuracyPercentage, totalCompletedAssessments);

      const skillPrefix = focusSkill !== 'all' ? ` (${focusSkill.toUpperCase()})` : '';
      const result: AssessmentResult = {
        id: `wt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        assessmentTitle: `${modeSpec.title}${skillPrefix}`,
        assessmentType: mode === 'full_weekly' ? 'weekly_assessment' : mode === 'weak_area_rescue' ? 'topic_diagnostic' : 'practice_quiz',
        mode,
        weekKey: currentWeekKey,
        completedAt: new Date().toISOString(),
        totalQuestions,
        correctCount,
        accuracyPercentage,
        timeTakenSec,
        xpEarned,
        estimatedCefrLevel,
        answers: answerRecords,
        weakTopicsIdentified,
        skillBreakdown: computeSkillBreakdown(answerRecords),
        flaggedCount: flaggedIds.length,
      };

      await assessmentService.saveAssessmentResult(result);

      const studyMinutes = Math.max(1, Math.round(timeTakenSec / 60));
      await assessmentService.recordDailyActivity({
        xpEarned,
        studyMinutes,
        testsCompleted: 1,
        questionsAnswered: totalQuestions,
      });

      await checkInToday();
      await recordAssessmentCompletion({
        xpEarned,
        accuracyPercentage,
        studyMinutes,
        estimatedCefrLevel,
      });

      await refreshAssessmentData();
      return result;
    },
    [currentWeekKey, user?.stats.totalQuizzesTaken, checkInToday, recordAssessmentCompletion, refreshAssessmentData]
  );

  const updateWeeklyGoal = useCallback(async (goal: Partial<WeeklyGoalConfig>) => {
    const updated = await assessmentService.saveWeeklyGoal(goal);
    setWeeklyGoal(updated);
  }, []);

  const analytics = useMemo(
    () =>
      computeCrossModuleAnalytics({
        user,
        words,
        masteredWords,
        difficultWords,
        stories,
        tensesStats,
        modalsProgress,
        modalsAccuracy,
        conversionProgress,
        conversionAccuracy,
        assessmentHistory: history,
        weeklyActivity,
        weakTopicsFromTests: weakTopics,
      }),
    [
      user,
      words,
      masteredWords,
      difficultWords,
      stories,
      tensesStats,
      modalsProgress,
      modalsAccuracy,
      conversionProgress,
      conversionAccuracy,
      history,
      weeklyActivity,
      weakTopics,
    ]
  );

  const value = useMemo<AssessmentContextValue>(
    () => ({
      loading,
      history,
      weakTopics,
      weeklyActivity,
      weeklyGoal,
      currentWeekKey,
      currentWeekLabel,
      thisWeekResults,
      hasCompletedWeeklyFullTest,
      analytics,
      startWeeklyTest,
      submitWeeklyTest,
      updateWeeklyGoal,
      refreshAssessmentData,
    }),
    [
      loading,
      history,
      weakTopics,
      weeklyActivity,
      weeklyGoal,
      currentWeekKey,
      currentWeekLabel,
      thisWeekResults,
      hasCompletedWeeklyFullTest,
      analytics,
      startWeeklyTest,
      submitWeeklyTest,
      updateWeeklyGoal,
      refreshAssessmentData,
    ]
  );

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
};

export const useAssessment = (): AssessmentContextValue => {
  const ctx = useContext(AssessmentContext);
  if (!ctx) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return ctx;
};

import { ALL_TENSES } from '../data/tensesData';
import { ALL_MODALS, DAILY_MODAL_MODULES } from '../data/modalsData';
import { CONVERSATION_SCENARIOS } from '../data/conversionData';
import {
  AssessmentResult,
  CEFRLevel,
  DailyActivityEntry,
  StoryItem,
  UserProfile,
  WordItem,
} from '../types';
import { OverallStats } from '../types/tenses.types';
import { ModalsProgressState } from '../types/modals.types';
import { ConversationProgressState } from '../types/conversion.types';
import { CEFR_LEVELS } from '../config/constants';

export interface ModuleProgressCardData {
  id: 'vocabulary' | 'reading' | 'tenses' | 'modals' | 'conversations';
  title: string;
  hindiTitle: string;
  path: string;
  completedCount: number;
  totalCount: number;
  completionPercent: number;
  metricLabel: string;
  secondaryLabel: string;
  accentGradient: string;
  borderClass: string;
  badgeClass: string;
}

export interface WeakTopicAction {
  id: string;
  label: string;
  reason: string;
  incorrectCount: number;
  targetPath: string;
  skillBadge: string;
}

export interface CrossModuleAnalytics {
  overallMasteryPercent: number;
  modules: ModuleProgressCardData[];
  weakActions: WeakTopicAction[];
  cefrCurrent: CEFRLevel;
  cefrNext: CEFRLevel | null;
  cefrProgressPercent: number;
  weeklyXpTotal: number;
  weeklyStudyMinutes: number;
  weeklyTestsCount: number;
  averageTestAccuracy: number;
  bestTestAccuracy: number;
  last7Days: (DailyActivityEntry & { dayLabel: string; isToday: boolean })[];
}

export interface AnalyticsInput {
  user: UserProfile | null;
  words: WordItem[];
  masteredWords: WordItem[];
  difficultWords: WordItem[];
  stories: StoryItem[];
  tensesStats: OverallStats;
  modalsProgress: ModalsProgressState;
  modalsAccuracy: number;
  conversionProgress: ConversationProgressState;
  conversionAccuracy: number;
  assessmentHistory: AssessmentResult[];
  weeklyActivity: DailyActivityEntry[];
  weakTopicsFromTests: { topic: string; incorrectCount: number }[];
}

function getNextCefr(level: CEFRLevel): CEFRLevel | null {
  const order: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const idx = order.indexOf(level);
  if (idx === -1 || idx === order.length - 1) return null;
  return order[idx + 1];
}

export function computeCrossModuleAnalytics(input: AnalyticsInput): CrossModuleAnalytics {
  // 1. Vocabulary
  const totalWords = Math.max(1, input.words.length);
  const masteredCount = input.masteredWords.length;
  const vocabPercent = Math.min(100, Math.round((masteredCount / totalWords) * 100));

  // 2. Reading
  const totalStories = Math.max(1, input.stories.length);
  const completedStories = input.stories.filter((s) => s.isCompleted).length;
  const readingPercent = Math.min(100, Math.round((completedStories / totalStories) * 100));

  // 3. Tenses
  const totalTenses = ALL_TENSES.length;
  const completedTenses = input.tensesStats.totalTensesCompleted;
  const tensesPercent = Math.min(100, Math.round((completedTenses / totalTenses) * 100));

  // 4. Modals
  const totalModals = ALL_MODALS.length;
  const learnedModals = input.modalsProgress.learnedModalIds.length;
  const modalsPercent = Math.min(100, Math.round((learnedModals / totalModals) * 100));

  // 5. Conversations
  const totalScenarios = CONVERSATION_SCENARIOS.length;
  const completedScenarios = input.conversionProgress.completedScenarioIds.length;
  const convPercent = Math.min(100, Math.round((completedScenarios / totalScenarios) * 100));

  const modules: ModuleProgressCardData[] = [
    {
      id: 'vocabulary',
      title: 'Vocabulary Hub',
      hindiTitle: 'शब्दावली अभ्यास',
      path: '/vocabulary',
      completedCount: masteredCount,
      totalCount: totalWords,
      completionPercent: vocabPercent,
      metricLabel: `${masteredCount} / ${totalWords} mastered`,
      secondaryLabel: `${input.difficultWords.length} marked difficult`,
      accentGradient: 'from-orange-500 to-red-500',
      borderClass: 'border-orange-500/30 hover:border-orange-400/55',
      badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-400/35',
    },
    {
      id: 'reading',
      title: 'Reading & Stories',
      hindiTitle: 'पठन और कहानियाँ',
      path: '/reading',
      completedCount: completedStories,
      totalCount: totalStories,
      completionPercent: readingPercent,
      metricLabel: `${completedStories} / ${totalStories} stories read`,
      secondaryLabel: `${input.stories.filter((s) => s.isBookmarked).length} bookmarked`,
      accentGradient: 'from-emerald-500 to-cyan-500',
      borderClass: 'border-emerald-500/30 hover:border-emerald-400/55',
      badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
    },
    {
      id: 'tenses',
      title: 'Tenses & Grammar',
      hindiTitle: 'काल और व्याकरण',
      path: '/tenses',
      completedCount: completedTenses,
      totalCount: totalTenses,
      completionPercent: tensesPercent,
      metricLabel: `${completedTenses} / ${totalTenses} tenses done`,
      secondaryLabel:
        input.tensesStats.totalSentencesAttempted > 0
          ? `${input.tensesStats.totalSentencesAttempted} sentences written (${input.tensesStats.sentenceAccuracy}%)`
          : input.tensesStats.totalExercisesAttempted > 0
          ? `${input.tensesStats.overallAccuracy}% exercise accuracy`
          : `${input.tensesStats.totalTensesStarted} in progress`,
      accentGradient: 'from-cyan-500 to-purple-500',
      borderClass: 'border-cyan-500/30 hover:border-cyan-400/55',
      badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/35',
    },
    {
      id: 'modals',
      title: 'Modals Studio',
      hindiTitle: 'मॉडल क्रियाएँ',
      path: '/modals',
      completedCount: learnedModals,
      totalCount: totalModals,
      completionPercent: modalsPercent,
      metricLabel: `${learnedModals} / ${totalModals} modals learned`,
      secondaryLabel: `${input.modalsProgress.completedDailyModuleIds.length}/${DAILY_MODAL_MODULES.length} daily sets · ${input.modalsAccuracy}% quiz`,
      accentGradient: 'from-purple-500 to-fuchsia-500',
      borderClass: 'border-purple-500/30 hover:border-purple-400/55',
      badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/35',
    },
    {
      id: 'conversations',
      title: 'Conversations',
      hindiTitle: 'रियल बातचीत अभ्यास',
      path: '/conversion',
      completedCount: completedScenarios,
      totalCount: totalScenarios,
      completionPercent: convPercent,
      metricLabel: `${completedScenarios} / ${totalScenarios} dialogues done`,
      secondaryLabel:
        input.conversionProgress.roleplayAttemptedCount > 0
          ? `${input.conversionAccuracy}% roleplay score`
          : `${input.conversionProgress.bookmarkedPhraseIds.length} saved phrases`,
      accentGradient: 'from-red-500 to-orange-500',
      borderClass: 'border-red-500/30 hover:border-red-400/55',
      badgeClass: 'bg-red-500/20 text-red-300 border-red-400/35',
    },
  ];

  // Overall mastery blends module completion + recent test accuracy
  const avgModuleCompletion = Math.round(
    modules.reduce((sum, m) => sum + m.completionPercent, 0) / modules.length
  );

  const testAccuracies = input.assessmentHistory.map((h) => h.accuracyPercentage);
  const averageTestAccuracy =
    testAccuracies.length > 0
      ? Math.round(testAccuracies.reduce((a, b) => a + b, 0) / testAccuracies.length)
      : input.user?.stats.averageAccuracy ?? 0;
  const bestTestAccuracy =
    testAccuracies.length > 0 ? Math.max(...testAccuracies) : 0;

  const overallMasteryPercent =
    testAccuracies.length > 0
      ? Math.round(avgModuleCompletion * 0.65 + averageTestAccuracy * 0.35)
      : avgModuleCompletion;

  // CEFR & XP progress within current level (500 XP per level)
  const cefrCurrent = input.user?.stats.cefrLevel ?? 'A1';
  const cefrNext = getNextCefr(cefrCurrent);
  const currentXp = input.user?.stats.currentXp ?? 0;
  const xpIntoLevel = currentXp % 500;
  const cefrProgressPercent = Math.min(100, Math.round((xpIntoLevel / 500) * 100));

  // Weak Actions compiled from tests + tenses + difficult words
  const weakActions: WeakTopicAction[] = [];

  input.weakTopicsFromTests.slice(0, 3).forEach((wt, idx) => {
    const matchedTense = ALL_TENSES.find(
      (t) =>
        t.id.toLowerCase() === wt.topic.toLowerCase() ||
        t.name.toLowerCase() === wt.topic.toLowerCase()
    );
    weakActions.push({
      id: `test-weak-${idx}`,
      label: matchedTense ? matchedTense.name : wt.topic,
      reason: `${wt.incorrectCount} mistake${wt.incorrectCount > 1 ? 's' : ''} in recent assessments`,
      incorrectCount: wt.incorrectCount,
      targetPath: matchedTense ? `/tenses/${matchedTense.id}` : '/weekly-test',
      skillBadge: matchedTense ? 'Tense' : 'Assessment',
    });
  });

  input.tensesStats.weakTenseIds.forEach((tenseId) => {
    const tense = ALL_TENSES.find((t) => t.id === tenseId);
    if (tense && !weakActions.some((w) => w.label === tense.name)) {
      weakActions.push({
        id: `tense-weak-${tense.id}`,
        label: tense.name,
        reason: 'Below 60% accuracy in tense exercises',
        incorrectCount: 2,
        targetPath: `/tenses/${tense.id}`,
        skillBadge: 'Grammar',
      });
    }
  });

  if (input.difficultWords.length > 0) {
    weakActions.push({
      id: 'vocab-difficult',
      label: `${input.difficultWords.length} Difficult Vocabulary Words`,
      reason: `Includes "${input.difficultWords[0].word}" — review flashcards`,
      incorrectCount: input.difficultWords.length,
      targetPath: '/vocabulary',
      skillBadge: 'Vocabulary',
    });
  }

  // Fallback constructive starter focus areas if user has zero mistakes yet
  if (weakActions.length === 0) {
    weakActions.push(
      {
        id: 'starter-tenses',
        label: 'Present & Past Tense Contrast',
        reason: 'Recommended checkpoint to lock in grammar fluency',
        incorrectCount: 0,
        targetPath: '/tenses',
        skillBadge: 'Grammar',
      },
      {
        id: 'starter-modals',
        label: 'Polite Requests (Could vs Would)',
        reason: 'Essential for workplace & everyday confidence',
        incorrectCount: 0,
        targetPath: '/modals',
        skillBadge: 'Modals',
      }
    );
  }

  // 7-day formatted chart points
  const todayIso = new Date().toISOString().split('T')[0];
  const last7Days = input.weeklyActivity.map((entry) => {
    const dt = new Date(`${entry.date}T00:00:00`);
    const dayLabel = dt.toLocaleDateString('en-US', { weekday: 'short' });
    return {
      ...entry,
      dayLabel,
      isToday: entry.date === todayIso,
    };
  });

  const weeklyXpTotal = last7Days.reduce((s, d) => s + d.xpEarned, 0);
  const weeklyStudyMinutes = last7Days.reduce((s, d) => s + d.studyMinutes, 0);
  const weeklyTestsCount = last7Days.reduce((s, d) => s + d.testsCompleted, 0);

  return {
    overallMasteryPercent,
    modules,
    weakActions: weakActions.slice(0, 4),
    cefrCurrent,
    cefrNext,
    cefrProgressPercent,
    weeklyXpTotal,
    weeklyStudyMinutes,
    weeklyTestsCount,
    averageTestAccuracy,
    bestTestAccuracy,
    last7Days,
  };
}

export function getCefrInfo(level: CEFRLevel) {
  return CEFR_LEVELS.find((c) => c.level === level) ?? CEFR_LEVELS[0];
}

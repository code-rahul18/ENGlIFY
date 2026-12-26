import { ALL_TENSES } from '../data/tensesData';
import { getAllHindiSentences } from '../data/tenseHindiSentences';
import { ALL_MODALS } from '../data/modalsData';
import { CONVERSATION_SCENARIOS } from '../data/conversionData';
import { INITIAL_MOCK_STORIES } from '../services/mock/data/mockStories';
import { INITIAL_MOCK_WORDS } from '../services/mock/data/mockWords';
import { RICH_VOCAB_WORDS } from '../services/mock/data/mockVocabWords';
import { INITIAL_MOCK_QUESTIONS } from '../services/mock/data/mockTests';
import {
  AssessmentResult,
  QuestionSkillType,
  QuizQuestion,
  SkillBreakdownItem,
  WeeklyTestMode,
} from '../types';
import { HindiPracticeSentence } from '../types/tenses.types';
import { shuffleArray } from './tenseExerciseUtils';

export const SKILL_META: Record<
  QuestionSkillType,
  { label: string; shortLabel: string; color: string; badgeClass: string; barClass: string; path: string }
> = {
  vocabulary: {
    label: 'Vocabulary',
    shortLabel: 'Vocab',
    color: 'orange',
    badgeClass: 'bg-orange-500/20 text-orange-200 border-orange-400/35',
    barClass: 'bg-gradient-to-r from-orange-500 to-red-500',
    path: '/vocabulary',
  },
  grammar: {
    label: 'Tenses & Grammar',
    shortLabel: 'Tenses',
    color: 'cyan',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    barClass: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    path: '/tenses',
  },
  modals: {
    label: 'Modals Studio',
    shortLabel: 'Modals',
    color: 'purple',
    badgeClass: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    barClass: 'bg-gradient-to-r from-purple-500 to-fuchsia-500',
    path: '/modals',
  },
  reading: {
    label: 'Reading Comprehension',
    shortLabel: 'Reading',
    color: 'emerald',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    barClass: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    path: '/reading',
  },
  conversations: {
    label: 'Real Conversations',
    shortLabel: 'Speak',
    color: 'rose',
    badgeClass: 'bg-red-500/20 text-red-200 border-red-400/35',
    barClass: 'bg-gradient-to-r from-red-500 to-orange-500',
    path: '/conversion',
  },
  listening: {
    label: 'Listening & Usage',
    shortLabel: 'Listen',
    color: 'cyan',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    barClass: 'bg-gradient-to-r from-cyan-500 to-emerald-500',
    path: '/reading',
  },
};

export interface WeeklyTestModeSpec {
  id: WeeklyTestMode;
  title: string;
  hindiTitle: string;
  description: string;
  questionCount: number;
  timeLimitSec: number | null;
  bonusXp: number;
  accent: string;
}

export const WEEKLY_TEST_MODES: WeeklyTestModeSpec[] = [
  {
    id: 'full_weekly',
    title: 'Full Weekly Assessment',
    hindiTitle: 'संपूर्ण साप्ताहिक परीक्षा',
    description: '15 balanced questions across Vocabulary, Tenses, Modals, Reading & Conversations.',
    questionCount: 15,
    timeLimitSec: 600,
    bonusXp: 50,
    accent: 'from-purple-600/90 via-red-600/80 to-orange-500/90',
  },
  {
    id: 'quick_sprint',
    title: 'Quick 5-Min Sprint',
    hindiTitle: 'त्वरित 5-मिनट टेस्ट',
    description: '8 crisp mixed questions to verify your daily retention and keep your streak alive.',
    questionCount: 8,
    timeLimitSec: 300,
    bonusXp: 25,
    accent: 'from-cyan-600/90 to-emerald-600/90',
  },
  {
    id: 'weak_area_rescue',
    title: 'Weak-Area Rescue Test',
    hindiTitle: 'कमज़ोर विषय सुधार टेस्ट',
    description: '10 adaptive questions prioritizing your missed topics, difficult words, and weak tenses.',
    questionCount: 10,
    timeLimitSec: null,
    bonusXp: 35,
    accent: 'from-orange-600/90 to-red-600/90',
  },
];

/**
 * Computes ISO Week Key like "2026-W49" for grouping weekly assessments.
 */
export function getIsoWeekKey(date: Date = new Date()): string {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${target.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function formatIsoWeekLabel(weekKey: string): string {
  const [year, week] = weekKey.split('-W');
  return `Week ${Number(week)} · ${year}`;
}

/**
 * Build unified question bank across all 5 Englify learning modules (including Hindi->English tense sentence writing).
 */
export function buildUnifiedQuestionBank(
  customTenseSentences: HindiPracticeSentence[] = []
): QuizQuestion[] {
  const bank: QuizQuestion[] = [];

  // 1. Seeded static mock questions
  INITIAL_MOCK_QUESTIONS.forEach((q) => {
    bank.push({
      ...q,
      topicLabel: q.topicLabel ?? q.topicRef.replace(/_/g, ' '),
      sourcePath: q.skillType === 'vocabulary' ? '/vocabulary' : q.skillType === 'reading' ? '/reading' : '/tenses',
    });
  });

  // 2. Vocabulary questions synthesized from RICH_VOCAB_WORDS & INITIAL_MOCK_WORDS
  const combinedWords = [...RICH_VOCAB_WORDS, ...INITIAL_MOCK_WORDS];
  const allMeanings = combinedWords.map((w) => w.englishDefinition);

  combinedWords.forEach((wordItem) => {
    // Definition MCQ
    const distractors = shuffleArray(
      allMeanings.filter((def) => def !== wordItem.englishDefinition)
    ).slice(0, 3);

    if (distractors.length === 3) {
      const options = shuffleArray([wordItem.englishDefinition, ...distractors]);
      bank.push({
        id: `vocab-def-${wordItem.id}`,
        skillType: 'vocabulary',
        topicRef: wordItem.word.toLowerCase(),
        topicLabel: `Word: ${wordItem.word}`,
        prompt: `What is the best meaning of "${wordItem.word}" (${wordItem.partOfSpeech})?`,
        hindiPrompt: `"${wordItem.word}" (${wordItem.hindiMeaning}) का सही अंग्रेज़ी अर्थ चुनें:`,
        options,
        correctOptionIndex: options.indexOf(wordItem.englishDefinition),
        explanation: `"${wordItem.word}" means: ${wordItem.englishDefinition} (${wordItem.hindiMeaning}).`,
        hindiExplanation: `"${wordItem.word}" का अर्थ "${wordItem.hindiMeaning}" होता है।`,
        sourcePath: '/vocabulary',
      });
    }

    // Synonym MCQ when available
    if (wordItem.synonyms.length > 0 && wordItem.antonyms.length >= 2) {
      const correctSyn = wordItem.synonyms[0];
      const wrongOpts = shuffleArray(wordItem.antonyms).slice(0, 2);
      const extraDistractor = combinedWords.find(
        (other) => other.id !== wordItem.id && !wordItem.synonyms.includes(other.word.toLowerCase())
      )?.word.toLowerCase();

      if (extraDistractor) {
        const options = shuffleArray([correctSyn, ...wrongOpts, extraDistractor]);
        bank.push({
          id: `vocab-syn-${wordItem.id}`,
          skillType: 'vocabulary',
          topicRef: wordItem.word.toLowerCase(),
          topicLabel: `Synonym: ${wordItem.word}`,
          prompt: `Choose the closest synonym for "${wordItem.word}":`,
          hindiPrompt: `"${wordItem.word}" का सबसे करीबी समानार्थी शब्द (synonym) चुनें:`,
          options,
          correctOptionIndex: options.indexOf(correctSyn),
          explanation: `"${correctSyn}" is a synonym of "${wordItem.word}". Example: ${wordItem.examples[0]?.english ?? ''}`,
          hindiExplanation: `"${wordItem.word}" और "${correctSyn}" समानार्थी शब्द हैं (${wordItem.hindiMeaning})।`,
          sourcePath: '/vocabulary',
        });
      }
    }
  });

  // 3. Tenses & Grammar MCQs from ALL_TENSES
  ALL_TENSES.forEach((tense) => {
    tense.exercises.forEach((ex) => {
      if (ex.type === 'sentence_builder' || !ex.options || ex.options.length < 2) return;
      const correctIdx = ex.options.findIndex(
        (opt) => opt.trim().toLowerCase() === ex.correctAnswer.trim().toLowerCase()
      );
      if (correctIdx === -1) return;

      bank.push({
        id: `tense-${tense.id}-${ex.id}`,
        skillType: 'grammar',
        questionFormat: 'mcq',
        topicRef: tense.id,
        topicLabel: tense.name,
        prompt: ex.question,
        hindiPrompt: ex.hindiQuestion,
        options: ex.options,
        correctOptionIndex: correctIdx,
        explanation: ex.explanation,
        hindiExplanation: ex.hindiExplanation,
        sourcePath: `/tenses/${tense.id}`,
      });
    });
  });

  // 3b. Hindi -> English Sentence Writing questions across all 12 tenses (+ Admin custom sentences)
  const tenseNameById = new Map(ALL_TENSES.map((t) => [t.id, t.name]));
  const allHindiSentences = getAllHindiSentences(customTenseSentences);
  allHindiSentences.forEach((sent) => {
    const tenseName = tenseNameById.get(sent.tenseId) ?? sent.tenseId;
    bank.push({
      id: `tense-write-${sent.id}`,
      skillType: 'grammar',
      questionFormat: 'translation_input',
      topicRef: sent.tenseId,
      topicLabel: `${tenseName} · Sentence Writing`,
      prompt: `Translate this Hindi sentence into English (${tenseName}):`,
      hindiPrompt: sent.hindi,
      options: [],
      correctOptionIndex: 0,
      expectedAnswerText: sent.english,
      acceptableAnswers: sent.acceptableAnswers,
      hint: sent.hint,
      explanation:
        sent.explanation || `Correct sentence in ${tenseName}: "${sent.english}"`,
      hindiExplanation:
        sent.hindiExplanation || `सही अंग्रेज़ी वाक्य: "${sent.english}"`,
      sourcePath: `/tenses/${sent.tenseId}?section=sentences`,
    });
  });

  // 4. Modals MCQs from ALL_MODALS
  ALL_MODALS.forEach((modal) => {
    modal.quiz.forEach((q) => {
      const correctIdx = q.options.findIndex(
        (opt) => opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
      );
      if (correctIdx === -1) return;

      bank.push({
        id: `modal-${modal.id}-${q.id}`,
        skillType: 'modals',
        topicRef: `modal_${modal.id}`,
        topicLabel: `Modal: ${modal.word}`,
        prompt: q.prompt,
        hindiPrompt: q.hindiHint,
        options: q.options,
        correctOptionIndex: correctIdx,
        explanation: q.explanation,
        hindiExplanation: q.hindiHint || `${modal.word} (${modal.hindiMeaning}) — ${q.explanation}`,
        sourcePath: '/modals',
      });
    });
  });

  // 5. Reading Comprehension MCQs from INITIAL_MOCK_STORIES
  INITIAL_MOCK_STORIES.forEach((story) => {
    const passageExcerpt = story.paragraphs.map((p) => p.englishText).join(' ');
    story.comprehensionQuestions.forEach((cq) => {
      bank.push({
        id: `reading-${story.id}-${cq.id}`,
        skillType: 'reading',
        topicRef: story.id,
        topicLabel: `Story: ${story.title}`,
        contextPassage: passageExcerpt,
        prompt: cq.question,
        hindiPrompt: `${story.hindiTitle} — सही उत्तर चुनें:`,
        options: cq.options,
        correctOptionIndex: cq.correctOptionIndex,
        explanation: cq.explanation,
        hindiExplanation: cq.explanation,
        sourcePath: `/reading/${story.id}`,
      });
    });
  });

  // 6. Real-Life Conversation MCQs from CONVERSATION_SCENARIOS
  CONVERSATION_SCENARIOS.forEach((scenario) => {
    const rp = scenario.roleplayCheck;
    if (!rp) return;
    const correctIdx = rp.options.findIndex((o) => o.isBest);
    if (correctIdx === -1) return;

    const bestOption = rp.options[correctIdx];
    bank.push({
      id: `conv-${scenario.id}-${rp.id}`,
      skillType: 'conversations',
      topicRef: scenario.id,
      topicLabel: scenario.title,
      contextPassage: `${rp.promptSpeaker}: "${rp.promptLine}"`,
      prompt: 'Choose the most natural & appropriate reply in this situation:',
      hindiPrompt: rp.promptHindi,
      options: rp.options.map((o) => o.text),
      correctOptionIndex: correctIdx,
      explanation: bestOption.feedback,
      hindiExplanation: `${bestOption.tone}: ${bestOption.feedback}`,
      sourcePath: '/conversion',
    });
  });

  return bank;
}

export interface GenerateWeeklyTestOptions {
  mode: WeeklyTestMode;
  focusSkill?: QuestionSkillType | 'all';
  weakTopics?: string[];
  weakTenseIds?: string[];
  difficultWords?: string[];
  customTenseSentences?: HindiPracticeSentence[];
}

/**
 * Generates an adaptive question set based on selected mode, skill filter, and learner weak areas.
 */
export function generateWeeklyTestQuestions(options: GenerateWeeklyTestOptions): QuizQuestion[] {
  const bank = buildUnifiedQuestionBank(options.customTenseSentences ?? []);
  const modeSpec = WEEKLY_TEST_MODES.find((m) => m.id === options.mode) ?? WEEKLY_TEST_MODES[0];
  const targetCount = modeSpec.questionCount;

  // Filtered by single skill if user picked a specific skill sprint
  if (options.focusSkill && options.focusSkill !== 'all') {
    if (options.focusSkill === 'grammar') {
      const grammarMcqs = shuffleArray(
        bank.filter((q) => q.skillType === 'grammar' && q.questionFormat !== 'translation_input')
      );
      const grammarWrites = shuffleArray(
        bank.filter((q) => q.skillType === 'grammar' && q.questionFormat === 'translation_input')
      );
      const writeQuota = Math.max(2, Math.floor(targetCount * 0.45));
      const mcqQuota = Math.max(1, targetCount - writeQuota);
      return shuffleArray([
        ...grammarWrites.slice(0, writeQuota),
        ...grammarMcqs.slice(0, mcqQuota),
      ]).slice(0, targetCount);
    }
    const matching = shuffleArray(bank.filter((q) => q.skillType === options.focusSkill));
    return matching.slice(0, Math.min(targetCount, matching.length));
  }

  // Weak-Area Rescue prioritizes missed topics, weak tenses, and difficult vocab
  if (options.mode === 'weak_area_rescue') {
    const weakSet = new Set([
      ...(options.weakTopics ?? []).map((t) => t.toLowerCase()),
      ...(options.weakTenseIds ?? []).map((t) => t.toLowerCase()),
      ...(options.difficultWords ?? []).map((w) => w.toLowerCase()),
    ]);

    const prioritized = shuffleArray(
      bank.filter(
        (q) =>
          weakSet.has(q.topicRef.toLowerCase()) ||
          (q.topicLabel && weakSet.has(q.topicLabel.toLowerCase()))
      )
    );

    const writingRescue = shuffleArray(
      bank.filter(
        (q) =>
          q.questionFormat === 'translation_input' &&
          !prioritized.some((p) => p.id === q.id)
      )
    ).slice(0, 2);

    const fallbackPool = shuffleArray(
      bank.filter(
        (q) =>
          !prioritized.some((p) => p.id === q.id) &&
          !writingRescue.some((w) => w.id === q.id)
      )
    );

    return [...prioritized, ...writingRescue, ...fallbackPool].slice(0, targetCount);
  }

  // Balanced multi-skill distribution (ensuring grammar mixes MCQ + Hindi->English writing)
  const quotas: Record<QuestionSkillType, number> =
    options.mode === 'full_weekly'
      ? { vocabulary: 3, grammar: 4, modals: 3, reading: 3, conversations: 2, listening: 0 }
      : { vocabulary: 2, grammar: 2, modals: 2, reading: 1, conversations: 1, listening: 0 };

  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  (Object.keys(quotas) as QuestionSkillType[]).forEach((skill) => {
    const quota = quotas[skill];
    if (quota <= 0) return;

    if (skill === 'grammar') {
      const writeQuota = options.mode === 'full_weekly' ? 2 : 1;
      const mcqQuota = Math.max(0, quota - writeQuota);
      const writes = shuffleArray(
        bank.filter(
          (q) => q.skillType === 'grammar' && q.questionFormat === 'translation_input' && !usedIds.has(q.id)
        )
      ).slice(0, writeQuota);
      const mcqs = shuffleArray(
        bank.filter(
          (q) => q.skillType === 'grammar' && q.questionFormat !== 'translation_input' && !usedIds.has(q.id)
        )
      ).slice(0, mcqQuota);
      [...writes, ...mcqs].forEach((q) => {
        selected.push(q);
        usedIds.add(q.id);
      });
      return;
    }

    const pool = shuffleArray(bank.filter((q) => q.skillType === skill && !usedIds.has(q.id)));
    const picked = pool.slice(0, quota);
    picked.forEach((q) => {
      selected.push(q);
      usedIds.add(q.id);
    });
  });

  // Top up if any category had fewer questions than its quota
  if (selected.length < targetCount) {
    const remaining = shuffleArray(bank.filter((q) => !usedIds.has(q.id)));
    selected.push(...remaining.slice(0, targetCount - selected.length));
  }

  return shuffleArray(selected);
}

/**
 * Computes per-skill accuracy breakdown from an array of answers.
 */
export function computeSkillBreakdown(
  answers: AssessmentResult['answers']
): SkillBreakdownItem[] {
  const groups = new Map<QuestionSkillType, { correct: number; total: number }>();

  answers.forEach((ans) => {
    const skill = ans.skillType ?? 'grammar';
    const curr = groups.get(skill) ?? { correct: 0, total: 0 };
    groups.set(skill, {
      correct: curr.correct + (ans.isCorrect ? 1 : 0),
      total: curr.total + 1,
    });
  });

  return Array.from(groups.entries()).map(([skill, stats]) => ({
    skill,
    label: SKILL_META[skill]?.label ?? skill,
    correct: stats.correct,
    total: stats.total,
    accuracy: stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100),
  }));
}

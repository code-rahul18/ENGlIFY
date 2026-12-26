import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Timer,
  Play,
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Zap,
  ShieldCheck,
  Flame,
  PenLine,
  Volume2,
  TrendingUp,
} from 'lucide-react';
import { ALL_TENSES, Exercise, TenseData } from '../../data/tensesData';
import { getHindiSentencesForTense } from '../../data/tenseHindiSentences';
import { useTenses } from '../../context/TensesContext';
import { useAdmin } from '../../context/AdminContext';
import { useSpeech } from '../../hooks/useSpeech';
import {
  HindiPracticeSentence,
  TestMode,
  TestResult,
} from '../../types/tenses.types';
import { sounds } from '../../utils/soundEffects';
import {
  EXERCISE_TYPE_LABELS,
  getSafeExercisePrompt,
  isExerciseAnswerCorrect,
  mapExerciseType,
  shuffleArray,
} from '../../utils/tenseExerciseUtils';
import { evaluateSentenceTranslation } from '../../utils/tenseSentenceUtils';

interface TestSectionProps {
  tense: TenseData;
  showHindi: boolean;
  onContinueNext: () => void;
}

type TestQuestionItem =
  | {
      kind: 'mcq';
      id: string;
      exercise: Exercise;
      sourceTenseId: string;
      sourceTenseName: string;
    }
  | {
      kind: 'translate_write';
      id: string;
      sentence: HindiPracticeSentence;
      sourceTenseId: string;
      sourceTenseName: string;
    };

const MODE_META: Record<
  TestMode,
  { label: string; desc: string; count: number; timeLimitSec: number | null; icon: React.ReactNode }
> = {
  quick: {
    label: 'Quick Check',
    desc: '3 MCQ + 2 Hindi→English sentence writing · Untimed',
    count: 5,
    timeLimitSec: null,
    icon: <Zap className="w-4 h-4 text-sky-400" />,
  },
  standard: {
    label: 'Standard Test',
    desc: '5 MCQ + 3 Hindi→English sentence writing · 4 min timer',
    count: 8,
    timeLimitSec: 240,
    icon: <ShieldCheck className="w-4 h-4 text-indigo-400" />,
  },
  writing: {
    label: 'Sentence Writing Test',
    desc: '8 Hindi→English sentence translations from this tense · 5 min',
    count: 8,
    timeLimitSec: 300,
    icon: <PenLine className="w-4 h-4 text-emerald-400" />,
  },
  challenge: {
    label: 'Mixed Challenge',
    desc: '7 MCQ + 5 Hindi→English writing across related tenses · 6 min',
    count: 12,
    timeLimitSec: 360,
    icon: <Flame className="w-4 h-4 text-amber-400" />,
  },
};

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const TestSection: React.FC<TestSectionProps> = ({
  tense,
  showHindi,
  onContinueNext,
}) => {
  const {
    getTenseProgress,
    getTenseSentenceProgress,
    recordTestResult,
    recordSentenceAttempt,
    recordMistake,
  } = useTenses();
  const { cms } = useAdmin();
  const { speak } = useSpeech();

  const tenseProg = getTenseProgress(tense.id);
  const sentenceProg = getTenseSentenceProgress(tense.id);

  const ownHindiSentences = useMemo(
    () => getHindiSentencesForTense(tense, cms.customTenseSentences),
    [tense, cms.customTenseSentences],
  );

  const [mode, setMode] = useState<TestMode>('standard');
  const [phase, setPhase] = useState<'lobby' | 'active' | 'results'>('lobby');
  const [questions, setQuestions] = useState<TestQuestionItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [lastResult, setLastResult] = useState<TestResult | null>(null);

  const submittedRef = useRef(false);

  const buildQuestions = (selectedMode: TestMode): TestQuestionItem[] => {
    const ownMcq: TestQuestionItem[] = tense.exercises
      .filter((e) => e.type !== 'sentence_builder' && e.options && e.options.length > 0)
      .map((exercise) => ({
        kind: 'mcq',
        id: `mcq-${exercise.id}`,
        exercise,
        sourceTenseId: tense.id,
        sourceTenseName: tense.name,
      }));

    const ownWriting: TestQuestionItem[] = shuffleArray(ownHindiSentences).map((sentence) => ({
      kind: 'translate_write',
      id: `write-${sentence.id}`,
      sentence,
      sourceTenseId: tense.id,
      sourceTenseName: tense.name,
    }));

    if (selectedMode === 'quick') {
      return shuffleArray([
        ...shuffleArray(ownMcq).slice(0, 3),
        ...ownWriting.slice(0, 2),
      ]);
    }

    if (selectedMode === 'standard') {
      return shuffleArray([
        ...shuffleArray(ownMcq).slice(0, 5),
        ...ownWriting.slice(0, 3),
      ]);
    }

    if (selectedMode === 'writing') {
      return ownWriting.slice(0, Math.min(8, ownWriting.length));
    }

    // Challenge mode: combine current tense + same-category tenses (MCQ + writing)
    const peerTenses = ALL_TENSES.filter(
      (t) => t.id !== tense.id && t.category === tense.category,
    );
    const peerMcq: TestQuestionItem[] = peerTenses.flatMap((t) =>
      t.exercises
        .filter((e) => e.type !== 'sentence_builder' && e.options && e.options.length > 0)
        .map((exercise) => ({
          kind: 'mcq' as const,
          id: `mcq-${t.id}-${exercise.id}`,
          exercise,
          sourceTenseId: t.id,
          sourceTenseName: t.name,
        })),
    );
    const peerWriting: TestQuestionItem[] = peerTenses.flatMap((t) =>
      getHindiSentencesForTense(t, cms.customTenseSentences)
        .slice(0, 4)
        .map((sentence) => ({
          kind: 'translate_write' as const,
          id: `write-${t.id}-${sentence.id}`,
          sentence,
          sourceTenseId: t.id,
          sourceTenseName: t.name,
        })),
    );

    const mcqSet = [...shuffleArray(ownMcq), ...shuffleArray(peerMcq)].slice(0, 7);
    const writeSet = [...ownWriting, ...shuffleArray(peerWriting)].slice(0, 5);
    return shuffleArray([...mcqSet, ...writeSet]);
  };

  const startTest = (selectedMode: TestMode) => {
    const qList = buildQuestions(selectedMode);
    setMode(selectedMode);
    setQuestions(qList);
    setAnswers({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setLastResult(null);
    submittedRef.current = false;
    setPhase('active');
  };

  const evaluateItem = (item: TestQuestionItem, userAns: string): boolean => {
    if (item.kind === 'mcq') {
      return isExerciseAnswerCorrect(userAns, item.exercise.correctAnswer);
    }
    return evaluateSentenceTranslation(
      userAns,
      item.sentence.english,
      item.sentence.acceptableAnswers,
    ).isCorrect;
  };

  const finishTest = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    let score = 0;
    let writingScore = 0;
    let writingTotal = 0;

    questions.forEach((item) => {
      const userAns = answers[item.id] ?? '';
      const ok = evaluateItem(item, userAns);
      if (ok) score += 1;

      if (item.kind === 'translate_write') {
        writingTotal += 1;
        if (ok) writingScore += 1;

        recordSentenceAttempt({
          tenseId: item.sourceTenseId,
          tenseName: item.sourceTenseName,
          hindiName: tense.hindiName,
          sentenceId: item.sentence.id,
          nextIndex: sentenceProg.lastIndex,
          totalCount: ownHindiSentences.length,
          correct: ok,
        });

        if (!ok) {
          recordMistake({
            tenseId: item.sourceTenseId,
            tenseName: item.sourceTenseName,
            question: `Translate to English: "${item.sentence.hindi}"`,
            userAnswer: userAns.trim() || '(No answer)',
            correctAnswer: item.sentence.english,
            explanation:
              item.sentence.explanation ||
              `Correct translation in ${item.sourceTenseName}: "${item.sentence.english}"`,
            exerciseType: 'hindi_to_english',
          });
        }
      } else if (!ok) {
        recordMistake({
          tenseId: item.sourceTenseId,
          tenseName: item.sourceTenseName,
          question: getSafeExercisePrompt(item.exercise),
          userAnswer: userAns || '(No answer)',
          correctAnswer: item.exercise.correctAnswer,
          explanation: item.exercise.explanation,
          exerciseType: mapExerciseType(item.exercise.type),
        });
      }
    });

    const total = questions.length;
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

    const result: TestResult = {
      id: `test_${Date.now()}`,
      date: new Date().toISOString(),
      score,
      total,
      type: mode,
      accuracy,
      timeTaken: elapsedSec,
      writingScore: writingTotal > 0 ? writingScore : undefined,
      writingTotal: writingTotal > 0 ? writingTotal : undefined,
    };

    if (accuracy >= 60) {
      sounds.playCorrect();
    } else {
      sounds.playIncorrect();
    }

    recordTestResult(tense.id, result);
    setLastResult(result);
    setPhase('results');
  };

  // Timer tick when active
  useEffect(() => {
    if (phase !== 'active') return;
    const limit = MODE_META[mode].timeLimitSec;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        if (limit !== null && next >= limit) {
          window.clearInterval(timer);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, mode]);

  // Auto-submit when time limit hits
  useEffect(() => {
    const limit = MODE_META[mode].timeLimitSec;
    if (phase === 'active' && limit !== null && elapsedSec >= limit) {
      finishTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsedSec, phase, mode]);

  const timeRemaining = useMemo(() => {
    const limit = MODE_META[mode].timeLimitSec;
    if (limit === null) return null;
    return Math.max(0, limit - elapsedSec);
  }, [mode, elapsedSec]);

  const MODE_CARDS: Record<TestMode, string> = {
    quick: 'from-sky-500/20 via-sky-950/35 to-white/[0.03] border-sky-400/30 hover:border-sky-400/60 hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.4)]',
    standard: 'from-indigo-500/20 via-indigo-950/35 to-white/[0.03] border-indigo-400/30 hover:border-indigo-400/60 hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.45)]',
    writing: 'from-emerald-500/20 via-emerald-950/35 to-white/[0.03] border-emerald-400/30 hover:border-emerald-400/60 hover:shadow-[0_12px_32px_-8px_rgba(16,185,129,0.4)]',
    challenge: 'from-amber-500/20 via-orange-950/30 to-white/[0.03] border-amber-400/30 hover:border-amber-400/60 hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.4)]',
  };

  if (phase === 'lobby') {
    const sentenceAcc =
      sentenceProg.attemptedIds.length > 0
        ? Math.round((sentenceProg.correctIds.length / sentenceProg.attemptedIds.length) * 100)
        : 0;
    const avgTestAcc =
      tenseProg.testScores.length > 0
        ? Math.round(
            tenseProg.testScores.reduce((s, t) => s + t.accuracy, 0) /
              tenseProg.testScores.length,
          )
        : 0;

    return (
      <div className="space-y-6">
        {/* Learning Progress Snapshot */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-300">
              <TrendingUp className="w-3.5 h-3.5" />
              Your Learning Tracker · {tense.name}
            </div>
            <p className="text-xs text-white/65 font-hindi">
              हर टेस्ट में अब Hindi → English वाक्य लिखने के प्रश्न भी शामिल हैं ताकि पता चले कि आप कितना सीख रहे हैं।
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center text-xs">
            <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10">
              <div className="text-[10px] text-white/50 font-bold uppercase">Sentences</div>
              <div className="font-extrabold text-white">
                {sentenceProg.attemptedIds.length}/{ownHindiSentences.length}
              </div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10">
              <div className="text-[10px] text-white/50 font-bold uppercase">Writing Acc</div>
              <div className="font-extrabold text-emerald-400">{sentenceAcc}%</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10">
              <div className="text-[10px] text-white/50 font-bold uppercase">Avg Test</div>
              <div className="font-extrabold text-amber-300">{avgTestAcc}%</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['quick', 'standard', 'writing', 'challenge'] as TestMode[]).map((m) => {
            const meta = MODE_META[m];
            return (
              <div
                key={m}
                className={`animate-fade-up rounded-3xl bg-gradient-to-br backdrop-blur-xl border p-5 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all duration-300 ring-1 ring-inset ring-white/10 ${MODE_CARDS[m]}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center">
                      {meta.icon}
                    </div>
                    <h3 className="text-base font-bold text-white">{meta.label}</h3>
                  </div>
                  <p className="text-xs text-white/55 leading-relaxed">{meta.desc}</p>
                </div>

                <button
                  onClick={() => startTest(m)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Start {meta.label}
                </button>
              </div>
            );
          })}
        </div>

        {/* Past Test History */}
        {tenseProg.testScores.length > 0 && (
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              Past Test Attempts ({tenseProg.testScores.length})
            </h4>
            <div className="divide-y divide-white/8">
              {[...tenseProg.testScores]
                .reverse()
                .slice(0, 6)
                .map((res) => (
                  <div
                    key={res.id}
                    className="py-2.5 flex items-center justify-between text-xs gap-3 flex-wrap"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="capitalize font-semibold text-white/85">
                        {MODE_META[res.type]?.label ?? res.type}
                      </span>
                      <span className="text-white/40">
                        {new Date(res.date).toLocaleDateString()}
                      </span>
                      {res.writingTotal !== undefined && res.writingTotal > 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                          Writing: {res.writingScore ?? 0}/{res.writingTotal}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {res.timeTaken !== undefined && (
                        <span className="text-white/45">{formatSeconds(res.timeTaken)}</span>
                      )}
                      <span
                        className={`font-bold ${
                          res.accuracy >= 70 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {res.score}/{res.total} ({res.accuracy}%)
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'results' && lastResult) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7 text-amber-400" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-white/45 font-bold">
              {MODE_META[lastResult.type].label} Result
            </p>
            <h3 className="text-3xl font-extrabold text-white mt-1">
              {lastResult.accuracy}%
            </h3>
            <p className="text-sm text-white/60 mt-1">
              {lastResult.score} / {lastResult.total} correct
              {lastResult.timeTaken !== undefined
                ? ` · Completed in ${formatSeconds(lastResult.timeTaken)}`
                : ''}
            </p>
            {lastResult.writingTotal !== undefined && lastResult.writingTotal > 0 && (
              <p className="text-xs font-bold text-emerald-300 mt-1.5">
                Hindi → English Sentence Writing: {lastResult.writingScore ?? 0} / {lastResult.writingTotal} correct
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setPhase('lobby')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 text-sm font-semibold text-white transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Try Another Test
            </button>
            <button
              onClick={onContinueNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-sm font-semibold text-white transition-all"
            >
              Review Mistakes
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question-by-question breakdown */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white">Answer Breakdown</h4>
          {questions.map((item, idx) => {
            const userAns = answers[item.id] ?? '';
            const ok = evaluateItem(item, userAns);

            if (item.kind === 'translate_write') {
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-4 space-y-2 ${
                    ok
                      ? 'bg-emerald-500/5 border-emerald-500/25'
                      : 'bg-rose-500/5 border-rose-500/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                        Hindi → English Writing · {item.sourceTenseName}
                      </span>
                      <p className="text-sm font-bold text-white font-hindi">
                        {idx + 1}. {item.sentence.hindi}
                      </p>
                    </div>
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                  </div>
                  <div className="text-xs space-y-1.5">
                    <p className="text-white/60">
                      Your written sentence:{' '}
                      <span className={ok ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                        {userAns.trim() || 'Skipped'}
                      </span>
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-emerald-300">
                        Correct sentence:{' '}
                        <span className="font-semibold">{item.sentence.english}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => speak(item.sentence.english, 0.95)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/8 text-[11px] font-bold text-cyan-300"
                      >
                        <Volume2 className="w-3 h-3" />
                        Listen
                      </button>
                    </div>
                    {item.sentence.explanation && (
                      <p className="text-white/50">{item.sentence.explanation}</p>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 space-y-2 ${
                  ok
                    ? 'bg-emerald-500/5 border-emerald-500/25'
                    : 'bg-rose-500/5 border-rose-500/25'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-white">
                    {idx + 1}. {item.exercise.question}
                  </p>
                  {ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                </div>
                <div className="text-xs space-y-1">
                  <p className="text-white/60">
                    Your answer:{' '}
                    <span className={ok ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                      {userAns || 'Skipped'}
                    </span>
                  </p>
                  {!ok && (
                    <p className="text-emerald-300">
                      Correct answer:{' '}
                      <span className="font-semibold">{item.exercise.correctAnswer}</span>
                    </p>
                  )}
                  <p className="text-white/50">{item.exercise.explanation}</p>
                  {showHindi && (
                    <p className="text-amber-200/80 font-hindi">{item.exercise.hindiExplanation}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active test phase
  const currentItem = questions[currentIdx];
  if (!currentItem) return null;

  const currentAnswer = answers[currentItem.id] ?? '';
  const answeredCount = questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            {currentIdx + 1} / {questions.length}
          </span>
          <span className="text-xs text-white/45">
            {currentItem.sourceTenseName} ·{' '}
            {currentItem.kind === 'translate_write'
              ? 'Write English Sentence'
              : EXERCISE_TYPE_LABELS[currentItem.exercise.type]}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {timeRemaining !== null ? (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full border ${
                timeRemaining <= 30
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse'
                  : 'bg-white/8 text-white/80 border-white/15'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              {formatSeconds(timeRemaining)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/55">
              <Timer className="w-3.5 h-3.5" />
              {formatSeconds(elapsedSec)}
            </span>
          )}
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-5">
        {currentItem.kind === 'translate_write' ? (
          <>
            <div className="space-y-2">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                Translate Hindi → English ({currentItem.sentence.sentenceType})
              </span>
              <p className="text-lg sm:text-xl font-bold text-white font-hindi leading-relaxed">
                {currentItem.sentence.hindi}
              </p>
              {currentItem.sentence.hint && (
                <p className="text-xs text-amber-200/75">Hint: {currentItem.sentence.hint}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white/70">
                Write the correct English sentence:
              </label>
              <textarea
                rows={2}
                value={currentAnswer}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [currentItem.id]: e.target.value }))
                }
                placeholder={`Type in English using ${currentItem.sourceTenseName}...`}
                className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-indigo-400 resize-none"
              />
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <p className="text-base sm:text-lg font-semibold text-white">
                {currentItem.exercise.question}
              </p>
              {showHindi && currentItem.exercise.hindiQuestion && (
                <p className="text-sm text-amber-200/80 font-hindi">
                  {currentItem.exercise.hindiQuestion}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {currentItem.exercise.options?.map((opt) => {
                const isSelected = currentAnswer === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setAnswers((prev) => ({ ...prev, [currentItem.id]: opt }));
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/[0.07]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 text-xs font-semibold text-white/75 transition-colors"
          >
            Previous
          </button>

          <div className="flex items-center gap-2">
            {currentIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={finishTest}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-semibold text-white transition-colors"
              >
                Submit Test ({answeredCount}/{questions.length})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

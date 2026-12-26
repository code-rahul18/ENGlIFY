import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flag,
  Languages,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { useAssessment } from '../../context/AssessmentContext';
import {
  AssessmentResult,
  QuestionSkillType,
  QuizQuestion,
  WeeklyTestMode,
} from '../../types';
import { SKILL_META, WEEKLY_TEST_MODES } from '../../utils/weeklyTestGenerator';
import { getCefrBadgeColor } from '../../utils/cefrCalculator';
import { sounds } from '../../utils/soundEffects';
import { ProgressRing } from '../common/ProgressRing';
import { ProgressBar } from '../common/ProgressBar';

interface WeeklyTestArenaProps {
  autoStartRequest?: { mode: WeeklyTestMode; nonce: number } | null;
  onGoToDashboard: () => void;
}

const SKILL_FILTERS: { id: QuestionSkillType | 'all'; label: string }[] = [
  { id: 'all', label: 'All 5 Modules' },
  { id: 'vocabulary', label: 'Vocabulary' },
  { id: 'grammar', label: 'Tenses & Grammar' },
  { id: 'modals', label: 'Modals' },
  { id: 'reading', label: 'Reading' },
  { id: 'conversations', label: 'Conversations' },
];

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const WeeklyTestArena: React.FC<WeeklyTestArenaProps> = ({
  autoStartRequest,
  onGoToDashboard,
}) => {
  const navigate = useNavigate();
  const {
    currentWeekLabel,
    hasCompletedWeeklyFullTest,
    thisWeekResults,
    startWeeklyTest,
    submitWeeklyTest,
  } = useAssessment();

  const [phase, setPhase] = useState<'lobby' | 'active' | 'results'>('lobby');
  const [selectedMode, setSelectedMode] = useState<WeeklyTestMode>('full_weekly');
  const [focusSkill, setFocusSkill] = useState<QuestionSkillType | 'all'>('all');

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [typedAnswers, setTypedAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [showHindiPrompt, setShowHindiPrompt] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timeLeftSec, setTimeLeftSec] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [lastResult, setLastResult] = useState<AssessmentResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');

  // Refs for safe timer auto-submission
  const submittedRef = useRef(false);
  const stateRef = useRef({
    selectedMode,
    focusSkill,
    questions,
    selectedAnswers,
    typedAnswers,
    flaggedIds,
    elapsedSec,
  });
  stateRef.current = {
    selectedMode,
    focusSkill,
    questions,
    selectedAnswers,
    typedAnswers,
    flaggedIds,
    elapsedSec,
  };

  const launchSession = useCallback(
    (mode: WeeklyTestMode, skill: QuestionSkillType | 'all' = 'all') => {
      const modeSpec = WEEKLY_TEST_MODES.find((m) => m.id === mode) ?? WEEKLY_TEST_MODES[0];
      const generated = startWeeklyTest(mode, skill);
      setSelectedMode(mode);
      setFocusSkill(skill);
      setQuestions(generated);
      setCurrentIdx(0);
      setSelectedAnswers({});
      setTypedAnswers({});
      setFlaggedIds([]);
      setElapsedSec(0);
      setTimeLeftSec(modeSpec.timeLimitSec);
      setLastResult(null);
      setReviewFilter('all');
      submittedRef.current = false;
      setPhase('active');
    },
    [startWeeklyTest]
  );

  // Trigger auto-start when coming from Dashboard CTA
  useEffect(() => {
    if (autoStartRequest) {
      launchSession(autoStartRequest.mode, 'all');
    }
  }, [autoStartRequest, launchSession]);

  const handleFinalizeSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);

    try {
      const snap = stateRef.current;
      const result = await submitWeeklyTest({
        mode: snap.selectedMode,
        focusSkill: snap.focusSkill,
        questions: snap.questions,
        selectedAnswers: snap.selectedAnswers,
        typedAnswers: snap.typedAnswers,
        flaggedIds: snap.flaggedIds,
        timeTakenSec: Math.max(1, snap.elapsedSec),
      });

      if (result.accuracyPercentage >= 60) {
        sounds.playCorrect();
      } else {
        sounds.playIncorrect();
      }

      setLastResult(result);
      setPhase('results');
    } finally {
      setSubmitting(false);
    }
  }, [submitWeeklyTest]);

  // Countdown & elapsed timer during active session
  useEffect(() => {
    if (phase !== 'active') return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      setTimeLeftSec((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          handleFinalizeSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, handleFinalizeSubmit]);

  const currentQuestion = questions[currentIdx];

  // Keyboard shortcuts in active test (1-4 options, Left/Right nav, F flag)
  useEffect(() => {
    if (phase !== 'active' || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          sounds.playClick();
          setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
        }
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'f') {
        setFlaggedIds((prev) =>
          prev.includes(currentQuestion.id)
            ? prev.filter((id) => id !== currentQuestion.id)
            : [...prev, currentQuestion.id]
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentQuestion, questions.length]);

  const isQuestionAnswered = useCallback(
    (q: QuizQuestion) => {
      if (q.questionFormat === 'translation_input') {
        return (typedAnswers[q.id] ?? '').trim().length > 0;
      }
      return typeof selectedAnswers[q.id] === 'number';
    },
    [selectedAnswers, typedAnswers]
  );

  const answeredCount = useMemo(
    () => questions.filter(isQuestionAnswered).length,
    [questions, isQuestionAnswered]
  );

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const selectOption = (questionId: string, optionIdx: number) => {
    sounds.playClick();
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  // ─────────────────────────────────────────────────────────────
  // PHASE 1: LOBBY
  // ─────────────────────────────────────────────────────────────
  if (phase === 'lobby') {
    const activeSpec =
      WEEKLY_TEST_MODES.find((m) => m.id === selectedMode) ?? WEEKLY_TEST_MODES[0];

    return (
      <div className="space-y-8 animate-fade-up">
        {/* Top Week Banner */}
        <div className="fluid-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-purple-500/30">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/35">
                <Calendar className="w-3.5 h-3.5" />
                {currentWeekLabel}
              </span>
              {hasCompletedWeeklyFullTest ? (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Weekly Test Passed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-400/35">
                  <Sparkles className="w-3.5 h-3.5" /> Weekly Test Pending
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Choose Your Assessment Mode
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Questions are dynamically drawn from your Vocabulary, 12 Tenses, Modals, Reading Stories, and Conversation Dialogues.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
              <div className="text-[11px] text-slate-400 font-bold uppercase">This Week</div>
              <div className="text-xl font-black text-white">{thisWeekResults.length} runs</div>
            </div>
          </div>
        </div>

        {/* 3 Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEEKLY_TEST_MODES.map((mode) => {
            const isSelected = mode.id === selectedMode;
            return (
              <div
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={`fluid-card p-6 cursor-pointer flex flex-col justify-between gap-5 transition-all ${
                  isSelected
                    ? 'border-cyan-400/70 ring-2 ring-cyan-400/30 bg-white/[0.07]'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1 rounded-full bg-white/10 text-cyan-200 border border-white/15">
                      {mode.id === 'full_weekly' && <Trophy className="w-3.5 h-3.5 text-purple-300" />}
                      {mode.id === 'quick_sprint' && <Timer className="w-3.5 h-3.5 text-cyan-300" />}
                      {mode.id === 'weak_area_rescue' && <Zap className="w-3.5 h-3.5 text-orange-300" />}
                      {mode.questionCount} Qs ·{' '}
                      {mode.timeLimitSec ? `${Math.round(mode.timeLimitSec / 60)} min` : 'Untimed'}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-300">
                      +{mode.bonusXp} Bonus XP
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white">{mode.title}</h3>
                  <p className="text-xs text-orange-200/85 font-hindi font-semibold">
                    {mode.hindiTitle}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">{mode.description}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-extrabold">
                  <span className={isSelected ? 'text-cyan-300' : 'text-slate-400'}>
                    {isSelected ? 'Selected Mode' : 'Click to select'}
                  </span>
                  <ShieldCheck
                    className={`w-4 h-4 ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Skill Focus Filter + Launch Bar */}
        <div className="fluid-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Topic Coverage Filter
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILL_FILTERS.map((sf) => {
                const active = focusSkill === sf.id;
                return (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() => setFocusSkill(sf.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      active
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    {sf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => launchSession(selectedMode, focusSkill)}
            className={`px-7 py-4 rounded-2xl bg-gradient-to-r ${activeSpec.accent} text-white font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-glow-purple hover:brightness-110 transition-all active:scale-95 shrink-0`}
          >
            <Play className="w-4 h-4 fill-white" />
            Begin {activeSpec.title}
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // PHASE 2: ACTIVE TEST RUNNER
  // ─────────────────────────────────────────────────────────────
  if (phase === 'active' && currentQuestion) {
    const skillMeta = SKILL_META[currentQuestion.skillType] ?? SKILL_META.grammar;
    const isFlagged = flaggedIds.includes(currentQuestion.id);
    const chosenIndex = selectedAnswers[currentQuestion.id];
    const progressPercent = Math.round(((currentIdx + 1) / questions.length) * 100);
    const isLowTime = timeLeftSec !== null && timeLeftSec <= 60;

    return (
      <div className="space-y-6 animate-fade-up">
        {/* Sticky Top HUD */}
        <div className="fluid-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-slate-300 hover:text-white transition-colors"
              title="Exit to test lobby"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="text-xs font-extrabold text-cyan-300">
                Question {currentIdx + 1} of {questions.length}
              </div>
              <div className="text-[11px] text-slate-400">
                {answeredCount} answered · {flaggedIds.length} flagged
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShowHindiPrompt((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                showHindiPrompt
                  ? 'bg-orange-500/20 text-orange-200 border-orange-400/40'
                  : 'bg-white/[0.05] text-slate-400 border-white/10'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              Hindi Hint
            </button>

            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                isLowTime
                  ? 'bg-red-500/20 text-red-200 border-red-400/50 animate-pulse'
                  : 'bg-white/[0.06] text-slate-200 border-white/15'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-cyan-300" />
              {timeLeftSec !== null ? formatTimer(timeLeftSec) : formatTimer(elapsedSec)}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={handleFinalizeSubmit}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-extrabold hover:brightness-110 transition-all disabled:opacity-60"
            >
              {submitting ? 'Grading...' : 'Submit Test'}
            </button>
          </div>
        </div>

        {/* Progress Bar + Question Map Pills */}
        <div className="space-y-3">
          <ProgressBar
            value={progressPercent}
            barColor="bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400"
          />
          <div className="flex items-center gap-1.5 flex-wrap">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = isQuestionAnswered(q);
              const qFlagged = flaggedIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-xl text-xs font-extrabold border transition-all relative ${
                    isCurrent
                      ? 'bg-cyan-500 text-white border-cyan-300 scale-105 shadow-glow-aqua'
                      : isAnswered
                      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                      : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {idx + 1}
                  {qFlagged && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-orange-400 border border-black" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Question Book Surface */}
        <div className="book-page-shell p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full border ${skillMeta.badgeClass}`}
              >
                {skillMeta.label}
              </span>
              {currentQuestion.topicLabel && (
                <span className="text-xs font-semibold text-slate-400">
                  {currentQuestion.topicLabel}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => toggleFlag(currentQuestion.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                isFlagged
                  ? 'bg-orange-500/20 text-orange-200 border-orange-400/45'
                  : 'bg-white/[0.05] text-slate-400 border-white/10 hover:text-white'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {isFlagged ? 'Flagged' : 'Flag for Review'}
            </button>
          </div>

          {/* Context Passage for Reading / Conversations */}
          {currentQuestion.contextPassage && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border-l-4 border-emerald-400/70 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <BookOpen className="w-3.5 h-3.5" />
                Context Passage
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {currentQuestion.contextPassage}
              </p>
            </div>
          )}

          {/* Question Prompt */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
              {currentQuestion.prompt}
            </h3>
            {currentQuestion.questionFormat === 'translation_input' ? (
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-orange-400/30 space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                  Hindi Sentence (अंग्रेज़ी में लिखें)
                </span>
                <p className="text-lg sm:text-2xl font-bold text-orange-100 font-hindi leading-relaxed">
                  {currentQuestion.hindiPrompt}
                </p>
                {currentQuestion.hint && (
                  <p className="text-xs text-slate-300 pt-1">
                    <strong className="text-cyan-300">Hint:</strong> {currentQuestion.hint}
                  </p>
                )}
              </div>
            ) : (
              showHindiPrompt &&
              currentQuestion.hindiPrompt && (
                <p className="text-sm text-orange-200/90 font-hindi font-medium">
                  {currentQuestion.hindiPrompt}
                </p>
              )
            )}
          </div>

          {/* Answer Input: Translation Writing vs 4 Selectable Options */}
          {currentQuestion.questionFormat === 'translation_input' ? (
            <div className="space-y-2">
              <label
                htmlFor={`weekly-write-${currentQuestion.id}`}
                className="text-xs font-bold text-slate-300"
              >
                Write your English sentence below:
              </label>
              <textarea
                id={`weekly-write-${currentQuestion.id}`}
                rows={3}
                value={typedAnswers[currentQuestion.id] ?? ''}
                onChange={(e) =>
                  setTypedAnswers((prev) => ({
                    ...prev,
                    [currentQuestion.id]: e.target.value,
                  }))
                }
                placeholder="Type the correct English translation..."
                className="w-full px-4 py-3.5 rounded-2xl bg-black/30 border border-white/15 text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const selected = chosenIndex === idx;
                const letter = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={`${currentQuestion.id}-opt-${idx}`}
                    type="button"
                    onClick={() => selectOption(currentQuestion.id, idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 group ${
                      selected
                        ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-glow-aqua'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-200'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 border transition-colors ${
                        selected
                          ? 'bg-cyan-500 text-white border-cyan-300'
                          : 'bg-white/[0.06] text-slate-300 border-white/15 group-hover:border-white/30'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-semibold leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white disabled:opacity-40 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="hidden sm:inline text-[11px] text-slate-400">
              Shortcuts: Keys 1–4 select · ←/→ navigate · F flag
            </span>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-extrabold hover:brightness-110 transition-all"
              >
                Next Question
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleFinalizeSubmit}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-extrabold hover:brightness-110 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                {submitting ? 'Submitting...' : 'Finish & Grade'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // PHASE 3: RESULTS & SOLUTION REVIEW
  // ─────────────────────────────────────────────────────────────
  if (phase === 'results' && lastResult) {
    const filteredReview = lastResult.answers.filter((ans) => {
      if (reviewFilter === 'incorrect') return !ans.isCorrect;
      if (reviewFilter === 'flagged') return flaggedIds.includes(ans.questionId);
      return true;
    });

    const isGreat = lastResult.accuracyPercentage >= 75;

    return (
      <div className="space-y-8 animate-fade-up">
        {/* Hero Result Card */}
        <div className="fluid-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-emerald-500/30">
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <ProgressRing
              progress={lastResult.accuracyPercentage}
              size={146}
              strokeWidth={11}
              ringColor={isGreat ? 'text-emerald-400' : 'text-orange-400'}
              trackColor="text-white/10"
            >
              <span className="text-3xl font-black text-white">
                {lastResult.accuracyPercentage}%
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Score
              </span>
            </ProgressRing>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 text-xs font-extrabold">
                <Trophy className="w-3.5 h-3.5" />
                {lastResult.correctCount} / {lastResult.totalQuestions} Correct
              </span>
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full border ${getCefrBadgeColor(
                  lastResult.estimatedCefrLevel
                )}`}
              >
                Estimated CEFR: {lastResult.estimatedCefrLevel}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/20 text-orange-200 border border-orange-400/35 text-xs font-extrabold">
                <Zap className="w-3.5 h-3.5" /> +{lastResult.xpEarned} XP Earned
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {isGreat
                ? 'Outstanding Performance!'
                : lastResult.accuracyPercentage >= 50
                ? 'Solid Effort — Keep Practicing!'
                : 'Great Diagnostic — Let’s Fix Weak Spots!'}
            </h2>
            <p className="text-sm text-slate-300">
              Completed <strong className="text-white">{lastResult.assessmentTitle}</strong> in{' '}
              {formatTimer(lastResult.timeTakenSec)}. Your Progress Dashboard, XP, and CEFR trajectory have been updated.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onGoToDashboard}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-extrabold hover:brightness-110 transition-all"
              >
                View Progress Dashboard
              </button>
              <button
                type="button"
                onClick={() => launchSession('weak_area_rescue', 'all')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 border border-orange-400/40 text-orange-200 text-xs font-extrabold transition-all"
              >
                <Zap className="w-3.5 h-3.5" /> Rescue Weak Topics
              </button>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> New Test
              </button>
            </div>
          </div>
        </div>

        {/* Skill Breakdown */}
        {lastResult.skillBreakdown && lastResult.skillBreakdown.length > 0 && (
          <div className="fluid-card p-6 space-y-4">
            <h3 className="text-lg font-black text-white">Skill-by-Skill Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lastResult.skillBreakdown.map((sb) => {
                const meta = SKILL_META[sb.skill];
                return (
                  <div
                    key={sb.skill}
                    className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white">{meta?.label ?? sb.label}</span>
                      <span className="text-cyan-300">
                        {sb.correct}/{sb.total} ({sb.accuracy}%)
                      </span>
                    </div>
                    <ProgressBar
                      value={sb.accuracy}
                      barColor={meta?.barClass ?? 'bg-cyan-500'}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Detailed Question Review */}
        <div className="fluid-card p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-lg font-black text-white">
              Solution & Explanation Review ({filteredReview.length})
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              {(
                [
                  { id: 'all', label: `All (${lastResult.answers.length})` },
                  {
                    id: 'incorrect',
                    label: `Wrong (${lastResult.answers.filter((a) => !a.isCorrect).length})`,
                  },
                  { id: 'flagged', label: `Flagged (${flaggedIds.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    reviewFilter === tab.id
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/45'
                      : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredReview.map((ans, idx) => {
              const sourceQ = questions.find((q) => q.id === ans.questionId);
              const isWriting = ans.questionFormat === 'translation_input';
              const selectedText = isWriting
                ? ans.userTypedAnswer || 'Skipped'
                : ans.options && ans.selectedOptionIndex >= 0
                ? ans.options[ans.selectedOptionIndex]
                : 'Skipped';
              const correctText = isWriting
                ? ans.expectedAnswerText ?? ''
                : ans.options && typeof ans.correctOptionIndex === 'number'
                ? ans.options[ans.correctOptionIndex]
                : '';

              return (
                <div
                  key={`${ans.questionId}-${idx}`}
                  className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                    ans.isCorrect
                      ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                      : 'bg-red-500/[0.07] border-red-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {ans.skillType && SKILL_META[ans.skillType] && (
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                              SKILL_META[ans.skillType].badgeClass
                            }`}
                          >
                            {SKILL_META[ans.skillType].shortLabel}
                          </span>
                        )}
                        <span className="text-xs font-semibold text-slate-400">
                          {ans.topicLabel || ans.topicRef}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white">{ans.prompt}</p>
                      {isWriting && ans.hindiPrompt && (
                        <p className="text-xs text-orange-200/85 font-hindi">{ans.hindiPrompt}</p>
                      )}
                    </div>
                    {ans.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10">
                      <span className="text-slate-400">Your Answer: </span>
                      <span
                        className={
                          ans.isCorrect ? 'text-emerald-300 font-bold' : 'text-red-300 font-bold'
                        }
                      >
                        {selectedText}
                      </span>
                    </div>
                    {!ans.isCorrect && (
                      <div className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                        <span className="text-slate-400">Correct Answer: </span>
                        <span className="text-emerald-300 font-bold">{correctText}</span>
                      </div>
                    )}
                  </div>

                  {ans.explanation && (
                    <p className="text-xs text-slate-300 leading-relaxed">{ans.explanation}</p>
                  )}
                  {ans.hindiExplanation && (
                    <p className="text-xs text-orange-200/85 font-hindi leading-relaxed">
                      {ans.hindiExplanation}
                    </p>
                  )}

                  {!ans.isCorrect && sourceQ?.sourcePath && (
                    <button
                      type="button"
                      onClick={() => navigate(sourceQ.sourcePath!)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-cyan-300 hover:text-cyan-200"
                    >
                      Revise this chapter <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

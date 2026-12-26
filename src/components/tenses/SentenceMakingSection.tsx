import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  Lightbulb,
  Mic,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { TenseData } from '../../data/tensesData';
import { getHindiSentencesForTense } from '../../data/tenseHindiSentences';
import { useTenses } from '../../context/TensesContext';
import { useAdmin } from '../../context/AdminContext';
import { useSpeech } from '../../hooks/useSpeech';
import { sounds } from '../../utils/soundEffects';
import {
  evaluateSentenceTranslation,
  SentenceEvaluationResult,
} from '../../utils/tenseSentenceUtils';
import {
  HindiSentenceLevel,
  HindiSentenceType,
} from '../../types/tenses.types';

interface SentenceMakingSectionProps {
  tense: TenseData;
  showHindi: boolean;
  autoResume?: boolean;
  onCompleteSection: () => void;
}

const TYPE_META: Record<HindiSentenceType, { label: string; badge: string }> = {
  positive: {
    label: 'Positive',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  },
  negative: {
    label: 'Negative',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  },
  interrogative: {
    label: 'Yes / No Question',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
  },
  wh: {
    label: 'WH Question',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  },
};

export const SentenceMakingSection: React.FC<SentenceMakingSectionProps> = ({
  tense,
  showHindi,
  autoResume = true,
  onCompleteSection,
}) => {
  const { cms } = useAdmin();
  const {
    getTenseSentenceProgress,
    recordSentenceAttempt,
    recordExerciseAnswer,
    recordMistake,
    setLastSentencePosition,
    resetTenseSentenceProgress,
  } = useTenses();
  const { speak, listen, isListening, isRecognitionSupported } = useSpeech();

  const allSentences = useMemo(
    () => getHindiSentencesForTense(tense, cms.customTenseSentences),
    [tense, cms.customTenseSentences],
  );

  const [typeFilter, setTypeFilter] = useState<'all' | HindiSentenceType>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | HindiSentenceLevel>('all');

  const filteredSentences = useMemo(
    () =>
      allSentences.filter(
        (s) =>
          (typeFilter === 'all' || s.sentenceType === typeFilter) &&
          (levelFilter === 'all' || s.level === levelFilter),
      ),
    [allSentences, typeFilter, levelFilter],
  );

  const savedProg = getTenseSentenceProgress(tense.id);
  const initializedRef = useRef<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showFormula, setShowFormula] = useState(false);
  const [evaluation, setEvaluation] = useState<SentenceEvaluationResult | null>(null);
  const [sessionAttempted, setSessionAttempted] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Resume at saved index when tense loads
  useEffect(() => {
    if (initializedRef.current === tense.id) return;
    initializedRef.current = tense.id;
    const saved = getTenseSentenceProgress(tense.id);
    if (autoResume && saved.lastIndex > 0 && saved.lastIndex < allSentences.length) {
      setCurrentIndex(saved.lastIndex);
    } else {
      setCurrentIndex(0);
    }
    setUserInput('');
    setEvaluation(null);
    setShowHint(false);
    setIsFinished(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tense.id, autoResume, allSentences.length]);

  // Reset index if filter shrinks list
  useEffect(() => {
    if (currentIndex >= filteredSentences.length && filteredSentences.length > 0) {
      setCurrentIndex(0);
      setUserInput('');
      setEvaluation(null);
    }
  }, [filteredSentences.length, currentIndex]);

  const currentSentence = filteredSentences[currentIndex];
  const customCount = useMemo(
    () => allSentences.filter((s) => s.isCustom).length,
    [allSentences],
  );

  const activeFormula = useMemo(() => {
    if (!currentSentence) return tense.formula.positive;
    return tense.formula[currentSentence.sentenceType] ?? tense.formula.positive;
  }, [currentSentence, tense.formula]);

  const handleSubmitSentence = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentSentence || !userInput.trim() || evaluation) return;

    const result = evaluateSentenceTranslation(
      userInput,
      currentSentence.english,
      currentSentence.acceptableAnswers,
    );
    setEvaluation(result);
    setSessionAttempted((n) => n + 1);

    const nextIdx =
      currentIndex + 1 < allSentences.length ? currentIndex + 1 : allSentences.length;

    recordSentenceAttempt({
      tenseId: tense.id,
      tenseName: tense.name,
      hindiName: tense.hindiName,
      sentenceId: currentSentence.id,
      nextIndex:
        typeFilter === 'all' && levelFilter === 'all'
          ? nextIdx
          : savedProg.lastIndex,
      totalCount: allSentences.length,
      correct: result.isCorrect,
    });
    recordExerciseAnswer(tense.id, result.isCorrect);

    if (result.isCorrect) {
      sounds.playCorrect();
      setSessionCorrect((c) => c + 1);
    } else {
      sounds.playIncorrect();
      recordMistake({
        tenseId: tense.id,
        tenseName: tense.name,
        question: `Translate to English: "${currentSentence.hindi}"`,
        userAnswer: userInput.trim(),
        correctAnswer: currentSentence.english,
        explanation:
          currentSentence.explanation ||
          `Formula (${TYPE_META[currentSentence.sentenceType].label}): ${activeFormula}`,
        exerciseType: 'hindi_to_english',
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= filteredSentences.length) {
      setIsFinished(true);
      if (typeFilter === 'all' && levelFilter === 'all') {
        setLastSentencePosition({
          tenseId: tense.id,
          tenseName: tense.name,
          hindiName: tense.hindiName,
          nextIndex: allSentences.length,
          totalCount: allSentences.length,
        });
      }
      return;
    }

    const nextIdx = currentIndex + 1;
    setCurrentIndex(nextIdx);
    setUserInput('');
    setEvaluation(null);
    setShowHint(false);

    if (typeFilter === 'all' && levelFilter === 'all') {
      setLastSentencePosition({
        tenseId: tense.id,
        tenseName: tense.name,
        hindiName: tense.hindiName,
        nextIndex: nextIdx,
        totalCount: allSentences.length,
      });
    }
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handlePrev = () => {
    if (currentIndex <= 0) return;
    setCurrentIndex((i) => i - 1);
    setUserInput('');
    setEvaluation(null);
    setShowHint(false);
  };

  const handleRestartAll = () => {
    resetTenseSentenceProgress(tense.id);
    setCurrentIndex(0);
    setUserInput('');
    setEvaluation(null);
    setShowHint(false);
    setIsFinished(false);
    setSessionAttempted(0);
    setSessionCorrect(0);
  };

  const handleDictate = async () => {
    if (!currentSentence || evaluation) return;
    try {
      const keywords = currentSentence.english
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(Boolean);
      const res = await listen(keywords);
      if (res.spokenText) {
        setUserInput(res.spokenText);
      }
    } catch {
      /* ignore mic errors */
    }
  };

  if (isFinished) {
    const accuracy =
      sessionAttempted > 0
        ? Math.round((sessionCorrect / sessionAttempted) * 100)
        : 100;

    return (
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <Award className="w-7 h-7 text-emerald-400" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-white">
            Hindi → English Sentence Making Complete!
          </h3>
          <p className="text-sm text-white/65">
            You wrote <span className="font-bold text-emerald-400">{sessionCorrect}</span> out of{' '}
            <span className="font-bold text-white">{sessionAttempted}</span> sentences correctly in this session ({accuracy}% accuracy).
          </p>
          <p className="text-xs text-amber-200/80 font-hindi">
            कुल अभ्यास: {savedProg.attemptedIds.length} / {allSentences.length} वाक्य
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestartAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 text-sm font-semibold text-white transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Practice From Sentence 1
          </button>
          <button
            type="button"
            onClick={onCompleteSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-sm font-semibold text-white transition-all"
          >
            Mark Complete &amp; Go to Practice
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const overallAccuracy =
    savedProg.attemptedIds.length > 0
      ? Math.round((savedProg.correctIds.length / savedProg.attemptedIds.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Intro & Overall Sentence Learning Progress */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Think &amp; Write · Hindi → English
            </span>
            {customCount > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                +{customCount} Admin Sentences
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-white/75 font-hindi">
            नीचे दिए गए हिंदी वाक्य को पढ़ें, सोचें कि {tense.name} में इसका English क्या होगा, और टाइप करके Submit करें।
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-xs">
          <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10 text-center">
            <div className="text-white/50 text-[10px] font-bold uppercase">Practiced</div>
            <div className="font-extrabold text-white">
              {savedProg.attemptedIds.length}/{allSentences.length}
            </div>
          </div>
          <div className="px-3 py-2 rounded-xl bg-black/25 border border-white/10 text-center">
            <div className="text-white/50 text-[10px] font-bold uppercase">Accuracy</div>
            <div className="font-extrabold text-emerald-400">{overallAccuracy}%</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${allSentences.length})` },
              { id: 'positive', label: 'Positive' },
              { id: 'negative', label: 'Negative' },
              { id: 'interrogative', label: 'Yes/No' },
              { id: 'wh', label: 'WH' },
            ] as { id: 'all' | HindiSentenceType; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setTypeFilter(tab.id);
                setCurrentIndex(0);
                setUserInput('');
                setEvaluation(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                typeFilter === tab.id
                  ? 'bg-indigo-500 text-white border-indigo-400'
                  : 'bg-white/[0.04] text-white/65 border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={levelFilter}
          onChange={(e) => {
            setLevelFilter(e.target.value as 'all' | HindiSentenceLevel);
            setCurrentIndex(0);
            setUserInput('');
            setEvaluation(null);
          }}
          aria-label="Filter sentences by difficulty"
          className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/15 text-xs font-bold text-white"
        >
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      {!currentSentence ? (
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-white">
            No sentences match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('all');
              setLevelFilter('all');
            }}
            className="text-xs font-bold text-indigo-300 underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white/75">
                Sentence {currentIndex + 1} of {filteredSentences.length}
              </span>
              <span className="font-semibold text-emerald-400">
                Session Score: {sessionCorrect}/{sessionAttempted}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                style={{
                  width: `${((currentIndex + (evaluation ? 1 : 0)) / filteredSentences.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Main Hindi -> English Sentence Card */}
          <form
            onSubmit={handleSubmitSentence}
            className="rounded-3xl bg-white/[0.04] border border-white/15 p-5 sm:p-6 space-y-5"
          >
            {/* Badges & Helpers */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    TYPE_META[currentSentence.sentenceType].badge
                  }`}
                >
                  {TYPE_META[currentSentence.sentenceType].label}
                </span>
                <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-white/8 text-white/70 border border-white/10">
                  {currentSentence.level}
                </span>
                {currentSentence.isCustom && (
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/35">
                    Admin Added
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFormula((f) => !f)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-[11px] font-bold text-cyan-300 transition-colors"
                >
                  <BookOpen className="w-3 h-3" />
                  {showFormula ? 'Hide Formula' : 'Formula'}
                </button>
                {currentSentence.hint && (
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-[11px] font-bold text-amber-300 transition-colors"
                  >
                    <Lightbulb className="w-3 h-3" />
                    {showHint ? 'Hide Hint' : 'Hint'}
                  </button>
                )}
              </div>
            </div>

            {showFormula && (
              <div className="rounded-xl bg-black/25 border border-white/10 px-4 py-2.5 text-xs space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-300">
                  {tense.name} · {TYPE_META[currentSentence.sentenceType].label} Formula
                </span>
                <p className="font-mono font-bold text-white">{activeFormula}</p>
              </div>
            )}

            {/* Hindi Sentence Prompt */}
            <div className="rounded-2xl bg-black/25 border border-white/10 p-4 sm:p-5 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                Translate this Hindi sentence into English:
              </div>
              <p className="text-lg sm:text-2xl font-bold text-white font-hindi leading-relaxed">
                {currentSentence.hindi}
              </p>
              {showHint && currentSentence.hint && (
                <p className="text-xs text-amber-200/85 pt-2 border-t border-white/10">
                  <strong>Hint:</strong> {currentSentence.hint}
                </p>
              )}
            </div>

            {/* English Writing Area */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`sentence-input-${currentSentence.id}`}
                  className="text-xs font-bold text-white/75"
                >
                  Your English Sentence (सोचें और लिखें):
                </label>
                {isRecognitionSupported && !evaluation && (
                  <button
                    type="button"
                    onClick={handleDictate}
                    disabled={isListening}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                      isListening
                        ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                        : 'bg-white/5 hover:bg-white/10 text-emerald-300 border-white/15'
                    }`}
                  >
                    <Mic className="w-3 h-3" />
                    {isListening ? 'Listening...' : 'Speak to Type'}
                  </button>
                )}
              </div>

              <textarea
                ref={inputRef}
                id={`sentence-input-${currentSentence.id}`}
                rows={2}
                disabled={Boolean(evaluation)}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmitSentence();
                  }
                }}
                placeholder={`Write your ${tense.name} sentence in English...`}
                className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-indigo-400 resize-none"
              />
            </div>

            {/* Evaluation & Correct Sentence Reveal */}
            {evaluation && (
              <div
                className={`animate-pop-in rounded-2xl border p-4 sm:p-5 space-y-3 ${
                  evaluation.isCorrect
                    ? 'bg-emerald-500/12 border-emerald-400/40'
                    : 'bg-rose-500/12 border-rose-400/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    {evaluation.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                    <div>
                      <p
                        className={`text-sm font-extrabold ${
                          evaluation.isCorrect ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {evaluation.feedbackTitle}
                      </p>
                      {showHindi && (
                        <p className="text-xs text-amber-200/85 font-hindi">
                          {evaluation.feedbackHindi}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-black/25 border border-white/10 text-white">
                    {evaluation.matchScore}% Match
                  </span>
                </div>

                {/* Correct Sentence Box */}
                <div className="rounded-xl bg-black/25 border border-white/10 p-3.5 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                      Correct English Sentence
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white">
                      {currentSentence.english}
                    </p>
                    {currentSentence.acceptableAnswers &&
                      currentSentence.acceptableAnswers.length > 0 && (
                        <p className="text-[11px] text-white/55">
                          Also valid: {currentSentence.acceptableAnswers.join(' / ')}
                        </p>
                      )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(currentSentence.english, 0.95)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-bold text-cyan-300 shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen
                  </button>
                </div>

                {!evaluation.isCorrect && evaluation.missingWords.length > 0 && (
                  <p className="text-xs text-white/75">
                    <strong className="text-amber-300">Key words to notice:</strong>{' '}
                    {evaluation.missingWords.join(', ')}
                  </p>
                )}

                {(currentSentence.explanation || currentSentence.hindiExplanation) && (
                  <div className="text-xs space-y-1 pt-1 border-t border-white/10">
                    {currentSentence.explanation && (
                      <p className="text-white/75">{currentSentence.explanation}</p>
                    )}
                    {showHindi && currentSentence.hindiExplanation && (
                      <p className="text-amber-200/80 font-hindi">
                        {currentSentence.hindiExplanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-35 border border-white/10 text-xs font-bold text-white/80 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                {!evaluation && (
                  <button
                    type="button"
                    onClick={() => {
                      setUserInput(currentSentence.english);
                      const res = evaluateSentenceTranslation(
                        '',
                        currentSentence.english,
                        currentSentence.acceptableAnswers,
                      );
                      setEvaluation({
                        ...res,
                        feedbackTitle: 'Revealed Correct Sentence — study it and try the next one!',
                        feedbackHindi: 'सही वाक्य देखें और समझें, फिर अगले वाक्य की प्रैक्टिस करें।',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white/70 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Show Answer
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!evaluation ? (
                  <button
                    type="submit"
                    disabled={!userInput.trim()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition-all"
                  >
                    <Send className="w-4 h-4" />
                    Submit &amp; Check
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    {currentIndex + 1 >= filteredSentences.length
                      ? 'Finish Sentence Practice'
                      : 'Next Hindi Sentence'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </>
      )}
    </div>
  );
};

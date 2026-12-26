import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react';
import { TenseData } from '../../data/tensesData';
import { useTenses } from '../../context/TensesContext';
import { sounds } from '../../utils/soundEffects';
import {
  EXERCISE_TYPE_LABELS,
  getSafeExercisePrompt,
  isExerciseAnswerCorrect,
  mapExerciseType,
  shuffleArray,
} from '../../utils/tenseExerciseUtils';

interface PracticeSectionProps {
  tense: TenseData;
  showHindi: boolean;
  onCompleteSection: () => void;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  tense,
  showHindi,
  onCompleteSection,
}) => {
  const { recordExerciseAnswer, recordMistake } = useTenses();

  const exercises = tense.exercises;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [builderTokens, setBuilderTokens] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState(0);

  const currentExercise = exercises[currentIndex];

  // Shuffle wordsPool per question & attempt so it doesn't appear pre-ordered
  const shuffledPool = useMemo(() => {
    if (!currentExercise?.wordsPool) return [];
    return shuffleArray(currentExercise.wordsPool);
  }, [currentExercise, attemptSeed]);

  const userAnswer = useMemo(() => {
    if (!currentExercise) return '';
    if (currentExercise.type === 'sentence_builder') {
      return builderTokens.map((idx) => shuffledPool[idx]).join(' ');
    }
    return selectedOption;
  }, [currentExercise, builderTokens, shuffledPool, selectedOption]);

  const canCheck = userAnswer.trim().length > 0;

  const handleCheck = () => {
    if (!currentExercise || !canCheck || isSubmitted) return;
    const correct = isExerciseAnswerCorrect(userAnswer, currentExercise.correctAnswer);
    setIsCorrect(correct);
    setIsSubmitted(true);

    recordExerciseAnswer(tense.id, correct);
    if (correct) {
      sounds.playCorrect();
      setSessionScore((s) => s + 1);
    } else {
      sounds.playIncorrect();
      recordMistake({
        tenseId: tense.id,
        tenseName: tense.name,
        question: getSafeExercisePrompt(currentExercise),
        userAnswer,
        correctAnswer: currentExercise.correctAnswer,
        explanation: currentExercise.explanation,
        exerciseType: mapExerciseType(currentExercise.type),
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= exercises.length) {
      setIsFinished(true);
      onCompleteSection();
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption('');
    setBuilderTokens([]);
    setShowHint(false);
    setIsSubmitted(false);
    setIsCorrect(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption('');
    setBuilderTokens([]);
    setShowHint(false);
    setIsSubmitted(false);
    setIsCorrect(false);
    setSessionScore(0);
    setIsFinished(false);
    setAttemptSeed((s) => s + 1);
  };

  const togglePoolToken = (poolIndex: number) => {
    if (isSubmitted) return;
    sounds.playClick();
    setBuilderTokens((prev) =>
      prev.includes(poolIndex)
        ? prev.filter((i) => i !== poolIndex)
        : [...prev, poolIndex],
    );
  };

  if (!currentExercise || isFinished) {
    const accuracy = exercises.length
      ? Math.round((sessionScore / exercises.length) * 100)
      : 0;

    return (
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <Award className="w-7 h-7 text-emerald-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Practice Session Complete!</h3>
          <p className="text-sm text-white/55 mt-1">
            You answered <span className="text-emerald-400 font-bold">{sessionScore}</span> out of{' '}
            <span className="text-white font-bold">{exercises.length}</span> correctly ({accuracy}% accuracy).
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 text-sm font-semibold text-white transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Practice Again
          </button>
          <button
            onClick={onCompleteSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all"
          >
            Continue to Test
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
            {EXERCISE_TYPE_LABELS[currentExercise.type]}
          </span>
          <span className="text-xs text-white/45">
            Question {currentIndex + 1} of {exercises.length}
          </span>
        </div>

        <span className="text-xs font-semibold text-emerald-400">
          Score: {sessionScore}/{exercises.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${((currentIndex + (isSubmitted ? 1 : 0)) / exercises.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="animate-fade-up rounded-3xl bg-gradient-to-br from-indigo-500/[0.12] via-violet-950/25 to-white/[0.03] border border-indigo-400/25 backdrop-blur-xl p-5 sm:p-6 space-y-5 shadow-xl ring-1 ring-inset ring-white/10">
        <div className="space-y-2">
          <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
            {getSafeExercisePrompt(currentExercise)}
          </p>
          {showHindi && currentExercise.hindiQuestion && (
            <p className="text-sm text-amber-200/80 font-hindi">
              {currentExercise.hindiQuestion}
            </p>
          )}
        </div>

        {/* Hint toggle */}
        {currentExercise.hint && (
          <div>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              {showHint ? 'Hide Hint' : 'Need a Hint?'}
            </button>
            {showHint && (
              <p className="mt-2 text-xs text-amber-200/85 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
                {currentExercise.hint}
              </p>
            )}
          </div>
        )}

        {/* MCQ / Option Selection */}
        {currentExercise.type !== 'sentence_builder' && currentExercise.options && (
          <div className="grid grid-cols-1 gap-2.5">
            {currentExercise.options.map((opt) => {
              const isSelected = selectedOption === opt;
              const isRightOpt = isExerciseAnswerCorrect(opt, currentExercise.correctAnswer);

              let stateClasses =
                'bg-white/[0.03] border-white/10 text-white/85 hover:bg-white/[0.07] hover:border-white/25';

              if (isSubmitted) {
                if (isRightOpt) {
                  stateClasses = 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                } else if (isSelected && !isRightOpt) {
                  stateClasses = 'bg-rose-500/15 border-rose-500/50 text-rose-200';
                } else {
                  stateClasses = 'bg-white/[0.02] border-white/5 text-white/40';
                }
              } else if (isSelected) {
                stateClasses = 'bg-indigo-500/20 border-indigo-400 text-white';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedOption(opt);
                  }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-between gap-3 ${stateClasses}`}
                >
                  <span>{opt}</span>
                  {isSubmitted && isRightOpt && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {isSubmitted && isSelected && !isRightOpt && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Sentence Builder */}
        {currentExercise.type === 'sentence_builder' && (
          <div className="space-y-4">
            {/* Answer Drop Area */}
            <div className="min-h-[64px] rounded-xl bg-black/30 border border-dashed border-white/20 p-3 flex flex-wrap items-center gap-2">
              {builderTokens.length === 0 ? (
                <span className="text-xs text-white/35">
                  Tap words below in the correct order to build your sentence...
                </span>
              ) : (
                builderTokens.map((poolIdx) => (
                  <button
                    key={poolIdx}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => togglePoolToken(poolIdx)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-sm font-semibold shadow-sm hover:bg-indigo-600 transition-colors"
                  >
                    {shuffledPool[poolIdx]}
                  </button>
                ))
              )}
            </div>

            {/* Word Pool */}
            <div className="flex flex-wrap gap-2">
              {shuffledPool.map((word, idx) => {
                const used = builderTokens.includes(idx);
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    disabled={isSubmitted || used}
                    onClick={() => togglePoolToken(idx)}
                    className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${
                      used
                        ? 'bg-white/5 border-white/5 text-white/20 cursor-not-allowed'
                        : 'bg-white/8 border-white/15 text-white hover:bg-white/15 hover:border-indigo-400/50'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
              {!isSubmitted && builderTokens.length > 0 && (
                <button
                  type="button"
                  onClick={() => setBuilderTokens([])}
                  className="px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/50 hover:text-white hover:bg-white/5 transition-colors ml-auto"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Feedback Box */}
        {isSubmitted && (
          <div
            className={`animate-pop-in rounded-2xl border p-4 space-y-2 ${
              isCorrect
                ? 'bg-emerald-500/15 border-emerald-400/40'
                : 'bg-rose-500/15 border-rose-400/40'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Correct! Great job.</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-300">
                    Not quite — Correct answer:{' '}
                    <span className="underline">{currentExercise.correctAnswer}</span>
                  </span>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm text-white/75">{currentExercise.explanation}</p>
            {showHindi && (
              <p className="text-xs text-amber-200/80 font-hindi">
                {currentExercise.hindiExplanation}
              </p>
            )}
          </div>
        )}

        {/* Action Row */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {!isSubmitted ? (
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheck}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-all"
            >
              {currentIndex + 1 >= exercises.length ? 'Finish Practice' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

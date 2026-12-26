import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trash2,
  ArrowRight,
  Send,
} from 'lucide-react';
import { TenseData } from '../../data/tensesData';
import { useTenses } from '../../context/TensesContext';
import { isExerciseAnswerCorrect } from '../../utils/tenseExerciseUtils';
import { evaluateSentenceTranslation } from '../../utils/tenseSentenceUtils';
import { sounds } from '../../utils/soundEffects';

interface MistakesSectionProps {
  tense: TenseData;
  showHindi: boolean;
  onCompleteSection: () => void;
}

export const MistakesSection: React.FC<MistakesSectionProps> = ({
  tense,
  showHindi,
  onCompleteSection,
}) => {
  const { getMistakesForTense, markMistakeRetried, clearMistakesForTense } = useTenses();
  const recordedMistakes = getMistakesForTense(tense.id);

  const [retryInputs, setRetryInputs] = useState<Record<string, string>>({});
  const [retryFeedback, setRetryFeedback] = useState<Record<string, boolean>>({});

  const handleRetrySubmit = (mistakeId: string, correctAnswer: string, isSentence = false) => {
    const attempt = retryInputs[mistakeId] ?? '';
    if (!attempt.trim()) return;
    const ok = isSentence
      ? evaluateSentenceTranslation(attempt, correctAnswer).isCorrect
      : isExerciseAnswerCorrect(attempt, correctAnswer);
    setRetryFeedback((prev) => ({ ...prev, [mistakeId]: ok }));
    markMistakeRetried(mistakeId, ok);
    if (ok) sounds.playCorrect();
    else sounds.playIncorrect();
  };

  return (
    <div className="space-y-8">
      {/* Common Mistakes in This Tense */}
      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Common Learner Mistakes in {tense.name}
          </h3>
          <p className="text-xs text-white/50 mt-1">
            Avoid these frequent errors made while speaking and writing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tense.commonMistakes.map((item, idx) => (
            <div
              key={idx}
              className="animate-fade-up rounded-3xl bg-gradient-to-br from-amber-500/[0.08] via-white/[0.04] to-white/[0.02] border border-white/15 hover:border-amber-400/35 hover:-translate-y-0.5 backdrop-blur-xl p-4 sm:p-5 space-y-3 transition-all duration-300"
            >
              <div className="flex items-start gap-2.5 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3">
                <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-rose-300">
                    Incorrect
                  </span>
                  <p className="text-sm text-rose-100 line-through decoration-rose-400/70">
                    {item.incorrect}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300">
                    Correct
                  </span>
                  <p className="text-sm font-semibold text-emerald-100">{item.correct}</p>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <p className="text-xs text-white/70">{item.reason}</p>
                {showHindi && (
                  <p className="text-xs text-amber-200/80 font-hindi">{item.hindi}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Recorded Mistakes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-rose-400" />
              Your Personal Mistake Log ({recordedMistakes.length})
            </h3>
            <p className="text-xs text-white/50 mt-1">
              Questions you missed in Practice or Tests appear here so you can retry them.
            </p>
          </div>

          {recordedMistakes.length > 0 && (
            <button
              onClick={() => clearMistakesForTense(tense.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/25 text-xs font-semibold text-rose-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Log
            </button>
          )}
        </div>

        {recordedMistakes.length === 0 ? (
          <div className="rounded-2xl bg-emerald-500/8 border border-emerald-500/20 p-6 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm font-semibold text-emerald-200">
              No mistakes logged for {tense.name} yet!
            </p>
            <p className="text-xs text-white/50">
              Complete the Practice or Test section — any wrong answers will show up here for targeted retry.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recordedMistakes.map((m) => {
              const fb = retryFeedback[m.id];
              return (
                <div
                  key={m.id}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-white">{m.question}</p>
                    {m.retriedCorrectly && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                        Resolved
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs">
                    <span className="text-rose-300">
                      Your answer: <span className="font-semibold">{m.userAnswer}</span>
                    </span>
                    <span className="text-emerald-300">
                      Expected: <span className="font-semibold">{m.correctAnswer}</span>
                    </span>
                  </div>

                  <p className="text-xs text-white/60">{m.explanation}</p>

                  {/* Interactive Retry Input */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={retryInputs[m.id] ?? ''}
                      onChange={(e) =>
                        setRetryInputs((prev) => ({ ...prev, [m.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter')
                          handleRetrySubmit(
                            m.id,
                            m.correctAnswer,
                            m.exerciseType === 'hindi_to_english',
                          );
                      }}
                      placeholder="Type the correct answer to master it..."
                      className="flex-1 px-3 py-2 rounded-xl bg-black/30 border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-indigo-400"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleRetrySubmit(
                          m.id,
                          m.correctAnswer,
                          m.exerciseType === 'hindi_to_english',
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Retry
                    </button>
                  </div>

                  {fb !== undefined && (
                    <p
                      className={`text-xs font-semibold ${
                        fb ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {fb
                        ? 'Spot on! Marked as resolved.'
                        : 'Still slightly off — check the expected answer and try again.'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="flex justify-end">
        <button
          onClick={onCompleteSection}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all"
        >
          Mark Complete & Go to Revision
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

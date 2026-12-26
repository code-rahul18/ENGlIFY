import React, { useState } from 'react';
import { CheckCircle2, Clock, Sparkles, Trophy, X, XCircle } from 'lucide-react';
import { AssessmentResult } from '../../types';
import { SKILL_META } from '../../utils/weeklyTestGenerator';
import { getCefrBadgeColor } from '../../utils/cefrCalculator';
import { ProgressBar } from '../common/ProgressBar';

interface AssessmentReviewModalProps {
  result: AssessmentResult | null;
  onClose: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export const AssessmentReviewModal: React.FC<AssessmentReviewModalProps> = ({
  result,
  onClose,
}) => {
  const [filter, setFilter] = useState<'all' | 'incorrect'>('all');

  if (!result) return null;

  const filteredAnswers =
    filter === 'incorrect' ? result.answers.filter((a) => !a.isCorrect) : result.answers;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-pop-in">
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl bg-[var(--app-surface)] border border-[var(--app-border)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[var(--app-border)]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-purple-500/20 text-purple-200 border border-purple-400/35">
                <Trophy className="w-3 h-3" />
                {result.accuracyPercentage}% Accuracy
              </span>
              <span
                className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${getCefrBadgeColor(
                  result.estimatedCefrLevel
                )}`}
              >
                CEFR {result.estimatedCefrLevel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(result.timeTakenSec)}
              </span>
            </div>
            <h2 className="text-xl font-black text-white">{result.assessmentTitle}</h2>
            <p className="text-xs text-slate-400">
              Completed on {new Date(result.completedAt).toLocaleString()} · +{result.xpEarned} XP
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white transition-colors"
            aria-label="Close review modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Skill Breakdown */}
          {result.skillBreakdown && result.skillBreakdown.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.skillBreakdown.map((sb) => {
                const meta = SKILL_META[sb.skill];
                return (
                  <div
                    key={sb.skill}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-200">{meta?.label ?? sb.label}</span>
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
          )}

          {/* Filter Bar */}
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300">
              Answer Review ({filteredAnswers.length})
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  filter === 'all'
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                    : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                All ({result.answers.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('incorrect')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  filter === 'incorrect'
                    ? 'bg-red-500/20 text-red-200 border-red-400/40'
                    : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                Mistakes ({result.answers.filter((a) => !a.isCorrect).length})
              </button>
            </div>
          </div>

          {/* Question List */}
          {filteredAnswers.length === 0 ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-center space-y-2">
              <Sparkles className="w-7 h-7 text-emerald-400 mx-auto" />
              <div className="text-sm font-bold text-emerald-200">
                Flawless! Zero mistakes in this test.
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAnswers.map((ans, idx) => {
                const isWriting = ans.questionFormat === 'translation_input';
                const selectedText = isWriting
                  ? ans.userTypedAnswer || 'Not answered'
                  : ans.options && ans.selectedOptionIndex >= 0
                  ? ans.options[ans.selectedOptionIndex]
                  : 'Not answered';
                const correctText = isWriting
                  ? ans.expectedAnswerText ?? ''
                  : ans.options && typeof ans.correctOptionIndex === 'number'
                  ? ans.options[ans.correctOptionIndex]
                  : '';

                return (
                  <div
                    key={`${ans.questionId}-${idx}`}
                    className={`p-4 rounded-2xl border space-y-2.5 ${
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
                          <span className="text-[11px] font-semibold text-slate-400">
                            {ans.topicLabel || ans.topicRef}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-white">
                          {ans.prompt || `Question ${idx + 1}`}
                        </p>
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
                      {!ans.isCorrect && correctText && (
                        <div className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                          <span className="text-slate-400">Correct: </span>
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
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

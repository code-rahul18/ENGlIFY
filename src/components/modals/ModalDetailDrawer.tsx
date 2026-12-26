import React, { useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Layers,
  MessageSquare,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { ModalItem } from '../../types/modals.types';
import { getModalCategoryById } from '../../data/modalsData';
import { useModals } from '../../context/ModalsContext';
import { useSpeech } from '../../hooks/useSpeech';
import { getTenseTheme } from '../../utils/tenseTheme';

interface ModalDetailDrawerProps {
  modal: ModalItem | null;
  onClose: () => void;
}

type DetailTab = 'uses' | 'sentences' | 'formulas' | 'quiz';

const SENTENCE_TYPE_BADGE: Record<string, { label: string; classes: string }> = {
  positive: {
    label: 'Positive',
    classes: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
  negative: {
    label: 'Negative',
    classes: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
  },
  question: {
    label: 'Question',
    classes: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
  },
  conversation: {
    label: 'Conversation',
    classes: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
  },
};

export const ModalDetailDrawer: React.FC<ModalDetailDrawerProps> = ({
  modal,
  onClose,
}) => {
  const {
    isModalLearned,
    toggleModalLearned,
    isSentenceBookmarked,
    toggleSentenceBookmark,
    recordQuizAttempt,
  } = useModals();
  const { speak } = useSpeech();

  const [activeTab, setActiveTab] = useState<DetailTab>('uses');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  if (!modal) return null;

  const theme = getTenseTheme(modal.color);
  const learned = isModalLearned(modal.id);

  const handleSelectOption = (questionId: string, option: string, correct: string) => {
    if (selectedAnswers[questionId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }));
    recordQuizAttempt(option === correct);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#0b101d] border border-white/15 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Header */}
        <div
          className={`relative px-6 py-5 border-b border-white/10 bg-gradient-to-br ${theme.heroGlow}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${theme.badge}`}
                >
                  {modal.cefrLevel}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                  {modal.type === 'pure' ? 'Pure Modal' : 'Semi-Modal'}
                </span>
                {modal.strengthLabel && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                    {modal.strengthLabel}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {modal.word}
                </h2>
                <button
                  type="button"
                  onClick={() => speak(modal.word)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-colors"
                  title="Listen pronunciation"
                >
                  <Volume2 className="w-3.5 h-3.5 text-indigo-300" />
                  Speak
                </button>
                <span className="text-xs text-white/55 font-mono">
                  ({modal.pastOrNegativeForm})
                </span>
              </div>

              <p className="text-sm text-white/85 leading-relaxed">{modal.meaning}</p>
              <p className="text-sm text-amber-200/90 font-hindi">{modal.hindiMeaning}</p>

              {/* Category badges */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {modal.categories.map((catId) => {
                  const cat = getModalCategoryById(catId);
                  if (!cat) return null;
                  return (
                    <span
                      key={catId}
                      className="text-[11px] px-2.5 py-0.5 rounded-lg bg-white/[0.07] text-white/75 border border-white/10"
                    >
                      {cat.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleModalLearned(modal.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  learned
                    ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/45'
                    : 'bg-white/10 text-white/80 border-white/15 hover:bg-white/15'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {learned ? 'Learned' : 'Mark Learned'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal detail"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub-navigation Tabs */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto scrollbar-hide">
            {(
              [
                { id: 'uses', label: `Meaning & Uses (${modal.uses.length})`, icon: BookOpen },
                { id: 'sentences', label: `Sentences (${modal.sentences.length})`, icon: MessageSquare },
                { id: 'formulas', label: 'Formulas & Mistakes', icon: Layers },
                { id: 'quiz', label: `Quick Quiz (${modal.quiz.length})`, icon: HelpCircle },
              ] as { id: DetailTab; label: string; icon: React.ElementType }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                    isActive
                      ? 'bg-white text-slate-900 border-white shadow-lg'
                      : 'bg-white/10 text-white/75 border-white/10 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'uses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modal.uses.map((useItem, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white">{useItem.title}</h4>
                      <p className="text-xs text-amber-200/80 font-hindi">{useItem.hindiTitle}</p>
                    </div>
                    {useItem.tone && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 shrink-0">
                        {useItem.tone}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed">{useItem.explanation}</p>

                  <div className="rounded-xl bg-[#070a12]/80 border border-white/10 p-3 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-emerald-200">{useItem.example}</p>
                      <button
                        type="button"
                        onClick={() => speak(useItem.example)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 shrink-0"
                        title="Listen example"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-white/60 font-hindi">{useItem.exampleHindi}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sentences' && (
            <div className="space-y-3">
              {modal.sentences.map((sent) => {
                const badgeMeta = SENTENCE_TYPE_BADGE[sent.type] ?? SENTENCE_TYPE_BADGE.positive;
                const saved = isSentenceBookmarked(sent.id);
                return (
                  <div
                    key={sent.id}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.06] transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${badgeMeta.classes}`}
                        >
                          {badgeMeta.label}
                        </span>
                        <span className="text-[11px] text-white/50">• {sent.situation}</span>
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-white">
                        {sent.english}
                      </p>
                      <p className="text-xs sm:text-sm text-white/65 font-hindi">{sent.hindi}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => speak(sent.english)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/35 text-indigo-200 border border-indigo-400/30 text-xs font-semibold transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Listen
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSentenceBookmark(sent.id)}
                        className={`p-2 rounded-xl border transition-colors ${
                          saved
                            ? 'bg-amber-500/25 text-amber-200 border-amber-400/40'
                            : 'bg-white/5 text-white/55 border-white/10 hover:text-white'
                        }`}
                        title={saved ? 'Remove bookmark' : 'Bookmark sentence'}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'formulas' && (
            <div className="space-y-6">
              {/* Grammar Formulas */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Positive Formula
                  </p>
                  <p className="text-sm font-mono font-semibold text-white">
                    {modal.formula.positive}
                  </p>
                </div>
                <div className="rounded-2xl bg-rose-500/10 border border-rose-400/30 p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    Negative Formula
                  </p>
                  <p className="text-sm font-mono font-semibold text-white">
                    {modal.formula.negative}
                  </p>
                </div>
                <div className="rounded-2xl bg-sky-500/10 border border-sky-400/30 p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Question Formula
                  </p>
                  <p className="text-sm font-mono font-semibold text-white">
                    {modal.formula.question}
                  </p>
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Common Mistakes to Avoid
                </div>
                {modal.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-rose-500/10 border border-rose-400/25 px-3 py-2">
                        <span className="text-[10px] font-bold uppercase text-rose-300">
                          Wrong
                        </span>
                        <p className="text-sm text-rose-100 line-through decoration-rose-400/70">
                          {m.wrong}
                        </p>
                      </div>
                      <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-3 py-2">
                        <span className="text-[10px] font-bold uppercase text-emerald-300">
                          Correct
                        </span>
                        <p className="text-sm font-semibold text-emerald-100">{m.right}</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/65">
                      <span className="font-semibold text-white/85">Rule:</span> {m.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-4">
              {modal.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const isAnswered = Boolean(chosen);
                const isCorrect = chosen === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-white">
                        Q{qIdx + 1}. {q.prompt}
                      </p>
                    </div>
                    {q.hindiHint && (
                      <p className="text-xs text-amber-200/75 font-hindi">Hint: {q.hindiHint}</p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => {
                        const isThisChosen = chosen === opt;
                        const isThisCorrect = opt === q.correctAnswer;
                        let btnStyle =
                          'bg-white/[0.05] hover:bg-white/[0.1] border-white/15 text-white/85';
                        if (isAnswered) {
                          if (isThisCorrect) {
                            btnStyle =
                              'bg-emerald-500/25 border-emerald-400/60 text-emerald-100 font-bold';
                          } else if (isThisChosen) {
                            btnStyle = 'bg-rose-500/25 border-rose-400/60 text-rose-100';
                          } else {
                            btnStyle = 'bg-white/[0.03] border-white/10 text-white/45';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(q.id, opt, q.correctAnswer)}
                            className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-xl px-4 py-3 text-xs border ${
                          isCorrect
                            ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-100'
                            : 'bg-rose-500/15 border-rose-400/30 text-rose-100'
                        }`}
                      >
                        <p className="font-bold mb-0.5">
                          {isCorrect ? 'Correct!' : `Correct answer: ${q.correctAnswer}`}
                        </p>
                        <p className="text-white/80">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-white/10 bg-[#080c16] flex items-center justify-between text-xs text-white/55">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            Golden Rule: Pure modals are always followed by V1 (base verb).
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

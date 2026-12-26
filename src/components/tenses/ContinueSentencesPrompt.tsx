import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Languages, PenLine, Sparkles, X } from 'lucide-react';
import { useTenses } from '../../context/TensesContext';
import { ALL_TENSES } from '../../data/tensesData';

const PROMPT_DISMISSED_KEY = 'englify_continue_sentences_prompt_v1';

export const ContinueSentencesPrompt: React.FC = () => {
  const { lastSentenceSession } = useTenses();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!lastSentenceSession) return;
    if (sessionStorage.getItem(PROMPT_DISMISSED_KEY) === '1') return;

    // If user already landed directly inside a tense learning page, don't block them
    if (location.pathname.startsWith('/tenses/')) {
      sessionStorage.setItem(PROMPT_DISMISSED_KEY, '1');
      return;
    }

    setOpen(true);
  }, [lastSentenceSession, location.pathname]);

  const targetMeta = useMemo(() => {
    if (!lastSentenceSession) return null;
    const isFinishedCurrent =
      lastSentenceSession.totalCount > 0 &&
      lastSentenceSession.nextIndex >= lastSentenceSession.totalCount;

    if (!isFinishedCurrent) {
      return {
        tenseId: lastSentenceSession.tenseId,
        tenseName: lastSentenceSession.tenseName,
        hindiName: lastSentenceSession.hindiName,
        sentenceNumber: lastSentenceSession.nextIndex + 1,
        totalCount: lastSentenceSession.totalCount,
        completedCount: lastSentenceSession.completedCount,
        finishedLast: false,
      };
    }

    const idx = ALL_TENSES.findIndex((t) => t.id === lastSentenceSession.tenseId);
    const nextTense = ALL_TENSES[(idx + 1) % ALL_TENSES.length];
    return {
      tenseId: nextTense.id,
      tenseName: nextTense.name,
      hindiName: nextTense.hindiName,
      sentenceNumber: 1,
      totalCount: lastSentenceSession.totalCount,
      completedCount: lastSentenceSession.completedCount,
      finishedLast: true,
      prevTenseName: lastSentenceSession.tenseName,
    };
  }, [lastSentenceSession]);

  if (!open || !targetMeta) return null;

  const dismiss = () => {
    sessionStorage.setItem(PROMPT_DISMISSED_KEY, '1');
    setOpen(false);
  };

  const handleContinue = () => {
    sessionStorage.setItem(PROMPT_DISMISSED_KEY, '1');
    setOpen(false);
    navigate(`/tenses/${targetMeta.tenseId}?section=sentences&resume=1`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="continue-sentences-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-[var(--app-surface)] border border-[var(--app-border)] shadow-2xl p-6 space-y-5 relative">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close prompt"
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/25 to-orange-500/25 border border-amber-400/40 flex items-center justify-center shrink-0">
            <PenLine className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
              <Sparkles className="w-3 h-3" /> Welcome Back
            </span>
            <h2
              id="continue-sentences-title"
              className="text-lg sm:text-xl font-black text-white leading-tight"
            >
              Do you continue making new sentences?
            </h2>
          </div>
        </div>

        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
          {targetMeta.finishedLast ? (
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              You finished <strong className="text-emerald-300">{targetMeta.prevTenseName}</strong>! Ready to continue making new Hindi → English sentences in{' '}
              <strong className="text-white">{targetMeta.tenseName}</strong>?
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Last time you left off at{' '}
              <strong className="text-white">{targetMeta.tenseName}</strong> —{' '}
              <span className="text-cyan-300 font-bold">
                Sentence {targetMeta.sentenceNumber} of {targetMeta.totalCount}
              </span>{' '}
              ({targetMeta.completedCount} practiced).
            </p>
          )}
          <p className="text-xs text-orange-200/85 font-hindi flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 shrink-0" />
            क्या आप वहीं से नए हिंदी से अंग्रेज़ी वाक्य बनाना जारी रखना चाहते हैं?
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={dismiss}
            className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs sm:text-sm font-bold text-slate-300 transition-colors"
          >
            Not Now
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-110 text-xs sm:text-sm font-extrabold text-[#ffffff] shadow-lg transition-all"
          >
            Yes, Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

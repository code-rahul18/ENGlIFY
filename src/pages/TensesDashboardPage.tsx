import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Table2,
  BookOpen,
  PenLine,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_TENSES, TenseCategory } from '../data/tensesData';
import { getHindiSentencesForTense } from '../data/tenseHindiSentences';
import { useTenses } from '../context/TensesContext';
import { useAdmin } from '../context/AdminContext';
import { BookPage } from '../components/common/BookPage';

const CHAPTER_FILTERS: {
  id: 'all' | TenseCategory;
  label: string;
  hindi: string;
}[] = [
  { id: 'all', label: 'All 12 Tenses', hindi: 'सभी 12 टेंस (All Tenses)' },
  { id: 'present', label: 'Present Tenses', hindi: 'प्रेज़ेंट टेंस (अभी की बात)' },
  { id: 'past', label: 'Past Tenses', hindi: 'पास्ट टेंस (बीती हुई बात)' },
  { id: 'future', label: 'Future Tenses', hindi: 'फ्यूचर टेंस (आने वाले कल की बात)' },
];

const CATEGORY_LABEL: Record<TenseCategory, { title: string; hindi: string }> = {
  present: { title: 'Chapter 1 · Present Tenses', hindi: 'प्रेज़ेंट टेंस' },
  past: { title: 'Chapter 2 · Past Tenses', hindi: 'पास्ट टेंस' },
  future: { title: 'Chapter 3 · Future Tenses', hindi: 'फ्यूचर टेंस' },
};

export const TensesDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    overallStats,
    getTenseProgress,
    getTenseSentenceProgress,
    lastSentenceSession,
  } = useTenses();
  const { cms } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState<'all' | TenseCategory>('all');
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const visibleTenses =
    selectedCategory === 'all'
      ? ALL_TENSES
      : ALL_TENSES.filter((t) => t.category === selectedCategory);

  const activeFilterMeta =
    CHAPTER_FILTERS.find((c) => c.id === selectedCategory) ?? CHAPTER_FILTERS[0];

  return (
    <div className="w-full py-2 animate-fade-up">
      <BookPage
        variant="maplitho"
        maxWidthClass="max-w-5xl"
        runningBookTitle="ENGLIFY · ENGLISH TENSES GRAMMAR BOOK"
        chapterLabel={`Grammar Handbook · ${overallStats.totalTensesCompleted}/12 Mastered`}
        title={activeFilterMeta.label}
        hindiTitle={activeFilterMeta.hindi}
        subtitle="Study all 12 English tenses like a classic grammar textbook — rules, Hindi explanations, formulas, examples & practice."
        pageNumber={1}
        totalPages={1}
        headerActions={
          <button
            type="button"
            onClick={() => setShowCheatSheet(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#9a3412] transition-all shadow-sm"
          >
            <Table2 className="w-3.5 h-3.5" />
            12-Tense Formula Chart
          </button>
        }
      >
        {/* Chapter Tabs inside the Maplitho Book */}
        <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
          {CHAPTER_FILTERS.map((tab) => {
            const active = tab.id === selectedCategory;
            const count =
              tab.id === 'all'
                ? ALL_TENSES.length
                : ALL_TENSES.filter((t) => t.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  active
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                    : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Resume Sentence-Making Banner */}
        {lastSentenceSession && (
          <div className="rounded-xl bg-[#f2e8d0] border border-[#9a3412]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                <Sparkles className="w-3.5 h-3.5" />
                Continue Making New Sentences
              </div>
              <p className="font-serif text-sm sm:text-base font-bold text-[#1f1912]">
                {lastSentenceSession.tenseName} ·{' '}
                <span className="text-[#0f5257]">
                  Sentence {Math.min(lastSentenceSession.nextIndex + 1, Math.max(1, lastSentenceSession.totalCount))} of {lastSentenceSession.totalCount}
                </span>
              </p>
              <p className="text-xs text-[#5c4e3d] font-hindi">
                {lastSentenceSession.completedCount} वाक्य अभ्यास किए गए · जहाँ छोड़ा था वहीं से जारी रखें
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate(`/tenses/${lastSentenceSession.tenseId}?section=sentences&resume=1`)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold shrink-0 shadow-sm transition-colors"
            >
              <PenLine className="w-3.5 h-3.5" />
              Continue Making Sentences
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Printed Book Table of Contents / Tenses List */}
        <div className="divide-y divide-[#705634]/15">
          {visibleTenses.map((tense, idx) => {
            const prog = getTenseProgress(tense.id);
            const sentProg = getTenseSentenceProgress(tense.id);
            const sentencePool = getHindiSentencesForTense(tense, cms.customTenseSentences);
            const catMeta = CATEGORY_LABEL[tense.category];
            const firstExample = tense.positives[0];

            return (
              <div
                key={tense.id}
                onClick={() => navigate(`/tenses/${tense.id}`)}
                className="group py-5 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/65 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#7a6b58]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a3412]">
                        {catMeta.title}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] text-[10px] font-bold">
                        {tense.cefrLevel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#9a3412]/10 border border-[#9a3412]/25 text-[#9a3412] text-[10px] font-bold">
                        {sentProg.attemptedIds.length}/{sentencePool.length} Hindi Sentences
                      </span>
                      {prog.status === 'completed' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/30">
                          <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                          Mastered
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                        {tense.name}
                      </h2>
                      <span className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold">
                        ({tense.hindiName})
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap pt-0.5">
                      <span className="inline-block font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#f2e8d0] border border-[#cbb793] text-[#1f1912]">
                        {tense.formula.positive}
                      </span>
                      <span className="text-xs text-[#5c4e3d]">
                        Helping Verb:{' '}
                        <strong className="text-[#0f5257]">
                          {tense.helpingVerbs.map((h) => h.verb).join(', ')}
                        </strong>
                      </span>
                    </div>

                    {firstExample && (
                      <p className="font-serif italic text-xs sm:text-sm text-[#4e4234] pt-0.5">
                        e.g. “{firstExample.english}”{' '}
                        <span className="not-italic font-hindi text-[#7a6b58] ml-1">
                          — {firstExample.hindi}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between gap-2">
                    <span className="text-xs font-bold text-[#5c4e3d]">
                      {prog.completionPercent}% studied
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/tenses/${tense.id}?section=sentences&resume=1`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] text-xs font-bold transition-colors"
                      >
                        <PenLine className="w-3.5 h-3.5" />
                        Make Sentences
                      </button>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                        <BookOpen className="w-3.5 h-3.5" />
                        Lesson
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </BookPage>

      {/* 12-Tense Formula Cheat Sheet Modal on Maplitho Paper */}
      {showCheatSheet && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCheatSheet(false)}
        >
          <div
            className="animate-pop-in w-full max-w-5xl max-h-[86vh] overflow-hidden maplitho-book-sheet flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1f1912]">
                  12-Tense Complete Formula Chart
                </h3>
                <p className="text-xs text-[#5c4e3d]">
                  Tap any row to open its full book lesson
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCheatSheet(false)}
                className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-auto p-5 sm:p-6">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                    <th className="py-2.5 px-3">Tense</th>
                    <th className="py-2.5 px-3">Helping Verb</th>
                    <th className="py-2.5 px-3">Positive Formula</th>
                    <th className="py-2.5 px-3">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#705634]/15">
                  {ALL_TENSES.map((t) => (
                    <tr
                      key={t.id}
                      onClick={() => {
                        setShowCheatSheet(false);
                        navigate(`/tenses/${t.id}`);
                      }}
                      className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                    >
                      <td className="py-3.5 px-3 align-top">
                        <p className="font-serif font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                          {t.name}
                        </p>
                        <p className="text-[11px] text-[#8c3b14] font-hindi">
                          {t.hindiName}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 align-top text-[#0f5257] font-bold">
                        {t.helpingVerbs.map((hv) => hv.verb).join(', ')}
                      </td>
                      <td className="py-3.5 px-3 align-top font-mono text-xs text-[#1f1912]">
                        {t.formula.positive}
                      </td>
                      <td className="py-3.5 px-3 align-top font-serif italic text-[#3f3528]">
                        “{t.positives[0]?.english}”
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

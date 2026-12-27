import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Table2,
  BookOpen,
  PenLine,
  Sparkles,
  Layers,
  Clock,
  Calendar,
  FastForward,
  X,
} from 'lucide-react';
import { ALL_TENSES, TenseCategory } from '../data/tensesData';
import { useTenses } from '../context/TensesContext';
import { BookPage } from '../components/common/BookPage';
import { TopTabBar, TopTabItem } from '../components/common/TopTabBar';

const CHAPTER_FILTERS: {
  id: 'all' | TenseCategory;
  label: string;
  hindi: string;
  icon: React.ReactNode;
}[] = [
  { id: 'all', label: 'All 12 Tenses', hindi: 'सभी 12 टेंस', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'present', label: 'Present Tenses', hindi: 'प्रेज़ेंट टेंस', icon: <Clock className="w-3.5 h-3.5" /> },
  { id: 'past', label: 'Past Tenses', hindi: 'पास्ट टेंस', icon: <Calendar className="w-3.5 h-3.5" /> },
  { id: 'future', label: 'Future Tenses', hindi: 'फ्यूचर टेंस', icon: <FastForward className="w-3.5 h-3.5" /> },
];

export const TensesDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    overallStats,
    getTenseProgress,
    lastSentenceSession,
  } = useTenses();
  const [selectedCategory, setSelectedCategory] = useState<'all' | TenseCategory>('all');
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const visibleTenses =
    selectedCategory === 'all'
      ? ALL_TENSES
      : ALL_TENSES.filter((t) => t.category === selectedCategory);

  const activeFilterMeta =
    CHAPTER_FILTERS.find((c) => c.id === selectedCategory) ?? CHAPTER_FILTERS[0];

  const topTabs: TopTabItem[] = CHAPTER_FILTERS.map((tab) => ({
    id: tab.id,
    label: tab.label,
    icon: tab.icon,
    badge:
      tab.id === 'all'
        ? ALL_TENSES.length
        : ALL_TENSES.filter((t) => t.category === tab.id).length,
  }));

  return (
    <div className="w-full space-y-5 py-2">
      {/* Top Category Switcher Bar */}
      <TopTabBar
        items={topTabs}
        activeId={selectedCategory}
        onChange={(id) => setSelectedCategory(id as 'all' | TenseCategory)}
        maxWidthClass="max-w-5xl"
        wrap
      />

      <BookPage
        variant="maplitho"
        maxWidthClass="max-w-5xl"
        chapterLabel={`Tenses Grammar · ${overallStats.totalTensesCompleted}/12 Mastered`}
        title={activeFilterMeta.label}
        hindiTitle={activeFilterMeta.hindi}
        headerActions={
          <button
            type="button"
            onClick={() => setShowCheatSheet(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#9a3412] transition-all shadow-sm"
          >
            <Table2 className="w-3.5 h-3.5" />
            12-Tense Chart
          </button>
        }
      >
        {/* Resume Sentence-Making Banner (compact) */}
        {lastSentenceSession && (
          <div className="rounded-xl bg-[#f2e8d0] border border-[#9a3412]/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                <Sparkles className="w-3.5 h-3.5" />
                Resume Practice
              </div>
              <p className="font-serif text-sm sm:text-base font-bold text-[#1f1912]">
                {lastSentenceSession.tenseName} ·{' '}
                <span className="text-[#0f5257]">
                  Sentence {Math.min(lastSentenceSession.nextIndex + 1, Math.max(1, lastSentenceSession.totalCount))} of {lastSentenceSession.totalCount}
                </span>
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
              Continue
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Clean Tenses List */}
        <div className="divide-y divide-[#705634]/15">
          {visibleTenses.map((tense, idx) => {
            const prog = getTenseProgress(tense.id);
            const firstExample = tense.positives[0];

            return (
              <div
                key={tense.id}
                onClick={() => navigate(`/tenses/${tense.id}`)}
                className="group py-4 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/65 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#7a6b58]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                        {tense.name}
                      </h2>
                      <span className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold">
                        ({tense.hindiName})
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] text-[10px] font-bold">
                        {tense.cefrLevel}
                      </span>
                      {prog.status === 'completed' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/30">
                          <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                          Mastered
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="inline-block font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-[#f2e8d0] border border-[#cbb793] text-[#1f1912]">
                        {tense.formula.positive}
                      </span>
                      <span className="text-xs text-[#5c4e3d]">
                        HV:{' '}
                        <strong className="text-[#0f5257]">
                          {tense.helpingVerbs.map((h) => h.verb).join(', ')}
                        </strong>
                      </span>
                    </div>

                    {firstExample && (
                      <p className="font-serif italic text-xs sm:text-sm text-[#4e4234]">
                        “{firstExample.english}”{' '}
                        <span className="not-italic font-hindi text-[#7a6b58] ml-1">
                          — {firstExample.hindi}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tenses/${tense.id}?section=sentences&resume=1`);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] text-xs font-bold transition-colors"
                    >
                      <PenLine className="w-3.5 h-3.5" />
                      Sentences
                    </button>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                      <BookOpen className="w-3.5 h-3.5" />
                      Open
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </BookPage>

      {/* 12-Tense Formula Cheat Sheet Modal */}
      {showCheatSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="12-Tense Formula Chart"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCheatSheet(false)}
        >
          <div
            className="animate-pop-in w-full max-w-5xl max-h-[86vh] overflow-hidden maplitho-book-sheet flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1f1912]">
                  12-Tense Formula Chart
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close chart"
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

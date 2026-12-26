import React, { useState } from 'react';
import { X, Volume2, Bookmark, AlertCircle, Star, ChevronRight, MessageCircle, Layers, BookOpen, Clock } from 'lucide-react';
import { WordItem } from '../../types/vocabulary.types';
import { VerbFormsTable } from './VerbFormsTable';
import { TensePracticeSection } from './TensePracticeSection';

interface WordDetailModalProps {
  word: WordItem | null;
  onClose: () => void;
  onToggleSave: (wordId: string) => void;
  onToggleDifficult: (wordId: string) => void;
  onMarkMastered: (wordId: string) => void;
}

type TabId = 'overview' | 'verbforms' | 'examples' | 'tenses';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'overview',  label: 'Overview',   icon: <BookOpen size={14} /> },
  { id: 'verbforms', label: 'Verb Forms', icon: <Layers size={14} /> },
  { id: 'examples',  label: 'Usage',      icon: <MessageCircle size={14} /> },
  { id: 'tenses',    label: '12 Tenses',  icon: <Clock size={14} /> },
];

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  word, onClose, onToggleSave, onToggleDifficult, onMarkMastered,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  if (!word) return null;

  const availableTabs = TABS.filter((t) => {
    if (t.id === 'verbforms') return !!word.verbForms;
    if (t.id === 'tenses') return !!(word.tenseExamples && word.tenseExamples.length > 0);
    return true;
  });

  const speakWord = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      className="theme-book-scope fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Maplitho Paper Book Modal Panel */}
      <div
        className="relative w-full sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] maplitho-book-sheet
                   rounded-t-2xl sm:rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-[#705634]/20 bg-[#f2e8d0]/65">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1912]">
                  {word.word}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] font-bold">
                  {word.cefrLevel}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-[#fbf5e6] border border-[#cbb793] text-[#5c4e3d] font-bold capitalize">
                  {word.partOfSpeech.replace('_', ' ')}
                </span>
                {word.isDifficult && (
                  <span className="text-xs px-2 py-0.5 rounded bg-[#9a3412]/12 text-[#9a3412] border border-[#9a3412]/30 font-bold">
                    ⚠ Difficult
                  </span>
                )}
                {word.isMastered && (
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-700/15 text-emerald-900 border border-emerald-700/30 font-bold">
                    ✓ Mastered
                  </span>
                )}
              </div>

              {/* Hindi quick info */}
              <div className="flex items-center gap-2.5 mt-2 flex-wrap">
                <span className="text-sm sm:text-base text-[#8c3b14] font-hindi font-bold">
                  {word.hindiMeaning}
                </span>
                <span className="text-[#bba681]">·</span>
                <span className="text-sm text-[#5c4e3d] font-hindi">
                  ({word.hindiPronunciation})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={speakWord}
                className="w-9 h-9 rounded-xl bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#0f5257] flex items-center justify-center transition-colors"
                title="Listen to pronunciation"
              >
                <Volume2 size={16} />
              </button>
              <button
                type="button"
                onClick={() => onToggleSave(word.id)}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                  word.isSaved
                    ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                    : 'bg-[#fbf5e6] hover:bg-[#e8dac0] border-[#cbb793] text-[#5c4e3d]'
                }`}
                title={word.isSaved ? 'Unsave' : 'Save word'}
              >
                <Bookmark size={16} fill={word.isSaved ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Quick action row */}
          <div className="flex gap-2 mt-4">
            <button
              type="button"
              onClick={() => onToggleDifficult(word.id)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold border transition-colors ${
                word.isDifficult
                  ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                  : 'bg-[#fbf5e6] hover:bg-[#e8dac0] text-[#5c4e3d] border-[#cbb793]'
              }`}
            >
              <AlertCircle size={12} />
              {word.isDifficult ? 'Marked Difficult' : 'Mark Difficult'}
            </button>
            <button
              type="button"
              onClick={() => onMarkMastered(word.id)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold border transition-colors ${
                word.isMastered
                  ? 'bg-emerald-700 text-[#fbf5e6] border-emerald-800'
                  : 'bg-[#fbf5e6] hover:bg-[#e8dac0] text-[#5c4e3d] border-[#cbb793]'
              }`}
            >
              <Star size={12} fill={word.isMastered ? 'currentColor' : 'none'} />
              {word.isMastered ? 'Mastered ✓' : 'Mark as Mastered'}
            </button>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="flex-shrink-0 px-6 pt-3 border-b border-[#705634]/20 bg-[#f2e8d0]/40">
          <div className="flex gap-1.5 overflow-x-auto pb-3 scrollbar-hide">
            {availableTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg font-bold border whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                    : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Scrollable Body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-[#1f1912]">

          {/* ─ OVERVIEW TAB ─ */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-1.5">
                  Definition
                </h4>
                <p className="font-serif text-base text-[#1f1912] leading-relaxed font-medium">
                  {word.englishDefinition}
                </p>
                {word.detailedDefinition && (
                  <p className="text-[#4e4234] text-sm leading-relaxed mt-2">
                    {word.detailedDefinition}
                  </p>
                )}
              </div>

              {word.usageNotes && (
                <div className="p-4 rounded-xl bg-[#f2e8d0] border border-[#cbb793]">
                  <p className="text-xs text-[#9a3412] font-extrabold mb-1">
                    💡 When to use this word
                  </p>
                  <p className="text-[#3f3528] text-sm leading-relaxed">{word.usageNotes}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {word.synonyms.length > 0 && (
                  <div>
                    <h4 className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-widest mb-2">
                      Synonyms
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {word.synonyms.map((s) => (
                        <span
                          key={s}
                          className="text-xs bg-emerald-700/10 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-700/25 font-semibold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {word.antonyms.length > 0 && (
                  <div>
                    <h4 className="text-[11px] font-extrabold text-red-800 uppercase tracking-widest mb-2">
                      Antonyms
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {word.antonyms.map((a) => (
                        <span
                          key={a}
                          className="text-xs bg-red-700/10 text-red-900 px-2.5 py-1 rounded-lg border border-red-700/25 font-semibold"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-2">
                  Quick Examples
                </h4>
                <div className="space-y-2">
                  {word.examples.slice(0, 2).map((ex, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#f2e8d0]/75 rounded-xl border border-[#cbb793]"
                    >
                      <p className="font-serif text-[#1f1912] text-sm font-medium">{ex.english}</p>
                      <p className="text-[#8c3b14] font-hindi text-xs mt-1">{ex.hindi}</p>
                    </div>
                  ))}
                </div>
                {word.examples.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('examples')}
                    className="flex items-center gap-1 text-xs font-bold text-[#9a3412] hover:underline mt-2"
                  >
                    See all examples <ChevronRight size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ─ VERB FORMS TAB ─ */}
          {activeTab === 'verbforms' && word.verbForms && (
            <VerbFormsTable verbForms={word.verbForms} />
          )}

          {/* ─ EXAMPLES & USAGE TAB ─ */}
          {activeTab === 'examples' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-3">
                  Example Sentences
                </h4>
                <div className="space-y-3">
                  {word.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="p-4 bg-[#f2e8d0]/75 rounded-xl border border-[#cbb793]"
                    >
                      <div className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#9a3412]/12 border border-[#9a3412]/30 text-[#9a3412] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-serif text-[#1f1912] leading-relaxed font-medium">
                            {ex.english}
                          </p>
                          <p className="text-[#8c3b14] font-hindi text-sm mt-1">{ex.hindi}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {word.collocations && word.collocations.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-3">
                    Common Collocations
                  </h4>
                  <div className="space-y-2">
                    {word.collocations.map((col, i) => (
                      <div
                        key={i}
                        className="p-3 bg-[#f3ead3] border border-[#cbb793] rounded-xl"
                      >
                        <div className="flex items-start gap-2 flex-wrap">
                          <span className="text-[#9a3412] font-bold text-sm flex-shrink-0">
                            “{col.phrase}”
                          </span>
                          <span className="text-[#5c4e3d] text-sm">— {col.meaning}</span>
                        </div>
                        <p className="font-serif text-[#3f3528] text-xs mt-1 italic">
                          “{col.example}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {word.vocabCommonMistakes && word.vocabCommonMistakes.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-3">
                    ❌ Common Mistakes
                  </h4>
                  <div className="space-y-3">
                    {word.vocabCommonMistakes.map((m, i) => (
                      <div
                        key={i}
                        className="p-4 bg-[#f3ead3] border border-[#cbb793] rounded-xl space-y-2"
                      >
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-red-800 line-through">{m.incorrect}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-emerald-800 font-bold">✓ {m.correct}</span>
                        </div>
                        <p className="text-[#4e4234] text-xs border-t border-[#cbb793] pt-2">
                          {m.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {word.realConversations && word.realConversations.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-extrabold text-[#7a6b58] uppercase tracking-widest mb-3">
                    💬 Real Conversations
                  </h4>
                  <div className="space-y-4">
                    {word.realConversations.map((conv, ci) => (
                      <div
                        key={ci}
                        className="border border-[#cbb793] rounded-xl overflow-hidden bg-[#fbf5e6]"
                      >
                        <div className="bg-[#f2e8d0] px-4 py-2 border-b border-[#cbb793]">
                          <span className="text-xs font-bold text-[#4e4234]">
                            📍 {conv.situation}
                          </span>
                        </div>
                        <div className="p-4 space-y-3">
                          {conv.dialogue.map((line, li) => (
                            <div
                              key={li}
                              className={`flex gap-3 ${li % 2 === 0 ? '' : 'flex-row-reverse'}`}
                            >
                              <div
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border ${
                                  li % 2 === 0
                                    ? 'bg-[#0f5257]/12 text-[#0f5257] border-[#0f5257]/30'
                                    : 'bg-[#9a3412]/12 text-[#9a3412] border-[#9a3412]/30'
                                }`}
                              >
                                {line.speaker.charAt(0)}
                              </div>
                              <div className={`flex-1 max-w-[80%] ${li % 2 !== 0 ? 'text-right' : ''}`}>
                                <p
                                  className={`text-xs font-bold mb-1 ${
                                    li % 2 === 0 ? 'text-[#0f5257]' : 'text-[#9a3412]'
                                  }`}
                                >
                                  {line.speaker}
                                </p>
                                <div
                                  className={`inline-block px-3 py-2 rounded-xl text-sm text-[#1f1912] leading-relaxed border ${
                                    li % 2 === 0
                                      ? 'bg-[#f2e8d0] border-[#cbb793]'
                                      : 'bg-[#f3ead3] border-[#cbb793]'
                                  }`}
                                >
                                  {line.line}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─ 12 TENSES TAB ─ */}
          {activeTab === 'tenses' && word.tenseExamples && (
            <TensePracticeSection tenses={word.tenseExamples} />
          )}
        </div>

        {/* ── Footer ── */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-[#705634]/20 bg-[#f2e8d0]/70">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onMarkMastered(word.id)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                word.isMastered
                  ? 'bg-emerald-700/15 text-emerald-900 border-emerald-700/40'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-[#fbf5e6] border-emerald-800 shadow-sm'
              }`}
            >
              {word.isMastered ? '✓ Mastered' : 'Got It! Mark Mastered →'}
            </button>
            <button
              type="button"
              onClick={() => onToggleDifficult(word.id)}
              className="px-4 py-2.5 rounded-xl text-sm font-bold text-[#9a3412] bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] transition-colors"
            >
              {word.isDifficult ? 'Unmark' : 'Difficult'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

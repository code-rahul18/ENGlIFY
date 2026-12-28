import React, { useMemo, useState } from 'react';
import { Bookmark, Printer, Volume2, X } from 'lucide-react';
import { WordItem } from '../../types/vocabulary.types';
import { VerbFormEntry } from '../../data/verbFormsData';

interface VocabCheatSheetModalProps {
  open: boolean;
  initialTab?: 'words' | 'verbs';
  words: WordItem[];
  verbForms: VerbFormEntry[];
  onClose: () => void;
  onSelectWord: (word: WordItem) => void;
  onSpeak: (text: string, rate?: number) => void;
}

export const VocabCheatSheetModal: React.FC<VocabCheatSheetModalProps> = ({
  open,
  initialTab = 'words',
  words,
  verbForms,
  onClose,
  onSelectWord,
  onSpeak,
}) => {
  const [tab, setTab] = useState<'words' | 'verbs'>(initialTab);
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  React.useEffect(() => {
    if (open) {
      setTab(initialTab);
      setQuery('');
      setSavedOnly(false);
    }
  }, [open, initialTab]);

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      if (savedOnly && !w.isSaved && !w.isMastered) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.hindiMeaning.toLowerCase().includes(q) ||
        w.englishDefinition.toLowerCase().includes(q)
      );
    });
  }, [words, query, savedOnly]);

  const filteredVerbs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return verbForms;
    return verbForms.filter(
      (v) =>
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.ving.toLowerCase().includes(q) ||
        v.hindiMeaning.toLowerCase().includes(q),
    );
  }, [verbForms, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vocabulary Complete Cheat Sheet"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-5xl max-h-[86vh] overflow-hidden maplitho-book-sheet flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1f1912]">
              {tab === 'verbs'
                ? `All ${verbForms.length} Verb Forms Cheat Sheet`
                : `All ${words.length} Vocabulary Words Cheat Sheet`}
            </h3>
            <p className="text-xs text-[#5c4e3d]">
              {tab === 'verbs'
                ? 'Tap any row to hear V1, V2, V3 & V-ing pronunciation'
                : 'Tap any row to open full word details'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap print-hide">
            {tab === 'words' && (
              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  savedOnly
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                    : 'bg-[#fbf5e6] text-[#5c4e3d] border-[#cbb793] hover:bg-[#e8dac0]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={savedOnly ? 'currentColor' : 'none'} />
                Saved Only
              </button>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-xs font-bold text-[#0f5257] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>

            <div className="inline-flex rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-0.5">
              <button
                type="button"
                onClick={() => setTab('words')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  tab === 'words'
                    ? 'bg-[#9a3412] text-[#fbf5e6]'
                    : 'text-[#5c4e3d] hover:text-[#1f1912]'
                }`}
              >
                Words ({words.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('verbs')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  tab === 'verbs'
                    ? 'bg-[#0f5257] text-[#fbf5e6]'
                    : 'text-[#5c4e3d] hover:text-[#1f1912]'
                }`}
              >
                Verbs V1–V3 ({verbForms.length})
              </button>
            </div>

            <button
              type="button"
              aria-label="Close cheat sheet"
              onClick={onClose}
              className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 pt-4 print-hide">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab === 'verbs'
                ? 'Quick filter verb (go, went, जाना)...'
                : 'Quick filter word or Hindi meaning...'
            }
            className="w-full px-3.5 py-2 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm text-[#1f1912] placeholder:text-[#7a6b58] focus:outline-none focus:border-[#9a3412]"
          />
        </div>

        <div className="overflow-auto p-5 sm:p-6">
          {tab === 'words' ? (
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Word</th>
                  <th className="py-2.5 px-3">Hindi Meaning</th>
                  <th className="py-2.5 px-3">Meaning</th>
                  <th className="py-2.5 px-3">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#705634]/15">
                {filteredWords.map((w) => (
                  <tr
                    key={w.id}
                    onClick={() => {
                      onClose();
                      onSelectWord(w);
                    }}
                    className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                  >
                    <td className="py-3.5 px-3 align-top">
                      <span className="font-serif font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                        {w.word}
                      </span>
                      <span className="block text-[10px] text-[#6e5d49]">
                        {w.cefrLevel} · {w.partOfSpeech.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 align-top text-[#8c3b14] font-hindi font-semibold">
                      {w.hindiMeaning}
                    </td>
                    <td className="py-3.5 px-3 align-top text-[#3f3528]">
                      {w.englishDefinition}
                    </td>
                    <td className="py-3.5 px-3 align-top font-serif italic text-[#0f5257]">
                      {w.examples[0]?.english ? `“${w.examples[0].english}”` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                  <th className="py-2.5 px-3">Hindi Meaning</th>
                  <th className="py-2.5 px-3">V1 (Base)</th>
                  <th className="py-2.5 px-3">V2 (Past)</th>
                  <th className="py-2.5 px-3">V3 (Participle)</th>
                  <th className="py-2.5 px-3">V-ing</th>
                  <th className="py-2.5 px-3 text-right">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#705634]/15">
                {filteredVerbs.map((v) => (
                  <tr
                    key={v.id}
                    onClick={() => onSpeak(`${v.v1}, ${v.v2}, ${v.v3}, ${v.ving}`, 0.85)}
                    className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                  >
                    <td className="py-3 px-3 align-top text-[#8c3b14] font-hindi font-semibold">
                      {v.hindiMeaning}
                      <span className="block text-[10px] text-[#6e5d49] font-normal">
                        {v.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 align-top font-serif font-bold text-[#1f1912]">
                      {v.v1}
                    </td>
                    <td className="py-3 px-3 align-top font-serif font-semibold text-[#0f5257]">
                      {v.v2}
                    </td>
                    <td className="py-3 px-3 align-top font-serif font-semibold text-[#9a3412]">
                      {v.v3}
                    </td>
                    <td className="py-3 px-3 align-top font-serif text-[#3f3528]">
                      {v.ving}
                    </td>
                    <td className="py-3 px-3 align-top text-right">
                      <span className="inline-flex p-1.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793] text-[#0f5257]">
                        <Volume2 className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

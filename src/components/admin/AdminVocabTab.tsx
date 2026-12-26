import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  Sparkles,
  Volume2,
  X,
  Check,
  Wand2,
} from 'lucide-react';
import {
  WordItem,
  PartOfSpeech,
  BilingualExample,
} from '../../types/vocabulary.types';
import { CEFRLevel } from '../../types/user.types';
import { useAdmin } from '../../context/AdminContext';
import { useSmartWord } from '../../context/SmartWordContext';
import { useTheme } from '../../context/ThemeContext';
import { useSpeech } from '../../hooks/useSpeech';
import {
  enrichWordItem,
  enrichWordItemsBatch,
  needsWordEnrichment,
} from '../../utils/wordEnricher';
import { cn } from '../../utils/cn';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

const POS_OPTIONS: PartOfSpeech[] = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrasal_verb',
  'idiom',
  'preposition',
  'conjunction',
  'pronoun',
];

const CEFR_OPTIONS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface VocabFormState {
  id?: string;
  word: string;
  phoneticIpa: string;
  partOfSpeech: PartOfSpeech;
  cefrLevel: CEFRLevel;
  categoryId: string;
  hindiMeaning: string;
  hindiPronunciation: string;
  englishDefinition: string;
  usageNotes: string;
  synonymsText: string;
  antonymsText: string;
  examples: BilingualExample[];
}

function createEmptyForm(defaultCategoryId: string): VocabFormState {
  return {
    word: '',
    phoneticIpa: '',
    partOfSpeech: 'noun',
    cefrLevel: 'B1',
    categoryId: defaultCategoryId,
    hindiMeaning: '',
    hindiPronunciation: '',
    englishDefinition: '',
    usageNotes: '',
    synonymsText: '',
    antonymsText: '',
    examples: [{ english: '', hindi: '' }],
  };
}

export const AdminVocabTab: React.FC = () => {
  const {
    allVocabWords,
    allVocabCategories,
    cms,
    saveVocabWord,
    saveVocabWordsBulk,
    deleteVocabWord,
    deleteVocabWordsBulk,
    clearAllCustomWords,
  } = useAdmin();
  const { openWordDirectly } = useSmartWord();
  const { isDark } = useTheme();
  const { speak } = useSpeech();

  const [query, setQuery] = useState('');
  const [filterScope, setFilterScope] = useState<'all' | 'custom'>('all');
  const [cefrFilter, setCefrFilter] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<VocabFormState>(() =>
    createEmptyForm(allVocabCategories[0]?.id ?? 'daily-life')
  );
  const [toast, setToast] = useState<string | null>(null);
  const [enrichingAll, setEnrichingAll] = useState(false);
  const [enrichingOne, setEnrichingOne] = useState(false);
  const [enrichProgress, setEnrichProgress] = useState<{ done: number; total: number } | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [showAllRows, setShowAllRows] = useState(false);

  const customIds = useMemo(
    () => new Set(cms.customWords.map((w) => w.id)),
    [cms.customWords]
  );

  const wordsNeedingFix = useMemo(
    () => cms.customWords.filter(needsWordEnrichment),
    [cms.customWords]
  );

  const filtered = useMemo(() => {
    let list = filterScope === 'custom' ? cms.customWords : allVocabWords;
    if (cefrFilter !== 'all') {
      list = list.filter((w) => w.cefrLevel === cefrFilter);
    }
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.hindiMeaning.toLowerCase().includes(q) ||
          w.englishDefinition.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allVocabWords, cms.customWords, filterScope, cefrFilter, query]);

  const visibleWords = useMemo(
    () => (showAllRows ? filtered : filtered.slice(0, 40)),
    [filtered, showAllRows]
  );

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((w) => selectedIds.has(w.id));

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAllFiltered = () => {
    if (allFilteredSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((w) => w.id)));
    }
  };

  const handleDeleteSelected = () => {
    const idsToDelete = Array.from(selectedIds);
    if (idsToDelete.length === 0) return;
    deleteVocabWordsBulk(idsToDelete);
    setSelectedIds(new Set());
    notify(`${idsToDelete.length} word(s) deleted!`);
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleFixMissingMeanings = async () => {
    if (enrichingAll || wordsNeedingFix.length === 0) return;
    setEnrichingAll(true);
    setEnrichProgress({ done: 0, total: wordsNeedingFix.length });
    try {
      const enriched = await enrichWordItemsBatch(wordsNeedingFix, (done, total) => {
        setEnrichProgress({ done, total });
      });
      saveVocabWordsBulk(enriched);
      notify(`${enriched.length} word(s) updated with real meanings, Hindi & pronunciation!`);
    } finally {
      setEnrichingAll(false);
      setEnrichProgress(null);
    }
  };

  const handleAutoFillForm = async () => {
    const cleanWord = form.word.trim();
    if (!cleanWord || enrichingOne) return;
    setEnrichingOne(true);
    try {
      const draft: WordItem = {
        id: form.id ?? 'tmp',
        word: cleanWord,
        phoneticIpa: form.phoneticIpa.trim() || `/${cleanWord.toLowerCase()}/`,
        partOfSpeech: form.partOfSpeech,
        cefrLevel: form.cefrLevel,
        categoryId: form.categoryId,
        hindiMeaning: form.hindiMeaning.trim() || cleanWord,
        hindiPronunciation: form.hindiPronunciation.trim() || cleanWord,
        englishDefinition: form.englishDefinition.trim(),
        examples: form.examples.filter((e) => e.english.trim()),
        synonyms: [],
        antonyms: [],
        tags: [],
        status: 'new',
        isSaved: false,
        isDifficult: false,
        isMastered: false,
      };
      const enriched = await enrichWordItem(draft);
      setForm((prev) => ({
        ...prev,
        phoneticIpa: enriched.phoneticIpa,
        partOfSpeech: enriched.partOfSpeech,
        hindiMeaning: enriched.hindiMeaning,
        hindiPronunciation: enriched.hindiPronunciation,
        englishDefinition: enriched.englishDefinition,
        synonymsText: enriched.synonyms.join(', ') || prev.synonymsText,
        antonymsText: enriched.antonyms.join(', ') || prev.antonymsText,
        examples:
          enriched.examples.length > 0 ? enriched.examples : prev.examples,
      }));
      notify(`Auto-filled details for "${cleanWord}"!`);
    } finally {
      setEnrichingOne(false);
    }
  };

  const openCreate = () => {
    setForm(createEmptyForm(allVocabCategories[0]?.id ?? 'daily-life'));
    setShowForm(true);
  };

  const openEdit = (w: WordItem) => {
    setForm({
      id: w.id,
      word: w.word,
      phoneticIpa: w.phoneticIpa,
      partOfSpeech: w.partOfSpeech,
      cefrLevel: w.cefrLevel,
      categoryId: w.categoryId ?? allVocabCategories[0]?.id ?? 'daily-life',
      hindiMeaning: w.hindiMeaning,
      hindiPronunciation: w.hindiPronunciation,
      englishDefinition: w.englishDefinition,
      usageNotes: w.usageNotes ?? '',
      synonymsText: w.synonyms.join(', '),
      antonymsText: w.antonyms.join(', '),
      examples: w.examples.length > 0 ? w.examples : [{ english: '', hindi: '' }],
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.word.trim() || !form.englishDefinition.trim()) return;

    const cleanWord = form.word.trim();
    const item: WordItem = {
      id: form.id ?? `adm-w-${Date.now()}`,
      word: cleanWord,
      phoneticIpa: form.phoneticIpa.trim() || `/${cleanWord.toLowerCase()}/`,
      partOfSpeech: form.partOfSpeech,
      cefrLevel: form.cefrLevel,
      categoryId: form.categoryId,
      hindiMeaning: form.hindiMeaning.trim() || cleanWord,
      hindiPronunciation: form.hindiPronunciation.trim() || form.hindiMeaning.trim() || cleanWord,
      englishDefinition: form.englishDefinition.trim(),
      usageNotes: form.usageNotes.trim() || undefined,
      examples: form.examples
        .filter((ex) => ex.english.trim())
        .map((ex) => ({ english: ex.english.trim(), hindi: ex.hindi.trim() })),
      synonyms: form.synonymsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      antonyms: form.antonymsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      tags: ['admin', form.cefrLevel],
      status: 'new',
      isSaved: false,
      isDifficult: false,
      isMastered: false,
    };

    saveVocabWord(item);
    setShowForm(false);
    notify(form.id ? `"${item.word}" updated!` : `"${item.word}" added to Vocabulary & Smart Word!`);
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div
          className={cn(
            'px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-2',
            isDark
              ? 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200'
              : 'bg-emerald-700/12 border-emerald-700/30 text-emerald-900'
          )}
        >
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Toolbar */}
      <div className={adminCardClass(isDark, 'p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3')}>
        <div className="flex flex-1 items-center gap-2.5 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className={cn(
                'w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none',
                isDark ? 'text-slate-400' : 'text-[#7a6b58]'
              )}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search words, Hindi meanings..."
              className={adminInputClass(isDark, 'pl-10')}
            />
          </div>

          <select
            value={filterScope}
            onChange={(e) => setFilterScope(e.target.value as 'all' | 'custom')}
            className={adminInputClass(isDark, 'w-auto min-w-[140px]')}
          >
            <option value="all">All Words ({allVocabWords.length})</option>
            <option value="custom">Custom Added ({cms.customWords.length})</option>
          </select>

          <select
            value={cefrFilter}
            onChange={(e) => setCefrFilter(e.target.value)}
            className={adminInputClass(isDark, 'w-auto min-w-[110px]')}
          >
            <option value="all">All Levels</option>
            {CEFR_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {cms.customWords.length > 0 && (
            !confirmClearAll ? (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-rose-500/35 text-rose-400 hover:bg-rose-500/15 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete All Custom ({cms.customWords.length})</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const count = cms.customWords.length;
                    clearAllCustomWords();
                    setSelectedIds(new Set());
                    setConfirmClearAll(false);
                    notify(`${count} custom word(s) deleted. Ready for a fresh upload!`);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-extrabold bg-rose-600 text-[#ffffff] hover:brightness-110"
                >
                  Confirm Delete All
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className={adminSecondaryBtnClass(isDark, 'py-2 px-2.5')}
                >
                  Cancel
                </button>
              </div>
            )
          )}
          {wordsNeedingFix.length > 0 && (
            <button
              type="button"
              disabled={enrichingAll}
              onClick={handleFixMissingMeanings}
              className={adminSecondaryBtnClass(isDark)}
            >
              <Wand2 className={cn('w-4 h-4 text-purple-400', enrichingAll && 'animate-spin')} />
              <span>
                {enrichingAll && enrichProgress
                  ? `Fixing (${enrichProgress.done}/${enrichProgress.total})...`
                  : `Fix Missing Meanings (${wordsNeedingFix.length})`}
              </span>
            </button>
          )}
          <button type="button" onClick={openCreate} className={adminPrimaryBtnClass(isDark)}>
            <Plus className="w-4 h-4" />
            <span>Add New Word</span>
          </button>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-5 animate-pop-in')}>
          <div className="flex items-center justify-between pb-3 border-b border-[var(--app-border)]">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold">
                {form.id ? `Edit Word: ${form.word}` : 'Add New Vocabulary Word'}
              </h3>
              <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
                Saved words appear immediately in Vocabulary Hub and Smart Word lookup.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider opacity-80">
                  English Word *
                </label>
                <button
                  type="button"
                  disabled={!form.word.trim() || enrichingOne}
                  onClick={handleAutoFillForm}
                  className="text-[11px] font-bold text-cyan-400 hover:underline inline-flex items-center gap-1 disabled:opacity-40"
                >
                  <Wand2 className="w-3 h-3" />
                  <span>{enrichingOne ? 'Filling...' : 'Auto-Fill'}</span>
                </button>
              </div>
              <input
                required
                value={form.word}
                onChange={(e) => setForm({ ...form, word: e.target.value })}
                placeholder="e.g. Resilient"
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Phonetic IPA</label>
              <input
                value={form.phoneticIpa}
                onChange={(e) => setForm({ ...form, phoneticIpa: e.target.value })}
                placeholder="/rɪˈzɪl.i.ənt/"
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Part of Speech</label>
              <select
                value={form.partOfSpeech}
                onChange={(e) => setForm({ ...form, partOfSpeech: e.target.value as PartOfSpeech })}
                className={adminInputClass(isDark)}
              >
                {POS_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>CEFR Level</label>
              <select
                value={form.cefrLevel}
                onChange={(e) => setForm({ ...form, cefrLevel: e.target.value as CEFRLevel })}
                className={adminInputClass(isDark)}
              >
                {CEFR_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={adminLabelClass(isDark)}>Module / Category</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className={adminInputClass(isDark)}
              >
                {allVocabCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Hindi Meaning *</label>
              <input
                required
                value={form.hindiMeaning}
                onChange={(e) => setForm({ ...form, hindiMeaning: e.target.value })}
                placeholder="e.g. लचीला, जल्दी उबरने वाला"
                className={adminInputClass(isDark, 'font-hindi')}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Hindi Pronunciation</label>
              <input
                value={form.hindiPronunciation}
                onChange={(e) => setForm({ ...form, hindiPronunciation: e.target.value })}
                placeholder="e.g. रिज़िलिएंट"
                className={adminInputClass(isDark, 'font-hindi')}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={adminLabelClass(isDark)}>English Definition *</label>
              <textarea
                required
                rows={2}
                value={form.englishDefinition}
                onChange={(e) => setForm({ ...form, englishDefinition: e.target.value })}
                placeholder="Clear, simple English meaning..."
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Usage Tip (Optional)</label>
              <textarea
                rows={2}
                value={form.usageNotes}
                onChange={(e) => setForm({ ...form, usageNotes: e.target.value })}
                placeholder="When or how to use this word naturally..."
                className={adminInputClass(isDark)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={adminLabelClass(isDark)}>Synonyms (comma separated)</label>
              <input
                value={form.synonymsText}
                onChange={(e) => setForm({ ...form, synonymsText: e.target.value })}
                placeholder="strong, adaptable, tough"
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Antonyms (comma separated)</label>
              <input
                value={form.antonymsText}
                onChange={(e) => setForm({ ...form, antonymsText: e.target.value })}
                placeholder="fragile, weak"
                className={adminInputClass(isDark)}
              />
            </div>
          </div>

          {/* Example Sentences Builder */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className={adminLabelClass(isDark)}>Example Sentences</label>
              <button
                type="button"
                onClick={() =>
                  setForm({ ...form, examples: [...form.examples, { english: '', hindi: '' }] })
                }
                className={adminSecondaryBtnClass(isDark, 'py-1 px-2.5 text-[11px]')}
              >
                <Plus className="w-3 h-3" />
                Add Example
              </button>
            </div>
            {form.examples.map((ex, idx) => (
              <div key={idx} className={adminSubCardClass(isDark, 'p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative')}>
                <input
                  value={ex.english}
                  onChange={(e) => {
                    const next = [...form.examples];
                    next[idx] = { ...next[idx], english: e.target.value };
                    setForm({ ...form, examples: next });
                  }}
                  placeholder={`English example ${idx + 1}`}
                  className={adminInputClass(isDark)}
                />
                <div className="flex gap-2">
                  <input
                    value={ex.hindi}
                    onChange={(e) => {
                      const next = [...form.examples];
                      next[idx] = { ...next[idx], hindi: e.target.value };
                      setForm({ ...form, examples: next });
                    }}
                    placeholder="Hindi translation"
                    className={adminInputClass(isDark, 'font-hindi')}
                  />
                  {form.examples.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          examples: form.examples.filter((_, i) => i !== idx),
                        })
                      }
                      className="px-2.5 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/15"
                      title="Remove example"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className={adminSecondaryBtnClass(isDark)}>
              Cancel
            </button>
            <button type="submit" className={adminPrimaryBtnClass(isDark)}>
              <Check className="w-4 h-4" />
              <span>{form.id ? 'Save Changes' : 'Publish Word'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Word List */}
      <div className={adminCardClass(isDark, 'overflow-hidden')}>
        <div className="px-5 py-3.5 border-b border-[var(--app-border)] flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
          <div className="flex items-center gap-3 flex-wrap">
            {filtered.length > 0 && (
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={allFilteredSelected}
                  onChange={toggleSelectAllFiltered}
                  className="w-4 h-4 accent-cyan-500 rounded"
                />
                <span>Select All ({filtered.length})</span>
              </label>
            )}
            <span className="opacity-70">
              Showing {visibleWords.length} of {filtered.length} words
            </span>
            {filtered.length > 40 && (
              <button
                type="button"
                onClick={() => setShowAllRows((s) => !s)}
                className="text-cyan-400 hover:underline font-bold"
              >
                {showAllRows ? 'Show Less' : `Show All (${filtered.length})`}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {selectedIds.size > 0 && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-600 text-[#ffffff] hover:brightness-110 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Selected ({selectedIds.size})</span>
              </button>
            )}
            {cms.customWords.length > 0 && (
              <span className={isDark ? 'text-cyan-300' : 'text-[#0f5257]'}>
                {cms.customWords.length} custom added
              </span>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm opacity-75">
            No matching words found. Try adding a new word above!
          </div>
        ) : (
          <div className="divide-y divide-[var(--app-border)]">
            {visibleWords.map((w) => {
              const isCustom = customIds.has(w.id);
              const isSelected = selectedIds.has(w.id);
              return (
                <div
                  key={w.id}
                  className={cn(
                    'p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors',
                    isSelected
                      ? isDark
                        ? 'bg-cyan-500/10'
                        : 'bg-[#0f5257]/10'
                      : 'hover:bg-white/[0.02]'
                  )}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectOne(w.id)}
                      className="w-4 h-4 mt-1 accent-cyan-500 rounded shrink-0 cursor-pointer"
                      aria-label={`Select ${w.word}`}
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-base">{w.word}</span>
                        <span
                          className={cn(
                            'text-[10px] font-bold px-2 py-0.5 rounded-full border',
                            isDark
                              ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30'
                              : 'bg-[#0f5257]/10 text-[#0f5257] border-[#0f5257]/25'
                          )}
                        >
                          {w.cefrLevel}
                        </span>
                        <span className="text-[11px] opacity-70 capitalize">
                          {w.partOfSpeech.replace('_', ' ')}
                        </span>
                        {isCustom && (
                          <span
                            className={cn(
                              'text-[10px] font-extrabold px-2 py-0.5 rounded-full border',
                              isDark
                                ? 'bg-purple-500/20 text-purple-200 border-purple-400/35'
                                : 'bg-purple-700/12 text-purple-800 border-purple-700/25'
                            )}
                          >
                            CUSTOM
                          </span>
                        )}
                      </div>
                      <p className={cn('text-xs font-hindi font-semibold', isDark ? 'text-orange-300' : 'text-[#9a3412]')}>
                        {w.hindiMeaning}
                      </p>
                      <p className="text-xs opacity-75 line-clamp-1">{w.englishDefinition}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speak(w.word)}
                      className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
                      title="Listen"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openWordDirectly(w)}
                      className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
                      title="Preview in Smart Word"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(w)}
                      className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
                      title="Edit word"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteVocabWord(w.id);
                        notify(isCustom ? `"${w.word}" deleted.` : `"${w.word}" hidden from Vocabulary.`);
                      }}
                      className="p-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 transition-colors"
                      title={isCustom ? 'Delete custom word' : 'Hide word'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

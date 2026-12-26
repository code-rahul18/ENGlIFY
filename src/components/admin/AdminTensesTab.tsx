import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  Languages,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ALL_TENSES } from '../../data/tensesData';
import { getHindiSentencesForTense } from '../../data/tenseHindiSentences';
import {
  HindiPracticeSentence,
  HindiSentenceLevel,
  HindiSentenceType,
} from '../../types/tenses.types';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { parseBulkHindiSentences } from '../../utils/tenseSentenceUtils';
import { cn } from '../../utils/cn';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

const SAMPLE_BULK_LINES = `मैं रोज़ सुबह अख़बार पढ़ता हूँ। | I read the newspaper every morning. | read = पढ़ना, newspaper = अख़बार
वह समय पर मीटिंग में नहीं आता है। | He does not come to the meeting on time. | does not + come
क्या तुम रोज़ व्यायाम करते हो? | Do you exercise every day? | Do + you + exercise`;

export const AdminTensesTab: React.FC = () => {
  const { cms, saveTenseSentence, saveTenseSentencesBulk, deleteTenseSentence } =
    useAdmin();
  const { isDark } = useTheme();

  const [selectedTenseId, setSelectedTenseId] = useState<string>(
    ALL_TENSES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showBulkPanel, setShowBulkPanel] = useState(false);
  const [showBuiltIn, setShowBuiltIn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Single Add / Edit Form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTenseId, setFormTenseId] = useState<string>(ALL_TENSES[0].id);
  const [hindiText, setHindiText] = useState('');
  const [englishText, setEnglishText] = useState('');
  const [altAnswers, setAltAnswers] = useState('');
  const [sentenceType, setSentenceType] = useState<HindiSentenceType>('positive');
  const [level, setLevel] = useState<HindiSentenceLevel>('beginner');
  const [hintText, setHintText] = useState('');
  const [explanationText, setExplanationText] = useState('');

  // Bulk Paste State
  const [bulkText, setBulkText] = useState('');
  const [bulkType, setBulkType] = useState<HindiSentenceType>('positive');
  const [bulkLevel, setBulkLevel] = useState<HindiSentenceLevel>('intermediate');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const selectedTense = useMemo(
    () => ALL_TENSES.find((t) => t.id === selectedTenseId) ?? ALL_TENSES[0],
    [selectedTenseId]
  );

  const combinedForTense = useMemo(
    () => getHindiSentencesForTense(selectedTense, cms.customTenseSentences),
    [selectedTense, cms.customTenseSentences]
  );

  const customForTense = useMemo(
    () => cms.customTenseSentences.filter((s) => s.tenseId === selectedTenseId),
    [cms.customTenseSentences, selectedTenseId]
  );

  const visibleList = useMemo(() => {
    const base = showBuiltIn ? combinedForTense : customForTense;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (s) =>
        s.hindi.toLowerCase().includes(q) ||
        s.english.toLowerCase().includes(q) ||
        (s.hint && s.hint.toLowerCase().includes(q))
    );
  }, [showBuiltIn, combinedForTense, customForTense, searchQuery]);

  const bulkParsed = useMemo(
    () =>
      parseBulkHindiSentences(
        bulkText,
        selectedTenseId,
        bulkType,
        bulkLevel,
        combinedForTense
      ),
    [bulkText, selectedTenseId, bulkType, bulkLevel, combinedForTense]
  );

  const resetForm = () => {
    setEditingId(null);
    setFormTenseId(selectedTenseId);
    setHindiText('');
    setEnglishText('');
    setAltAnswers('');
    setSentenceType('positive');
    setLevel('beginner');
    setHintText('');
    setExplanationText('');
  };

  const handleSaveSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hindiText.trim() || !englishText.trim()) return;

    const alts = altAnswers
      .split(/\||,/)
      .map((a) => a.trim())
      .filter(Boolean);

    const item: HindiPracticeSentence = {
      id:
        editingId ||
        `adm-ts-${formTenseId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tenseId: formTenseId,
      hindi: hindiText.trim(),
      english: englishText.trim(),
      acceptableAnswers: alts.length > 0 ? alts : undefined,
      sentenceType,
      level,
      hint: hintText.trim() || undefined,
      explanation: explanationText.trim() || undefined,
      isCustom: true,
    };

    saveTenseSentence(item);
    setSelectedTenseId(formTenseId);
    notify(
      editingId
        ? 'Hindi sentence updated!'
        : `Added new Hindi sentence to ${ALL_TENSES.find((t) => t.id === formTenseId)?.name ?? formTenseId}!`
    );
    resetForm();
  };

  const handleStartEdit = (s: HindiPracticeSentence) => {
    setEditingId(s.id);
    setFormTenseId(s.tenseId);
    setHindiText(s.hindi);
    setEnglishText(s.english);
    setAltAnswers((s.acceptableAnswers ?? []).join(', '));
    setSentenceType(s.sentenceType);
    setLevel(s.level);
    setHintText(s.hint ?? '');
    setExplanationText(s.explanation ?? '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBulkImport = () => {
    if (bulkParsed.items.length === 0) return;
    saveTenseSentencesBulk(bulkParsed.items);
    notify(
      `Imported ${bulkParsed.items.length} Hindi sentences into ${selectedTense.name}!`
    );
    setBulkText('');
    setShowBulkPanel(false);
  };

  return (
    <div className="space-y-6">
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

      {/* Add Single Hindi -> English Sentence Card */}
      <form
        onSubmit={handleSaveSingle}
        className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <Languages className="w-4 h-4 text-[#9a3412]" />
              <span>
                {editingId
                  ? 'Edit Custom Hindi Sentence'
                  : 'Add New Hindi → English Tense Sentence'}
              </span>
            </h3>
            <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
              Sentences added here immediately appear in the selected Tense&apos;s Make Sentences practice &amp; Tests.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowBulkPanel((v) => !v)}
            className={adminSecondaryBtnClass(isDark)}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{showBulkPanel ? 'Hide Bulk Paste' : 'Bulk Add Sentences'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className={adminLabelClass(isDark)}>Select Tense *</label>
            <select
              value={formTenseId}
              onChange={(e) => {
                setFormTenseId(e.target.value);
                setSelectedTenseId(e.target.value);
              }}
              className={adminInputClass(isDark)}
            >
              {ALL_TENSES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={adminLabelClass(isDark)}>Sentence Type</label>
            <select
              value={sentenceType}
              onChange={(e) => setSentenceType(e.target.value as HindiSentenceType)}
              className={adminInputClass(isDark)}
            >
              <option value="positive">Positive (सिंपल)</option>
              <option value="negative">Negative (नहीं)</option>
              <option value="interrogative">Yes / No Question (क्या)</option>
              <option value="wh">WH Question (कब/कहाँ/क्यों)</option>
            </select>
          </div>

          <div>
            <label className={adminLabelClass(isDark)}>Difficulty Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as HindiSentenceLevel)}
              className={adminInputClass(isDark)}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div>
            <label className={adminLabelClass(isDark)}>Hindi Sentence *</label>
            <input
              required
              value={hindiText}
              onChange={(e) => setHindiText(e.target.value)}
              placeholder="जैसे: वह रोज़ सुबह पार्क में दौड़ता है।"
              className={adminInputClass(isDark, 'font-hindi')}
            />
          </div>
          <div>
            <label className={adminLabelClass(isDark)}>Correct English Sentence *</label>
            <input
              required
              value={englishText}
              onChange={(e) => setEnglishText(e.target.value)}
              placeholder="e.g. He runs in the park every morning."
              className={adminInputClass(isDark)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className={adminLabelClass(isDark)}>
              Alternative Correct Answers (optional)
            </label>
            <input
              value={altAnswers}
              onChange={(e) => setAltAnswers(e.target.value)}
              placeholder="Separate with comma or |"
              className={adminInputClass(isDark)}
            />
          </div>
          <div>
            <label className={adminLabelClass(isDark)}>Verb / Word Hint (optional)</label>
            <input
              value={hintText}
              onChange={(e) => setHintText(e.target.value)}
              placeholder="e.g. run -> runs (for He)"
              className={adminInputClass(isDark)}
            />
          </div>
          <div>
            <label className={adminLabelClass(isDark)}>Rule Explanation (optional)</label>
            <input
              value={explanationText}
              onChange={(e) => setExplanationText(e.target.value)}
              placeholder="Why this tense/form is used..."
              className={adminInputClass(isDark)}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className={adminSecondaryBtnClass(isDark)}
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel Edit</span>
            </button>
          )}
          <button type="submit" className={adminPrimaryBtnClass(isDark)}>
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'Save Changes' : 'Add Hindi Sentence'}</span>
          </button>
        </div>
      </form>

      {/* Bulk Paste Panel */}
      {showBulkPanel && (
        <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4 animate-pop-in')}>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h4 className="text-sm sm:text-base font-extrabold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Bulk Import Hindi Sentences into {selectedTense.name}</span>
              </h4>
              <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
                Paste one sentence per line using format: <code className="font-mono">Hindi | English | Optional Hint</code> (or JSON array).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBulkText(SAMPLE_BULK_LINES)}
              className={adminSecondaryBtnClass(isDark, 'text-xs')}
            >
              Load Sample Lines
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={adminLabelClass(isDark)}>Default Type (auto-detected if omitted)</label>
              <select
                value={bulkType}
                onChange={(e) => setBulkType(e.target.value as HindiSentenceType)}
                className={adminInputClass(isDark)}
              >
                <option value="positive">Positive</option>
                <option value="negative">Negative</option>
                <option value="interrogative">Yes/No Question</option>
                <option value="wh">WH Question</option>
              </select>
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Default Difficulty</label>
              <select
                value={bulkLevel}
                onChange={(e) => setBulkLevel(e.target.value as HindiSentenceLevel)}
                className={adminInputClass(isDark)}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <textarea
            rows={6}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder="मैं रोज़ पढ़ाई करता हूँ। | I study every day. | study = पढ़ाई करना"
            className={adminInputClass(isDark, 'font-mono text-xs')}
          />

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="text-xs space-x-3">
              <span className="font-bold text-emerald-500">
                Ready: {bulkParsed.items.length} new sentences
              </span>
              {bulkParsed.duplicatesCount > 0 && (
                <span className="text-amber-500 font-semibold">
                  {bulkParsed.duplicatesCount} duplicates skipped
                </span>
              )}
              {bulkParsed.skippedCount > 0 && (
                <span className="text-rose-500 font-semibold">
                  {bulkParsed.skippedCount} invalid lines
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={bulkParsed.items.length === 0}
              onClick={handleBulkImport}
              className={adminPrimaryBtnClass(isDark)}
            >
              <Check className="w-4 h-4" />
              <span>Import {bulkParsed.items.length} Sentences</span>
            </button>
          </div>
        </div>
      )}

      {/* Existing Sentences Browser per Tense */}
      <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold">
              {selectedTense.name} · Sentences Bank
            </h3>
            <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
              {customForTense.length} custom added by you · {combinedForTense.length} total active for learners
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedTenseId}
              onChange={(e) => setSelectedTenseId(e.target.value)}
              className={adminInputClass(isDark, 'w-auto py-2 text-xs font-bold')}
            >
              {ALL_TENSES.map((t) => {
                const count = cms.customTenseSentences.filter(
                  (s) => s.tenseId === t.id
                ).length;
                return (
                  <option key={t.id} value={t.id}>
                    {t.name} ({count} custom)
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={() => setShowBuiltIn((v) => !v)}
              className={adminSecondaryBtnClass(isDark, 'py-2 text-xs')}
            >
              {showBuiltIn ? 'Custom Only' : `Show All (${combinedForTense.length})`}
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Hindi or English sentences..."
            className={adminInputClass(isDark, 'pl-10')}
          />
        </div>

        {visibleList.length === 0 ? (
          <div className={adminSubCardClass(isDark, 'p-6 text-center text-xs opacity-75')}>
            No custom Hindi sentences added for {selectedTense.name} yet. Use the form above to add your own Hindi sentences!
          </div>
        ) : (
          <div className="space-y-2.5">
            {visibleList.map((s) => (
              <div
                key={s.id}
                className={adminSubCardClass(
                  isDark,
                  'p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3'
                )}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-black/10 border border-black/10">
                      {s.sentenceType}
                    </span>
                    <span className="text-[10px] font-bold uppercase opacity-70">
                      {s.level}
                    </span>
                    {s.isCustom && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 border border-amber-500/35">
                        CUSTOM
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold font-hindi">{s.hindi}</p>
                  <p className="text-xs sm:text-sm font-semibold opacity-85">{s.english}</p>
                  {s.hint && (
                    <p className="text-[11px] opacity-65">Hint: {s.hint}</p>
                  )}
                </div>

                {s.isCustom && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(s)}
                      className={adminSecondaryBtnClass(isDark, 'p-2')}
                      title="Edit sentence"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteTenseSentence(s.id);
                        notify('Custom sentence deleted.');
                      }}
                      className="p-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/15"
                      title="Delete sentence"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

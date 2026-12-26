import React, { useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Library,
  BookOpen,
  Check,
  AlertTriangle,
  CopyX,
  FileText,
  Wand2,
  Trash2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { StoryCategory } from '../../types/reading.types';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import {
  parseBulkVocab,
  parseBulkStories,
  BulkVocabResult,
  BulkStoryResult,
} from '../../utils/bulkImportParser';
import { enrichWordItemsBatch, needsWordEnrichment } from '../../utils/wordEnricher';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

type ImportMode = 'vocab' | 'story';

const SAMPLE_VOCAB_TSV = `Word\tHindi Meaning\tPronunciation
Humble\tविनम्र / साधारण\tहम्बल
Wealthy\tअमीर\tवेल्दी
Curiosity\tजिज्ञासा\tक्यूरिऑसिटी
Determination\tदृढ़ निश्चय\tडिटरमिनेशन`;

const SAMPLE_VOCAB_CSV = `word,hindiMeaning,englishDefinition,partOfSpeech,cefrLevel,category,exampleEnglish,exampleHindi,synonyms
Momentum,गति / रफ़्तार,The strength or force gained by motion or series of events,noun,B2,Office & Workplace,Our project gained strong momentum after the client demo.,क्लाइंट डेमो के बाद हमारे प्रोजेक्ट को अच्छी गति मिली।,"drive, energy, pace"
Articulate,स्पष्ट बोलने वाला,Able to express ideas clearly and effectively in speech,adjective,C1,Professional Communication,She is very articulate during board meetings.,वह बोर्ड मीटिंग्स में बहुत स्पष्ट रूप से बात करती हैं।,"fluent, eloquent, clear"
Momentum,गति,Duplicate entry inside same file to test auto-removal,noun,B2,Office & Workplace,,`;

const SAMPLE_VOCAB_JSON = JSON.stringify(
  [
    {
      word: 'Versatile',
      hindiMeaning: 'बहुमुखी प्रतिभा वाला',
      englishDefinition: 'Able to adapt or be used for many different functions or activities.',
      partOfSpeech: 'adjective',
      cefrLevel: 'B2',
      exampleEnglish: 'Python is a versatile programming language.',
      exampleHindi: 'पायथन एक बहुमुखी प्रोग्रामिंग भाषा है।',
      synonyms: ['adaptable', 'flexible', 'all-round'],
    },
    {
      word: 'Break the ice',
      hindiMeaning: 'बातचीत शुरू करना / झिझक दूर करना',
      englishDefinition: 'To say or do something to relieve tension and start conversation.',
      exampleEnglish: 'A friendly smile helps break the ice in an interview.',
      exampleHindi: 'मुस्कान इंटरव्यू में बातचीत की शुरुआत आसान बनाती है।',
    },
  ],
  null,
  2
);

const SAMPLE_STORIES_TEXT = `# The Morning Train Conversation
Hindi: सुबह की ट्रेन में बातचीत
Category: daily_conversations
Level: A2

EN: Aarav boarded the crowded morning train and noticed an empty seat near the window.
HI: आरव भीड़ भरी सुबह की ट्रेन में चढ़ा और उसे खिड़की के पास एक खाली सीट दिखी।

EN: "Excuse me, is this seat taken?" he asked politely. The elderly man smiled and said, "No, please sit down."
HI: "माफ़ कीजिए, क्या यह सीट खाली है?" उसने विनम्रता से पूछा। बुजुर्ग व्यक्ति ने मुस्कुराकर कहा, "नहीं, कृपया बैठिए।"

---

# Small Steps Build Big Confidence
Hindi: छोटे कदम बड़ा आत्मविश्वास बनाते हैं
Level: B1

Every expert speaker was once a nervous beginner. Instead of waiting for perfect grammar, start speaking two clear sentences every day with your friends or colleagues.

हर कुशल वक्ता कभी एक घबराया हुआ शुरुआती था। परफेक्ट ग्रामर का इंतज़ार करने के बजाय, रोज़ अपने दोस्तों या सहकर्मियों के साथ दो स्पष्ट वाक्य बोलना शुरू करें।`;

interface AdminBulkImportTabProps {
  initialMode?: ImportMode;
}

export const AdminBulkImportTab: React.FC<AdminBulkImportTabProps> = ({
  initialMode = 'vocab',
}) => {
  const {
    allVocabWords,
    allVocabCategories,
    stories,
    saveVocabWordsBulk,
    saveVocabCategoriesBulk,
    saveStoriesBulk,
  } = useAdmin();
  const { isDark } = useTheme();

  const [mode, setMode] = useState<ImportMode>(initialMode);
  const [rawInput, setRawInput] = useState('');
  const [fallbackCategoryId, setFallbackCategoryId] = useState(
    allVocabCategories[0]?.id ?? 'daily-life'
  );
  const [autoCreateCategories, setAutoCreateCategories] = useState(true);
  const [autoEnrichMeanings, setAutoEnrichMeanings] = useState(true);
  const [fallbackStoryCategory, setFallbackStoryCategory] =
    useState<StoryCategory>('short_stories');

  const [vocabPreview, setVocabPreview] = useState<BulkVocabResult | null>(null);
  const [storyPreview, setStoryPreview] = useState<BulkStoryResult | null>(null);
  const [showDuplicatesList, setShowDuplicatesList] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [enrichProgress, setEnrichProgress] = useState<{ done: number; total: number } | null>(null);
  const [importing, setImporting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{ ok: boolean; text: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const switchMode = (nextMode: ImportMode) => {
    setMode(nextMode);
    setRawInput('');
    setVocabPreview(null);
    setStoryPreview(null);
    setStatusBanner(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await file.text();
    setRawInput(content);
    setVocabPreview(null);
    setStoryPreview(null);
    e.target.value = '';
  };

  const handleAnalyze = async () => {
    setStatusBanner(null);
    if (!rawInput.trim()) {
      setStatusBanner({ ok: false, text: 'Please paste text or upload a file first.' });
      return;
    }

    if (mode === 'vocab') {
      const result = parseBulkVocab(rawInput, allVocabWords, allVocabCategories, {
        autoCreateCategories,
        fallbackCategoryId,
      });

      const needsEnrich = result.items.some(needsWordEnrichment);
      if (autoEnrichMeanings && result.items.length > 0 && needsEnrich) {
        setAnalyzing(true);
        setEnrichProgress({ done: 0, total: result.items.length });
        try {
          const enriched = await enrichWordItemsBatch(result.items, (done, total) => {
            setEnrichProgress({ done, total });
          });
          setVocabPreview({ ...result, items: enriched });
        } finally {
          setAnalyzing(false);
          setEnrichProgress(null);
        }
      } else {
        setVocabPreview(result);
      }
      setStoryPreview(null);
    } else {
      const result = parseBulkStories(rawInput, stories, {
        fallbackCategory: fallbackStoryCategory,
      });
      setStoryPreview(result);
      setVocabPreview(null);
    }
  };

  const handleConfirmImport = async () => {
    if (importing) return;
    setImporting(true);
    try {
      if (mode === 'vocab' && vocabPreview && vocabPreview.items.length > 0) {
        if (vocabPreview.newCategories.length > 0) {
          saveVocabCategoriesBulk(vocabPreview.newCategories);
        }
        saveVocabWordsBulk(vocabPreview.items);
        const dupMsg =
          vocabPreview.duplicates.length > 0
            ? ` (${vocabPreview.duplicates.length} duplicate(s) automatically removed)`
            : '';
        setStatusBanner({
          ok: true,
          text: `${vocabPreview.items.length} vocabulary word(s) imported and auto-categorized!${dupMsg}`,
        });
        setRawInput('');
        setVocabPreview(null);
      } else if (mode === 'story' && storyPreview && storyPreview.items.length > 0) {
        await saveStoriesBulk(storyPreview.items);
        const dupMsg =
          storyPreview.duplicates.length > 0
            ? ` (${storyPreview.duplicates.length} duplicate(s) automatically removed)`
            : '';
        setStatusBanner({
          ok: true,
          text: `${storyPreview.items.length} story/stories imported and auto-organized!${dupMsg}`,
        });
        setRawInput('');
        setStoryPreview(null);
      }
    } finally {
      setImporting(false);
    }
  };

  const getCategoryName = (categoryId?: string) => {
    if (!categoryId) return 'General';
    return (
      allVocabCategories.find((c) => c.id === categoryId)?.name ??
      vocabPreview?.newCategories.find((c) => c.id === categoryId)?.name ??
      categoryId
    );
  };

  const activePreview = mode === 'vocab' ? vocabPreview : storyPreview;

  return (
    <div className="space-y-5">
      {statusBanner && (
        <div
          className={cn(
            'px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2',
            statusBanner.ok
              ? isDark
                ? 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200'
                : 'bg-emerald-700/12 border-emerald-700/30 text-emerald-900'
              : isDark
                ? 'bg-rose-500/20 border-rose-400/35 text-rose-200'
                : 'bg-rose-700/12 border-rose-700/30 text-rose-900'
          )}
        >
          {statusBanner.ok ? <Check className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
          <span>{statusBanner.text}</span>
        </div>
      )}

      {/* Mode Switch Card: Vocab ONLY vs Story ONLY */}
      <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-purple-400" />
              <span>Smart Bulk Import & Auto-Organizer</span>
            </h3>
            <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
              Upload or paste external <strong>Vocabulary</strong> OR <strong>Stories</strong> separately —
              the system auto-detects format, assigns modules/levels, and removes duplicates automatically.
            </p>
          </div>

          <div
            className={cn(
              'inline-flex rounded-xl p-1 border shrink-0 self-start',
              isDark ? 'bg-black/30 border-white/10' : 'bg-[#e6dac2]/80 border-[#705634]/20'
            )}
          >
            <button
              type="button"
              onClick={() => switchMode('vocab')}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-extrabold transition-all',
                mode === 'vocab'
                  ? isDark
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-[#ffffff] shadow-sm'
                    : 'bg-[#9a3412] text-[#ffffff] shadow-sm'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-[#4e4234] hover:text-[#1f1912]'
              )}
            >
              <Library className="w-3.5 h-3.5" />
              <span>Vocabulary Only</span>
            </button>

            <button
              type="button"
              onClick={() => switchMode('story')}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-extrabold transition-all',
                mode === 'story'
                  ? isDark
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-[#0f5257] text-[#ffffff] shadow-sm'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-[#4e4234] hover:text-[#1f1912]'
              )}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Stories Only</span>
            </button>
          </div>
        </div>

        {/* Auto-Adjustment Settings Row */}
        <div className={adminSubCardClass(isDark, 'p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center')}>
          {mode === 'vocab' ? (
            <>
              <div>
                <label className={adminLabelClass(isDark)}>
                  Default / Fallback Module (when topic isn't matched automatically)
                </label>
                <select
                  value={fallbackCategoryId}
                  onChange={(e) => setFallbackCategoryId(e.target.value)}
                  className={adminInputClass(isDark)}
                >
                  {allVocabCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 pt-2 md:pt-4">
                <label className="flex items-center gap-2.5 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoCreateCategories}
                    onChange={(e) => setAutoCreateCategories(e.target.checked)}
                    className="w-4 h-4 accent-cyan-500 rounded"
                  />
                  <span>
                    Auto-create new module if external data includes an unseen category name
                  </span>
                </label>
                <label className="flex items-center gap-2.5 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoEnrichMeanings}
                    onChange={(e) => setAutoEnrichMeanings(e.target.checked)}
                    className="w-4 h-4 accent-cyan-500 rounded"
                  />
                  <span>
                    Auto-fetch real English definitions, Hindi meanings, pronunciation & examples
                  </span>
                </label>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className={adminLabelClass(isDark)}>
                  Fallback Story Category (when auto-detection has no clear match)
                </label>
                <select
                  value={fallbackStoryCategory}
                  onChange={(e) => setFallbackStoryCategory(e.target.value as StoryCategory)}
                  className={adminInputClass(isDark)}
                >
                  <option value="short_stories">Short Stories</option>
                  <option value="daily_conversations">Daily Conversations</option>
                  <option value="inspirational">Inspirational</option>
                  <option value="professional_business">Work & Business</option>
                  <option value="news_articles">News & Articles</option>
                </select>
              </div>
              <div className="text-xs opacity-80 leading-relaxed">
                Separate multiple stories using <code>---</code> or <code># Title</code> headings, or paste a JSON array.
                English + Hindi (<code>EN:</code> / <code>HI:</code> or Devanagari paragraphs) pair automatically.
              </div>
            </>
          )}
        </div>

        {/* Input Box + File Upload + Samples */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.csv,.tsv,.txt,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={adminSecondaryBtnClass(isDark)}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload File (.csv / .json / .txt)</span>
              </button>

              {mode === 'vocab' ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setRawInput(SAMPLE_VOCAB_TSV);
                      setVocabPreview(null);
                    }}
                    className={adminSecondaryBtnClass(isDark)}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Sample Excel/Table</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRawInput(SAMPLE_VOCAB_CSV);
                      setVocabPreview(null);
                    }}
                    className={adminSecondaryBtnClass(isDark)}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Sample CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRawInput(SAMPLE_VOCAB_JSON);
                      setVocabPreview(null);
                    }}
                    className={adminSecondaryBtnClass(isDark)}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Sample JSON</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setRawInput(SAMPLE_STORIES_TEXT);
                    setStoryPreview(null);
                  }}
                  className={adminSecondaryBtnClass(isDark)}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Sample Multi-Story Text</span>
                </button>
              )}
            </div>

            {rawInput && (
              <button
                type="button"
                onClick={() => {
                  setRawInput('');
                  setVocabPreview(null);
                  setStoryPreview(null);
                }}
                className="text-xs font-bold text-rose-400 hover:underline"
              >
                Clear Input
              </button>
            )}
          </div>

          <textarea
            rows={9}
            value={rawInput}
            onChange={(e) => {
              setRawInput(e.target.value);
              setVocabPreview(null);
              setStoryPreview(null);
            }}
            placeholder={
              mode === 'vocab'
                ? 'Paste JSON, CSV/Excel rows, or lines like:\nResilient | लचीला | Able to recover quickly | adjective | B2\nMomentum - गति - Force gained by motion'
                : 'Paste JSON array of stories OR raw/markdown stories separated by "---" or "# Title"...'
            }
            className={adminInputClass(isDark, 'font-mono text-xs leading-relaxed')}
          />

          <div className="flex justify-end">
            <button
              type="button"
              disabled={analyzing}
              onClick={handleAnalyze}
              className={adminPrimaryBtnClass(isDark)}
            >
              <Sparkles className={cn('w-4 h-4', analyzing && 'animate-spin')} />
              <span>
                {analyzing && enrichProgress
                  ? `Fetching Meanings & Pronunciation (${enrichProgress.done}/${enrichProgress.total})...`
                  : 'Analyze, Auto-Assign & Remove Duplicates'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Analysis & Preview Panel */}
      {activePreview && (
        <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-5 animate-pop-in')}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--app-border)]">
            <div>
              <h4 className="text-base font-extrabold">
                Smart Import Preview · Format: {activePreview.detectedFormat}
              </h4>
              <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
                Duplicates have been automatically filtered out. Review the auto-assigned fields below before importing.
              </p>
            </div>

            <button
              type="button"
              disabled={importing || activePreview.items.length === 0}
              onClick={handleConfirmImport}
              className={adminPrimaryBtnClass(isDark)}
            >
              <Check className="w-4 h-4" />
              <span>
                {importing
                  ? 'Importing...'
                  : `Import ${activePreview.items.length} Unique ${mode === 'vocab' ? 'Words' : 'Stories'}`}
              </span>
            </button>
          </div>

          {/* Summary Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className={adminSubCardClass(isDark, 'p-3.5')}>
              <div className="text-xl font-black">{activePreview.totalParsed}</div>
              <div className="text-[11px] font-bold opacity-75">Total Detected</div>
            </div>
            <div className={adminSubCardClass(isDark, 'p-3.5 border-emerald-500/30')}>
              <div className="text-xl font-black text-emerald-400">{activePreview.items.length}</div>
              <div className="text-[11px] font-bold opacity-75">Ready to Import (Unique)</div>
            </div>
            <div className={adminSubCardClass(isDark, 'p-3.5 border-amber-500/30 col-span-2 sm:col-span-1')}>
              <div className="text-xl font-black text-amber-400">{activePreview.duplicates.length}</div>
              <div className="text-[11px] font-bold opacity-75">Duplicates Auto-Removed</div>
            </div>
          </div>

          {/* Auto-created Vocab Modules Banner */}
          {mode === 'vocab' && vocabPreview && vocabPreview.newCategories.length > 0 && (
            <div
              className={cn(
                'p-3.5 rounded-xl border text-xs space-y-1.5',
                isDark
                  ? 'bg-purple-500/15 border-purple-400/30 text-purple-200'
                  : 'bg-purple-700/10 border-purple-700/25 text-purple-900'
              )}
            >
              <div className="font-extrabold">
                New Modules Auto-Created ({vocabPreview.newCategories.length}):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {vocabPreview.newCategories.map((c) => (
                  <span key={c.id} className="px-2.5 py-0.5 rounded-full bg-black/15 font-bold">
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Duplicates Removed Report */}
          {activePreview.duplicates.length > 0 && (
            <div
              className={cn(
                'rounded-xl border overflow-hidden',
                isDark ? 'border-amber-400/30 bg-amber-500/[0.06]' : 'border-amber-700/25 bg-amber-700/[0.06]'
              )}
            >
              <button
                type="button"
                onClick={() => setShowDuplicatesList((s) => !s)}
                className="w-full px-4 py-3 flex items-center justify-between text-xs font-extrabold"
              >
                <span className="flex items-center gap-2 text-amber-400">
                  <CopyX className="w-4 h-4" />
                  <span>
                    {activePreview.duplicates.length} Duplicate(s) Skipped & Removed
                  </span>
                </span>
                {showDuplicatesList ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {showDuplicatesList && (
                <div className="px-4 pb-3 flex flex-wrap gap-2">
                  {activePreview.duplicates.map((dup, i) => (
                    <span
                      key={i}
                      className={cn(
                        'text-[11px] px-2.5 py-1 rounded-lg border font-semibold',
                        isDark
                          ? 'bg-black/25 border-white/10 text-slate-200'
                          : 'bg-[#fbf5e6] border-[#705634]/20 text-[#29221a]'
                      )}
                    >
                      {dup.label} · <span className="opacity-70">{dup.reason}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Unique Items Preview List */}
          {activePreview.items.length === 0 ? (
            <div className="p-8 text-center text-sm opacity-75">
              No unique new items left to import after removing duplicates.
            </div>
          ) : mode === 'vocab' && vocabPreview ? (
            <div className="divide-y divide-[var(--app-border)] rounded-xl border border-[var(--app-border)] overflow-hidden">
              {vocabPreview.items.map((w) => (
                <div key={w.id} className="p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-sm">{w.word}</span>
                      <span className="text-[11px] font-hindi opacity-75">
                        ({w.hindiPronunciation})
                      </span>
                      <span className="text-[10px] font-mono opacity-65">
                        {w.phoneticIpa}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-cyan-400/30 text-cyan-400">
                        {w.cefrLevel}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-400/30 text-purple-300">
                        {getCategoryName(w.categoryId)}
                      </span>
                      <span className="text-[11px] opacity-70 capitalize">
                        {w.partOfSpeech.replace('_', ' ')}
                      </span>
                    </div>
                    <p className={cn('text-xs font-hindi font-semibold', isDark ? 'text-orange-300' : 'text-[#9a3412]')}>
                      {w.hindiMeaning}
                    </p>
                    <p className="text-[11px] opacity-75">{w.englishDefinition}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setVocabPreview({
                        ...vocabPreview,
                        items: vocabPreview.items.filter((x) => x.id !== w.id),
                      })
                    }
                    className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 shrink-0"
                    title="Remove from import batch"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : storyPreview ? (
            <div className="divide-y divide-[var(--app-border)] rounded-xl border border-[var(--app-border)] overflow-hidden">
              {storyPreview.items.map((st) => (
                <div key={st.id} className="p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-sm">{st.title}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30 text-emerald-400">
                        {st.cefrLevel}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-400/30 text-purple-300 capitalize">
                        {st.category.replace('_', ' ')}
                      </span>
                      <span className="text-[11px] opacity-70">
                        {st.paragraphs.length} paragraphs · {st.wordCount} words · {st.estimatedReadTimeMinutes} min
                      </span>
                    </div>
                    <p className="text-xs font-hindi opacity-85">{st.hindiTitle}</p>
                    <p className="text-[11px] opacity-70 line-clamp-2">{st.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setStoryPreview({
                        ...storyPreview,
                        items: storyPreview.items.filter((x) => x.id !== st.id),
                      })
                    }
                    className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 shrink-0"
                    title="Remove from import batch"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  BookOpen,
  Zap,
  Star,
  BarChart2,
  Volume2,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Layers,
  Search,
  List,
  LayoutGrid,
  Table2,
  X,
} from 'lucide-react';
import { WordItem, VocabCategory } from '../types/vocabulary.types';
import { useAdmin } from '../context/AdminContext';
import { VERB_FORMS_BOOK_LIST, VerbFormEntry } from '../data/verbFormsData';
import { BookPage } from '../components/common/BookPage';
import { TopTabBar } from '../components/common/TopTabBar';
import { WordFlashcard } from '../components/vocabulary/WordFlashcard';
import { WordDetailModal } from '../components/vocabulary/WordDetailModal';
import { VocabCheatSheetModal } from '../components/vocabulary/VocabCheatSheetModal';
import { DailyStartStrip } from '../components/vocabulary/DailyStartStrip';
import { QuickVocabCheckModal } from '../components/vocabulary/QuickVocabCheckModal';
import { markDailyTask } from '../utils/dailyProgress';
import { useSpeech } from '../hooks/useSpeech';

interface BookShelfGroup {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  categoryIds: string[];
}

const BOOK_SHELVES: BookShelfGroup[] = [
  {
    id: 'daily-home',
    title: 'Daily Life & Home',
    hindiTitle: 'रोज़मर्रा की ज़िंदगी और घर',
    description: 'Morning routines, home, shopping, food & directions.',
    categoryIds: ['daily-life', 'home-household', 'shopping-money', 'food-cooking', 'directions-places'],
  },
  {
    id: 'office-career',
    title: 'Office & Career',
    hindiTitle: 'ऑफिस, मीटिंग और करियर',
    description: 'Workplace talks, emails, interviews & business.',
    categoryIds: ['office-workplace', 'professional-communication', 'interview-career', 'business-management', 'finance-economics'],
  },
  {
    id: 'people-mind',
    title: 'People & Emotions',
    hindiTitle: 'लोग, रिश्ते और फीलिंग्स',
    description: 'Personality, relationships, health & social manners.',
    categoryIds: ['personality-behaviour', 'emotions-feelings', 'family-relationships', 'social-etiquette', 'health-body'],
  },
  {
    id: 'tech-modern',
    title: 'Tech & Modern World',
    hindiTitle: 'टेक्नोलॉजी, पढ़ाई और न्यूज़',
    description: 'Computers, coding, education, news & environment.',
    categoryIds: ['technology-computer', 'software-programming', 'education-study', 'news-general-knowledge', 'nature-environment'],
  },
  {
    id: 'travel-leisure',
    title: 'Travel & Lifestyle',
    hindiTitle: 'ट्रैवल, शौक और सेफ्टी',
    description: 'Airports, hotels, hobbies, sports & emergencies.',
    categoryIds: ['travel-transportation', 'entertainment-hobbies', 'emergencies-safety', 'government-law'],
  },
  {
    id: 'fluent-english',
    title: 'Fluent & Expressions',
    hindiTitle: 'फ्लुएंट इंग्लिश और मुहावरे',
    description: 'Phrasal verbs, idioms & advanced vocabulary.',
    categoryIds: ['phrasal-verbs', 'expressions', 'advanced-vocabulary', 'time-numbers'],
  },
];

type Mode = 'book' | 'verbs' | 'chapters' | 'daily' | 'progress';
type QuickFilter = 'all' | 'saved' | 'mastered' | 'verbs' | 'expressions';

const VocabularyPage: React.FC = () => {
  const { speak } = useSpeech();
  const { allVocabWords, allVocabCategories, cms } = useAdmin();
  const [mode, setMode] = useState<Mode>('book');
  const [words, setWords] = useState<WordItem[]>(allVocabWords);

  useEffect(() => {
    setWords((prev) => {
      const stateById = new Map(
        prev.map((w) => [w.id, { isSaved: w.isSaved, isDifficult: w.isDifficult, isMastered: w.isMastered, status: w.status }])
      );
      return allVocabWords.map((w) => {
        const savedState = stateById.get(w.id);
        return savedState ? { ...w, ...savedState } : w;
      });
    });
  }, [allVocabWords]);
  const [selectedShelfId, setSelectedShelfId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<VocabCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cefrFilter, setCefrFilter] = useState<string>('all');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [bookViewMode, setBookViewMode] = useState<'page' | 'cards'>('page');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(null);
  const [showCheatSheet, setShowCheatSheet] = useState(false);
  const [showQuickCheck, setShowQuickCheck] = useState(false);

  // Verb Forms book tab states
  const [verbSearchQuery, setVerbSearchQuery] = useState('');
  const [verbTypeFilter, setVerbTypeFilter] = useState<'all' | 'irregular' | 'regular'>('all');
  const [verbCefrFilter, setVerbCefrFilter] = useState<string>('all');
  const [verbPageNumber, setVerbPageNumber] = useState(1);

  const WORDS_PER_PAGE = 12;
  const VERBS_PER_PAGE = 15;

  const toggleSave = useCallback((wordId: string) => {
    setWords((prev) => prev.map((w) => (w.id === wordId ? { ...w, isSaved: !w.isSaved } : w)));
    setSelectedWord((prev) => (prev?.id === wordId ? { ...prev, isSaved: !prev.isSaved } : prev));
  }, []);

  const toggleDifficult = useCallback((wordId: string) => {
    setWords((prev) => prev.map((w) => (w.id === wordId ? { ...w, isDifficult: !w.isDifficult } : w)));
    setSelectedWord((prev) => (prev?.id === wordId ? { ...prev, isDifficult: !prev.isDifficult } : prev));
  }, []);

  const markMastered = useCallback((wordId: string) => {
    setWords((prev) =>
      prev.map((w) =>
        w.id === wordId ? { ...w, isMastered: !w.isMastered, status: w.isMastered ? 'new' : 'mastered' } : w,
      ),
    );
    setSelectedWord((prev) => (prev?.id === wordId ? { ...prev, isMastered: !prev.isMastered } : prev));
  }, []);

  const gotIt = useCallback((wordId: string) => {
    setWords((prev) => prev.map((w) => (w.id === wordId ? { ...w, status: 'mastered', isMastered: true } : w)));
  }, []);

  const needsReview = useCallback((wordId: string) => {
    setWords((prev) => prev.map((w) => (w.id === wordId ? { ...w, isDifficult: true } : w)));
  }, []);

  const activeShelf = useMemo(
    () => BOOK_SHELVES.find((s) => s.id === selectedShelfId) ?? null,
    [selectedShelfId],
  );

  const filteredWords = useMemo(() => {
    let list = words;

    if (selectedCategory) {
      const byCat = list.filter((w) => w.categoryId === selectedCategory.id);
      if (byCat.length > 0) list = byCat;
    } else if (activeShelf) {
      list = list.filter(
        (w) => w.categoryId && activeShelf.categoryIds.includes(w.categoryId),
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.hindiMeaning.toLowerCase().includes(q) ||
          w.englishDefinition.toLowerCase().includes(q) ||
          w.hindiPronunciation.toLowerCase().includes(q),
      );
    }

    if (cefrFilter !== 'all') {
      list = list.filter((w) => w.cefrLevel === cefrFilter);
    }

    if (quickFilter === 'saved') list = list.filter((w) => w.isSaved);
    else if (quickFilter === 'mastered') list = list.filter((w) => w.isMastered);
    else if (quickFilter === 'verbs') list = list.filter((w) => w.partOfSpeech === 'verb');
    else if (quickFilter === 'expressions') {
      list = list.filter((w) => w.partOfSpeech === 'idiom' || w.partOfSpeech === 'phrasal_verb');
    }

    return list;
  }, [words, selectedCategory, activeShelf, searchQuery, cefrFilter, quickFilter]);

  const totalBookPages = Math.max(1, Math.ceil(filteredWords.length / WORDS_PER_PAGE));
  const safePage = Math.min(pageNumber, totalBookPages);
  const currentPageWords = useMemo(() => {
    const start = (safePage - 1) * WORDS_PER_PAGE;
    return filteredWords.slice(start, start + WORDS_PER_PAGE);
  }, [filteredWords, safePage]);

  const dailyWords = useMemo(() => words.filter((w) => !w.isMastered), [words]);

  const allVerbForms = useMemo<VerbFormEntry[]>(() => {
    const seen = new Set(VERB_FORMS_BOOK_LIST.map((v) => v.v1.toLowerCase()));
    const extraFromWords: VerbFormEntry[] = [];
    for (const w of words) {
      if (w.verbForms && !seen.has(w.verbForms.v1.toLowerCase())) {
        seen.add(w.verbForms.v1.toLowerCase());
        const isRegular =
          w.verbForms.v2.toLowerCase().endsWith('ed') &&
          w.verbForms.v3.toLowerCase().endsWith('ed');
        extraFromWords.push({
          id: `wf-${w.id}`,
          v1: w.verbForms.v1,
          v2: w.verbForms.v2,
          v3: w.verbForms.v3,
          ving: w.verbForms.ving,
          hindiMeaning: w.verbForms.hindiMeaning || w.hindiMeaning,
          hindiPronunciation: w.verbForms.pronunciation || w.hindiPronunciation,
          type: isRegular ? 'regular' : 'irregular',
          cefrLevel: (['A1', 'A2', 'B1', 'B2'].includes(w.cefrLevel)
            ? w.cefrLevel
            : 'B1') as VerbFormEntry['cefrLevel'],
          example: w.examples[0]?.english ?? '',
          exampleHindi: w.examples[0]?.hindi ?? '',
        });
      }
    }
    return [...VERB_FORMS_BOOK_LIST, ...extraFromWords];
  }, [words]);

  const filteredVerbForms = useMemo(() => {
    let list = allVerbForms;
    if (verbTypeFilter !== 'all') {
      list = list.filter((v) => v.type === verbTypeFilter);
    }
    if (verbCefrFilter !== 'all') {
      list = list.filter((v) => v.cefrLevel === verbCefrFilter);
    }
    if (verbSearchQuery.trim()) {
      const q = verbSearchQuery.toLowerCase().trim();
      list = list.filter(
        (v) =>
          v.v1.toLowerCase().includes(q) ||
          v.v2.toLowerCase().includes(q) ||
          v.v3.toLowerCase().includes(q) ||
          v.ving.toLowerCase().includes(q) ||
          v.hindiMeaning.toLowerCase().includes(q) ||
          v.hindiPronunciation.toLowerCase().includes(q),
      );
    }
    return list;
  }, [allVerbForms, verbTypeFilter, verbCefrFilter, verbSearchQuery]);

  const totalVerbPages = Math.max(1, Math.ceil(filteredVerbForms.length / VERBS_PER_PAGE));
  const safeVerbPage = Math.min(verbPageNumber, totalVerbPages);
  const currentPageVerbs = useMemo(() => {
    const start = (safeVerbPage - 1) * VERBS_PER_PAGE;
    return filteredVerbForms.slice(start, start + VERBS_PER_PAGE);
  }, [filteredVerbForms, safeVerbPage]);
  const notebookWords = useMemo(
    () => words.filter((w) => w.isMastered || w.isSaved || w.isDifficult),
    [words],
  );

  const openCategoryBook = (cat: VocabCategory) => {
    setSelectedCategory(cat);
    setPageNumber(1);
    setFlashcardIndex(0);
    setBookViewMode('page');
    setMode('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openShelfInBook = (shelfId: string) => {
    setSelectedCategory(null);
    setSelectedShelfId(shelfId);
    setPageNumber(1);
    setMode('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderBookWordList = (listWords: WordItem[], pageOffset: number) => {
    if (listWords.length === 0) {
      return (
        <div className="py-12 text-center space-y-3">
          <p className="font-serif text-lg font-bold text-[#1f1912]">
            No matching words found on this page.
          </p>
          <p className="text-sm text-[#5c4e3d]">
            Try clearing your search or switching chapter filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCefrFilter('all');
              setQuickFilter('all');
              setSelectedCategory(null);
              setSelectedShelfId('all');
              setPageNumber(1);
            }}
            className="px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold"
          >
            Show All Words
          </button>
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-[#cbb793] overflow-hidden bg-[#fbf5e6]">
        {/* Printed English Book Table Header */}
        <div className="hidden md:grid md:grid-cols-12 gap-3 px-4 py-2.5 bg-[#efe3c8] border-b border-[#c2ab82] text-[11px] font-extrabold uppercase tracking-wider text-[#5c4e3d]">
          <div className="col-span-1">No.</div>
          <div className="col-span-4">Word &amp; Pronunciation</div>
          <div className="col-span-3">Hindi &amp; English Meaning</div>
          <div className="col-span-3">Example / Usage</div>
          <div className="col-span-1 text-right">Mark</div>
        </div>

        {/* Ruled Book List Rows */}
        <div>
          {listWords.map((word, idx) => {
            const srNo = String(pageOffset + idx + 1).padStart(2, '0');
            return (
              <div
                key={word.id}
                onClick={() => setSelectedWord(word)}
                className="maplitho-ruled-row grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 px-4 py-3.5 hover:bg-[#f2e8d0]/75 cursor-pointer transition-colors items-start"
              >
                {/* Serial Number + Mobile Action Row */}
                <div className="md:col-span-1 flex items-center justify-between md:block">
                  <span className="font-mono text-xs font-bold text-[#7a6b58]">
                    {srNo}.
                  </span>
                  <div
                    className="flex md:hidden items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => speak(word.word, 0.9)}
                      className="p-1.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793] text-[#0f5257]"
                      title="Listen"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSave(word.id)}
                      className={`p-1.5 rounded-lg border ${
                        word.isSaved
                          ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                          : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d]'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={word.isSaved ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => markMastered(word.id)}
                      className={`p-1.5 rounded-lg border ${
                        word.isMastered
                          ? 'bg-emerald-700 border-emerald-800 text-[#fbf5e6]'
                          : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d]'
                      }`}
                      title="Mark Mastered"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Headword, IPA, Hindi Pronunciation, POS & Level */}
                <div className="md:col-span-4 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif text-lg font-bold text-[#1f1912] hover:text-[#9a3412] transition-colors">
                      {word.word}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(word.word, 0.9);
                      }}
                      className="hidden md:inline-flex p-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                      title={`Pronounce ${word.word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="font-hindi text-[#5c4e3d] font-medium">
                      ({word.hindiPronunciation})
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#f2e8d0] border border-[#cbb793] text-[10px] font-bold uppercase text-[#5c4e3d]">
                      {word.partOfSpeech.replace('_', ' ')}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[10px] font-bold text-[#0f5257]">
                      {word.cefrLevel}
                    </span>
                    {word.verbForms && (
                      <span className="text-[10px] font-semibold text-[#7a6b58]">
                        {word.verbForms.v1} / {word.verbForms.v2} / {word.verbForms.v3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Hindi & English Meaning */}
                <div className="md:col-span-3 space-y-1">
                  <p className="font-hindi text-sm font-bold text-[#8c3b14] leading-snug">
                    {word.hindiMeaning}
                  </p>
                  <p className="text-xs text-[#3f3528] leading-relaxed">
                    {word.englishDefinition}
                  </p>
                </div>

                {/* Example Sentence / Synonyms */}
                <div className="md:col-span-3 space-y-1">
                  {word.examples[0] && (
                    <>
                      <p className="font-serif italic text-xs sm:text-[13px] text-[#1f1912] leading-snug">
                        “{word.examples[0].english}”
                      </p>
                      <p className="font-hindi text-[11px] text-[#6e5d49] leading-snug">
                        {word.examples[0].hindi}
                      </p>
                    </>
                  )}
                </div>

                {/* Desktop Row Actions */}
                <div
                  className="hidden md:flex md:col-span-1 items-center justify-end gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => toggleSave(word.id)}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      word.isSaved
                        ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                        : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d] hover:text-[#1f1912]'
                    }`}
                    title="Bookmark word"
                  >
                    <Bookmark className="w-3.5 h-3.5" fill={word.isSaved ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    type="button"
                    onClick={() => markMastered(word.id)}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      word.isMastered
                        ? 'bg-emerald-700 border-emerald-800 text-[#fbf5e6]'
                        : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d] hover:text-[#1f1912]'
                    }`}
                    title="Mark Mastered"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full space-y-5 py-2">
      {/* Compact 3-Step Daily Practice Strip & Start Guide */}
      <DailyStartStrip
        onStartDailyWords={() => {
          setFlashcardIndex(0);
          setMode('daily');
          markDailyTask('wordsDone');
        }}
        onStartQuickCheck={() => setShowQuickCheck(true)}
      />

      {/* Top Book Mode Switcher Bar */}
      <TopTabBar
        activeId={mode}
        onChange={(id) => {
          if (id === 'daily') {
            setFlashcardIndex(0);
            markDailyTask('wordsDone');
          }
          setMode(id as Mode);
        }}
        maxWidthClass="max-w-5xl"
        wrap
        items={[
          { id: 'book', label: 'Word Book List', icon: <List className="w-3.5 h-3.5" />, badge: words.length },
          { id: 'verbs', label: 'Verb Forms V1–V3', icon: <Table2 className="w-3.5 h-3.5" />, badge: allVerbForms.length },
          { id: 'chapters', label: 'Chapters Index', icon: <Layers className="w-3.5 h-3.5" /> },
          { id: 'daily', label: 'Daily Flashcards', icon: <Zap className="w-3.5 h-3.5" />, tone: 'teal' },
          { id: 'progress', label: 'My Notebook', icon: <BarChart2 className="w-3.5 h-3.5" />, badge: notebookWords.length },
        ]}
      />

      {/* ── VIEW 1 (DEFAULT): ENGLISH BOOK WORD LIST ON MAPLITHO PAPER ── */}
      {mode === 'book' && (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          chapterLabel={
            selectedCategory
              ? `Topic · ${selectedCategory.name}`
              : activeShelf
              ? `Chapter · ${activeShelf.title}`
              : `Word List · ${filteredWords.length} Words`
          }
          title={
            selectedCategory
              ? selectedCategory.name
              : activeShelf
              ? activeShelf.title
              : 'English Vocabulary'
          }
          hindiTitle={
            activeShelf
              ? activeShelf.hindiTitle
              : 'इंग्लिश-हिंदी वर्ड लिस्ट'
          }
          pageNumber={bookViewMode === 'page' ? safePage : undefined}
          totalPages={bookViewMode === 'page' ? totalBookPages : undefined}
          onPrevPage={
            bookViewMode === 'page' && safePage > 1
              ? () => {
                  setPageNumber((p) => p - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          onNextPage={
            bookViewMode === 'page' && safePage < totalBookPages
              ? () => {
                  setPageNumber((p) => p + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          headerActions={
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setShowCheatSheet(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
              >
                <Table2 className="w-3.5 h-3.5" />
                Cheat Sheet
              </button>
              <div className="inline-flex rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-0.5">
                <button
                  type="button"
                  onClick={() => setBookViewMode('page')}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    bookViewMode === 'page'
                      ? 'bg-[#9a3412] text-[#fbf5e6]'
                      : 'text-[#5c4e3d] hover:text-[#1f1912]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  Book List
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardIndex(0);
                    setBookViewMode('cards');
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    bookViewMode === 'cards'
                      ? 'bg-[#0f5257] text-[#fbf5e6]'
                      : 'text-[#5c4e3d] hover:text-[#1f1912]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Flashcards
                </button>
              </div>
            </div>
          }
        >
          {/* Search & Chapter Filter Bar inside the Maplitho Book */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793]/80 p-3.5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <div className="relative sm:col-span-5">
                <Search className="w-4 h-4 text-[#7a6b58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPageNumber(1);
                  }}
                  placeholder="Search English word or Hindi meaning..."
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm text-[#1f1912] placeholder:text-[#8a7b68] focus:outline-none focus:border-[#9a3412]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setPageNumber(1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7a6b58] hover:text-[#1f1912]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={selectedCategory ? `cat:${selectedCategory.id}` : selectedShelfId}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val.startsWith('cat:')) {
                    const cat = allVocabCategories.find((c) => c.id === val.slice(4)) ?? null;
                    setSelectedCategory(cat);
                  } else {
                    setSelectedCategory(null);
                    setSelectedShelfId(val);
                  }
                  setPageNumber(1);
                }}
                className="sm:col-span-4 px-3 py-2 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm font-semibold text-[#1f1912] focus:outline-none focus:border-[#9a3412]"
              >
                <option value="all">All Book Chapters ({words.length} words)</option>
                {BOOK_SHELVES.map((shelf, idx) => (
                  <option key={shelf.id} value={shelf.id}>
                    Ch. {idx + 1}: {shelf.title}
                  </option>
                ))}
              </select>

              <select
                value={cefrFilter}
                onChange={(e) => {
                  setCefrFilter(e.target.value);
                  setPageNumber(1);
                }}
                className="sm:col-span-3 px-3 py-2 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm font-semibold text-[#1f1912] focus:outline-none focus:border-[#9a3412]"
              >
                <option value="all">All Levels (A2–C1)</option>
                <option value="A2">A2 · Elementary</option>
                <option value="B1">B1 · Intermediate</option>
                <option value="B2">B2 · Upper Interm.</option>
                <option value="C1">C1 · Advanced</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                {(
                  [
                    { id: 'all', label: 'All Words' },
                    { id: 'saved', label: 'Bookmarked' },
                    { id: 'mastered', label: 'Mastered' },
                    { id: 'verbs', label: 'Verbs' },
                    { id: 'expressions', label: 'Idioms & Phrasal' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setQuickFilter(tab.id);
                      setPageNumber(1);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
                      quickFilter === tab.id
                        ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                        : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#e9dcc0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(null);
                    setPageNumber(1);
                  }}
                  className="text-[11px] font-bold text-[#9a3412] hover:underline"
                >
                  Clear topic filter ({selectedCategory.name}) ×
                </button>
              )}
            </div>
          </div>

          {bookViewMode === 'cards' && filteredWords.length > 0 ? (
            <div className="py-2">
              <WordFlashcard
                words={filteredWords}
                currentIndex={Math.min(flashcardIndex, filteredWords.length - 1)}
                onNext={() => setFlashcardIndex((i) => Math.min(i + 1, filteredWords.length - 1))}
                onPrev={() => setFlashcardIndex((i) => Math.max(i - 1, 0))}
                onGotIt={gotIt}
                onNeedsReview={needsReview}
                onOpenDetail={setSelectedWord}
                onToggleSave={toggleSave}
              />
            </div>
          ) : (
            renderBookWordList(currentPageWords, (safePage - 1) * WORDS_PER_PAGE)
          )}
        </BookPage>
      )}

      {/* ── VIEW 1B: VERB FORMS BOOK TABLE (V1 – V2 – V3 – V-ING) ON MAPLITHO PAPER ── */}
      {mode === 'verbs' && (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          chapterLabel={`Verb Forms · ${filteredVerbForms.length} Verbs`}
          title="Verb Forms (V1, V2, V3 & V-ing)"
          hindiTitle="वर्ब्स के चारों रूप"
          pageNumber={safeVerbPage}
          totalPages={totalVerbPages}
          onBack={() => setMode('book')}
          backLabel="Back to Word Book List"
          onPrevPage={
            safeVerbPage > 1
              ? () => {
                  setVerbPageNumber((p) => p - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          onNextPage={
            safeVerbPage < totalVerbPages
              ? () => {
                  setVerbPageNumber((p) => p + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          headerActions={
            <button
              type="button"
              onClick={() => setShowCheatSheet(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
            >
              <Table2 className="w-3.5 h-3.5" />
              Cheat Sheet
            </button>
          }
        >
          {/* Search & Irregular/Regular Filter Strip */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793]/80 p-3.5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <div className="relative sm:col-span-7">
                <Search className="w-4 h-4 text-[#7a6b58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={verbSearchQuery}
                  onChange={(e) => {
                    setVerbSearchQuery(e.target.value);
                    setVerbPageNumber(1);
                  }}
                  placeholder="Search verb (e.g. go, went, जाना)..."
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm text-[#1f1912] placeholder:text-[#8a7b68] focus:outline-none focus:border-[#9a3412]"
                />
                {verbSearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setVerbSearchQuery('');
                      setVerbPageNumber(1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7a6b58] hover:text-[#1f1912]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={verbCefrFilter}
                onChange={(e) => {
                  setVerbCefrFilter(e.target.value);
                  setVerbPageNumber(1);
                }}
                className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm font-semibold text-[#1f1912] focus:outline-none focus:border-[#9a3412]"
              >
                <option value="all">All Levels (A1–B2)</option>
                <option value="A1">A1 · Basic Verbs</option>
                <option value="A2">A2 · Elementary Verbs</option>
                <option value="B1">B1 · Intermediate Verbs</option>
                <option value="B2">B2 · Professional Verbs</option>
              </select>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {(
                [
                  { id: 'all', label: `All Verbs (${allVerbForms.length})` },
                  {
                    id: 'irregular',
                    label: `Irregular Verbs (${allVerbForms.filter((v) => v.type === 'irregular').length})`,
                  },
                  {
                    id: 'regular',
                    label: `Regular Verbs (${allVerbForms.filter((v) => v.type === 'regular').length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setVerbTypeFilter(tab.id);
                    setVerbPageNumber(1);
                  }}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold border transition-all ${
                    verbTypeFilter === tab.id
                      ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                      : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#e9dcc0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {currentPageVerbs.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="font-serif text-lg font-bold text-[#1f1912]">
                No matching verbs found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setVerbSearchQuery('');
                  setVerbTypeFilter('all');
                  setVerbCefrFilter('all');
                  setVerbPageNumber(1);
                }}
                className="px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold"
              >
                Show All Verbs
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[#cbb793] overflow-hidden bg-[#fbf5e6]">
              {/* Desktop Book Table Header */}
              <div className="hidden md:grid md:grid-cols-12 gap-2 px-4 py-2.5 bg-[#efe3c8] border-b border-[#c2ab82] text-[11px] font-extrabold uppercase tracking-wider text-[#5c4e3d]">
                <div className="col-span-1">No.</div>
                <div className="col-span-3">Hindi Meaning</div>
                <div className="col-span-2">V1 (Base)</div>
                <div className="col-span-2">V2 (Past)</div>
                <div className="col-span-2">V3 (Past Part.)</div>
                <div className="col-span-1">V-ing</div>
                <div className="col-span-1 text-right">Audio</div>
              </div>

              <div>
                {currentPageVerbs.map((verb, idx) => {
                  const srNo = String((safeVerbPage - 1) * VERBS_PER_PAGE + idx + 1).padStart(2, '0');
                  return (
                    <div
                      key={verb.id}
                      className="maplitho-ruled-row px-4 py-3.5 hover:bg-[#f2e8d0]/70 transition-colors"
                    >
                      {/* Desktop Row */}
                      <div className="hidden md:grid md:grid-cols-12 gap-2 items-center">
                        <div className="col-span-1 font-mono text-xs font-bold text-[#7a6b58]">
                          {srNo}.
                        </div>

                        <div className="col-span-3 pr-2 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-hindi text-sm font-bold text-[#8c3b14]">
                              {verb.hindiMeaning}
                            </span>
                            <span
                              className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${
                                verb.type === 'irregular'
                                  ? 'bg-[#9a3412]/10 text-[#9a3412] border-[#9a3412]/30'
                                  : 'bg-[#0f5257]/10 text-[#0f5257] border-[#0f5257]/30'
                              }`}
                            >
                              {verb.type}
                            </span>
                          </div>
                          <p className="font-hindi text-[11px] text-[#6e5d49] leading-snug">
                            ({verb.hindiPronunciation})
                          </p>
                        </div>

                        <div className="col-span-2">
                          <button
                            type="button"
                            onClick={() => speak(verb.v1, 0.9)}
                            className="font-serif text-base font-bold text-[#1f1912] hover:text-[#9a3412] text-left"
                            title={`Listen: ${verb.v1}`}
                          >
                            {verb.v1}
                          </button>
                        </div>

                        <div className="col-span-2">
                          <button
                            type="button"
                            onClick={() => speak(verb.v2, 0.9)}
                            className="font-serif text-base font-semibold text-[#0f5257] hover:underline text-left"
                            title={`Listen: ${verb.v2}`}
                          >
                            {verb.v2}
                          </button>
                        </div>

                        <div className="col-span-2">
                          <button
                            type="button"
                            onClick={() => speak(verb.v3, 0.9)}
                            className="font-serif text-base font-semibold text-[#5b21b6] hover:underline text-left"
                            title={`Listen: ${verb.v3}`}
                          >
                            {verb.v3}
                          </button>
                        </div>

                        <div className="col-span-1">
                          <button
                            type="button"
                            onClick={() => speak(verb.ving, 0.9)}
                            className="font-serif text-sm font-medium text-[#3f3528] hover:text-[#9a3412] text-left"
                            title={`Listen: ${verb.ving}`}
                          >
                            {verb.ving}
                          </button>
                        </div>

                        <div className="col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              speak(`${verb.v1}, ${verb.v2}, ${verb.v3}, ${verb.ving}`, 0.85)
                            }
                            className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                            title="Listen all 4 forms"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Mobile Compact Book Card */}
                      <div className="md:hidden space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-xs font-bold text-[#7a6b58]">
                                {srNo}.
                              </span>
                              <span className="font-hindi text-sm font-bold text-[#8c3b14]">
                                {verb.hindiMeaning}
                              </span>
                              <span
                                className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${
                                  verb.type === 'irregular'
                                    ? 'bg-[#9a3412]/10 text-[#9a3412] border-[#9a3412]/30'
                                    : 'bg-[#0f5257]/10 text-[#0f5257] border-[#0f5257]/30'
                                }`}
                              >
                                {verb.type}
                              </span>
                            </div>
                            <p className="font-hindi text-[11px] text-[#6e5d49] mt-0.5">
                              ({verb.hindiPronunciation})
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              speak(`${verb.v1}, ${verb.v2}, ${verb.v3}, ${verb.ving}`, 0.85)
                            }
                            className="p-1.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793] text-[#0f5257] shrink-0"
                            title="Listen all 4 forms"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {[
                            { tag: 'V1 Base', val: verb.v1, cls: 'text-[#1f1912]' },
                            { tag: 'V2 Past', val: verb.v2, cls: 'text-[#0f5257]' },
                            { tag: 'V3 Participle', val: verb.v3, cls: 'text-[#5b21b6]' },
                            { tag: 'V-ing', val: verb.ving, cls: 'text-[#3f3528]' },
                          ].map((f) => (
                            <button
                              key={f.tag}
                              type="button"
                              onClick={() => speak(f.val, 0.9)}
                              className="text-left px-2.5 py-1.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793]/70"
                            >
                              <span className="block text-[9px] font-bold uppercase text-[#7a6b58]">
                                {f.tag}
                              </span>
                              <span className={`font-serif text-sm font-bold ${f.cls}`}>
                                {f.val}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {verb.example && (
                        <p className="mt-1.5 md:pl-10 font-serif italic text-[11px] sm:text-xs text-[#5c4e3d]">
                          e.g. “{verb.example}”
                          {verb.exampleHindi && (
                            <span className="not-italic font-hindi text-[#7a6b58] ml-1.5">
                              — {verb.exampleHindi}
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </BookPage>
      )}

      {/* ── VIEW 2: CHAPTERS INDEX (TABLE OF CONTENTS ON MAPLITHO PAPER) ── */}
      {mode === 'chapters' && (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          chapterLabel="Chapters · 6 Sections"
          title="Vocabulary Chapters"
          hindiTitle="चैप्टर्स और टॉपिक्स"
          onBack={() => setMode('book')}
          backLabel="Back to Word List"
          headerActions={
            <button
              type="button"
              onClick={() => setShowCheatSheet(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
            >
              <Table2 className="w-3.5 h-3.5" />
              Cheat Sheet
            </button>
          }
        >
          <div className="divide-y divide-[#705634]/15">
            {cms.customCategories.length > 0 && (
              <div className="py-5 first:pt-1 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9a3412]">
                    <span className="font-serif italic">Admin Modules</span>
                    <span className="text-[#cbb793]">·</span>
                    <span className="text-[#0f5257]">{cms.customCategories.length} custom modules</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912]">
                    Custom Added Modules
                  </h2>
                  <p className="text-sm text-[#4e4234]">
                    Modules created from the Admin Studio.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {cms.customCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => openCategoryBook(cat)}
                      className="text-left p-3 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] flex items-center justify-between gap-2 group transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#1f1912] truncate">{cat.name}</div>
                        <div className="text-[11px] text-[#5c4e3d] truncate">{cat.description}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#9a3412] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {BOOK_SHELVES.map((shelf, idx) => {
              const shelfCats = allVocabCategories.filter((c) =>
                shelf.categoryIds.includes(c.id),
              );
              const shelfWordCount = words.filter(
                (w) => w.categoryId && shelf.categoryIds.includes(w.categoryId),
              ).length;

              return (
                <div key={shelf.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#9a3412]">
                        <span className="font-serif italic">Chapter {idx + 1}</span>
                        <span className="text-[#cbb793]">·</span>
                        <span className="text-[#0f5257]">{shelfWordCount} words in book</span>
                      </div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912]">
                        {shelf.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold">
                        {shelf.hindiTitle}
                      </p>
                      <p className="text-sm text-[#4e4234]">{shelf.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openShelfInBook(shelf.id)}
                      className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold shadow-sm transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Open Chapter List
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {shelfCats.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => openCategoryBook(cat)}
                        className="text-left p-3 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] flex items-center justify-between gap-2 group transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#1f1912] truncate">
                            {cat.name}
                          </div>
                          <div className="text-[11px] text-[#5c4e3d] truncate">
                            {cat.description}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#9a3412] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </BookPage>
      )}

      {/* ── VIEW 3: DAILY FLASHCARDS INSIDE MAPLITHO BOOK ── */}
      {mode === 'daily' && (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-4xl"
          chapterLabel="Daily Practice"
          title="Daily Flashcards"
          hindiTitle="डेली फ्लैशकार्ड्स"
          onBack={() => setMode('book')}
          backLabel="Back to Word List"
          headerActions={
            <button
              type="button"
              onClick={() => setShowCheatSheet(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
            >
              <Table2 className="w-3.5 h-3.5" />
              Cheat Sheet
            </button>
          }
        >
          {dailyWords.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Star size={38} className="text-[#9a3412] mx-auto" fill="currentColor" />
              <h3 className="font-serif text-2xl font-bold text-[#1f1912]">
                All Caught Up!
              </h3>
              <p className="text-sm text-[#5c4e3d]">
                You have mastered all available words in this book.
              </p>
            </div>
          ) : (
            <div className="py-2">
              <WordFlashcard
                words={dailyWords}
                currentIndex={Math.min(flashcardIndex, dailyWords.length - 1)}
                onNext={() => setFlashcardIndex((i) => Math.min(i + 1, dailyWords.length - 1))}
                onPrev={() => setFlashcardIndex((i) => Math.max(i - 1, 0))}
                onGotIt={gotIt}
                onNeedsReview={needsReview}
                onOpenDetail={setSelectedWord}
                onToggleSave={toggleSave}
              />
            </div>
          )}
        </BookPage>
      )}

      {/* ── VIEW 4: MY NOTEBOOK / PROGRESS ON MAPLITHO PAPER ── */}
      {mode === 'progress' && (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          chapterLabel="My Notebook"
          title="Saved & Mastered Words"
          hindiTitle="मेरी नोटबुक"
          onBack={() => setMode('book')}
          backLabel="Back to Word List"
          headerActions={
            <button
              type="button"
              onClick={() => setShowCheatSheet(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
            >
              <Table2 className="w-3.5 h-3.5" />
              Cheat Sheet
            </button>
          }
        >
          <div className="space-y-6">
            {/* Clean Maplitho Notebook Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Book Words', value: words.length, accent: 'text-[#1f1912]' },
                { label: 'Mastered', value: words.filter((w) => w.isMastered).length, accent: 'text-emerald-800' },
                { label: 'Bookmarked', value: words.filter((w) => w.isSaved).length, accent: 'text-[#9a3412]' },
                { label: 'Needs Review', value: words.filter((w) => w.isDifficult).length, accent: 'text-[#0f5257]' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-3.5"
                >
                  <div className={`font-serif text-2xl font-bold ${stat.accent}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-[#5c4e3d]">{stat.label}</div>
                </div>
              ))}
            </div>

            {renderBookWordList(notebookWords, 0)}
          </div>
        </BookPage>
      )}

      <WordDetailModal
        word={selectedWord}
        onClose={() => setSelectedWord(null)}
        onToggleSave={toggleSave}
        onToggleDifficult={toggleDifficult}
        onMarkMastered={markMastered}
      />

      <VocabCheatSheetModal
        open={showCheatSheet}
        initialTab={mode === 'verbs' ? 'verbs' : 'words'}
        words={words}
        verbForms={allVerbForms}
        onClose={() => setShowCheatSheet(false)}
        onSelectWord={setSelectedWord}
        onSpeak={speak}
      />

      <QuickVocabCheckModal
        open={showQuickCheck}
        words={words}
        onClose={() => setShowQuickCheck(false)}
        onSpeak={speak}
      />
    </div>
  );
};

export default VocabularyPage;

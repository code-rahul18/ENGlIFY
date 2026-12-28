import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Languages,
  MessageSquare,
  PenLine,
  Sparkles,
  Table2,
  Volume2,
} from 'lucide-react';
import {
  ALL_TENSES,
  getTenseById,
  SentenceExample,
  SentenceType,
} from '../data/tensesData';
import { useTenses } from '../context/TensesContext';
import {
  LearningSection,
  SECTION_LABELS,
  SECTION_ORDER,
} from '../types/tenses.types';
import { BookPage } from '../components/common/BookPage';
import { TopTabBar, TopTabItem } from '../components/common/TopTabBar';
import { TenseCheatSheetModal } from '../components/tenses/TenseCheatSheetModal';
import { markDailyTask } from '../utils/dailyProgress';
import { SentenceMakingSection } from '../components/tenses/SentenceMakingSection';
import { PracticeSection } from '../components/tenses/PracticeSection';
import { TestSection } from '../components/tenses/TestSection';
import { MistakesSection } from '../components/tenses/MistakesSection';
import { RevisionSection } from '../components/tenses/RevisionSection';
import { InteractiveText } from '../components/smart-word/InteractiveText';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';

type ExampleLevelFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';

const TYPE_LABEL: Record<SentenceType, { label: string; cls: string }> = {
  positive: {
    label: 'Positive',
    cls: 'bg-emerald-700/12 text-emerald-900 border-emerald-700/30',
  },
  negative: {
    label: 'Negative',
    cls: 'bg-red-700/12 text-red-900 border-red-700/30',
  },
  interrogative: {
    label: 'Yes / No',
    cls: 'bg-[#0f5257]/12 text-[#0f5257] border-[#0f5257]/30',
  },
  wh: {
    label: 'WH Question',
    cls: 'bg-[#9a3412]/12 text-[#9a3412] border-[#9a3412]/30',
  },
};

export const TenseLearningPage: React.FC = () => {
  const { tenseId } = useParams<{ tenseId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    getTenseProgress,
    setCurrentSection,
    markSectionComplete,
    toggleBookmark,
    isBookmarked,
  } = useTenses();
  const { speak } = useSpeech();

  const requestedSection = searchParams.get('section') as LearningSection | null;
  const resumeRequested = searchParams.get('resume') === '1';

  const tense = tenseId ? getTenseById(tenseId) : undefined;
  const tenseIndex = useMemo(
    () => (tense ? ALL_TENSES.findIndex((t) => t.id === tense.id) : -1),
    [tense],
  );
  const nextTense =
    tenseIndex >= 0 && tenseIndex < ALL_TENSES.length - 1
      ? ALL_TENSES[tenseIndex + 1]
      : undefined;

  const tenseProg = getTenseProgress(tense?.id ?? '');

  const initialSection: LearningSection =
    requestedSection && SECTION_ORDER.includes(requestedSection)
      ? requestedSection
      : tenseProg.currentSection ?? 'introduction';

  const [activeSection, setActiveSection] = useState<LearningSection>(initialSection);
  const [showHindi, setShowHindi] = useState(true);
  const [showCheatSheet, setShowCheatSheet] = useState(false);
  const [exampleTypeFilter, setExampleTypeFilter] = useState<'all' | SentenceType>('all');
  const [exampleLevelFilter, setExampleLevelFilter] = useState<ExampleLevelFilter>('all');

  useEffect(() => {
    if (tense) {
      if (requestedSection && SECTION_ORDER.includes(requestedSection)) {
        setActiveSection(requestedSection);
        setCurrentSection(tense.id, requestedSection);
      } else {
        const saved = getTenseProgress(tense.id).currentSection;
        setActiveSection(saved || 'introduction');
      }
      setExampleTypeFilter('all');
      setExampleLevelFilter('all');
      markDailyTask('tensesDone');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tense?.id, requestedSection]);

  const handleSelectSection = (section: LearningSection) => {
    if (!tense) return;
    sounds.playClick();
    setActiveSection(section);
    setCurrentSection(tense.id, section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteAndAdvance = (
    completed: LearningSection,
    next?: LearningSection,
  ) => {
    if (!tense) return;
    sounds.playCorrect();
    markSectionComplete(tense.id, completed);
    if (next) {
      setActiveSection(next);
      setCurrentSection(tense.id, next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredExamples = useMemo(() => {
    if (!tense) return [];
    const groups: { type: SentenceType; items: SentenceExample[] }[] = [
      { type: 'positive', items: tense.positives },
      { type: 'negative', items: tense.negatives },
      { type: 'interrogative', items: tense.interrogatives },
      { type: 'wh', items: tense.whQuestions },
    ];

    return groups
      .filter((g) => exampleTypeFilter === 'all' || g.type === exampleTypeFilter)
      .flatMap((g) =>
        g.items
          .filter(
            (ex) => exampleLevelFilter === 'all' || ex.level === exampleLevelFilter,
          )
          .map((example) => ({ type: g.type, example })),
      );
  }, [tense, exampleTypeFilter, exampleLevelFilter]);

  if (!tense) {
    return (
      <div className="fluid-card p-12 flex flex-col items-center justify-center text-center space-y-5">
        <BookOpen className="w-12 h-12 text-slate-500" />
        <h2 className="text-2xl font-extrabold text-white">Tense not found</h2>
        <button
          onClick={() => navigate('/tenses')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#9a3412] text-sm font-bold text-[#fbf5e6]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tenses Book
        </button>
      </div>
    );
  }

  const currentIdx = SECTION_ORDER.indexOf(activeSection);
  const prevSection = currentIdx > 0 ? SECTION_ORDER[currentIdx - 1] : undefined;
  const nextSection =
    currentIdx < SECTION_ORDER.length - 1 ? SECTION_ORDER[currentIdx + 1] : undefined;

  const topSectionTabs: TopTabItem[] = SECTION_ORDER.map((section, idx) => ({
    id: section,
    label: `${idx + 1}. ${SECTION_LABELS[section]}`,
    done: tenseProg.sectionsCompleted.includes(section),
  }));

  return (
    <div className="space-y-5 py-2">
      {/* Top Section Stepper Bar (auto-scrolls active tab & highlights with smooth zoom-pop) */}
      <TopTabBar
        items={topSectionTabs}
        activeId={activeSection}
        onChange={(id) => handleSelectSection(id as LearningSection)}
        maxWidthClass="max-w-5xl"
      />

      {/* Maplitho Cream Paper Book Lesson */}
      <BookPage
        variant="maplitho"
        maxWidthClass="max-w-5xl"
        chapterLabel={`${tense.category.toUpperCase()} TENSE · ${SECTION_LABELS[activeSection]}`}
        title={tense.name}
        hindiTitle={showHindi ? tense.hindiName : undefined}
        pageNumber={currentIdx + 1}
        totalPages={SECTION_ORDER.length}
        onBack={() => navigate('/tenses')}
        backLabel="All 12 Tenses"
        onPrevPage={
          prevSection ? () => handleSelectSection(prevSection) : undefined
        }
        onNextPage={
          nextSection
            ? () => handleCompleteAndAdvance(activeSection, nextSection)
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
            <button
              type="button"
              onClick={() => setShowHindi((h) => !h)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                showHindi
                  ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                  : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793]'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              Hindi: {showHindi ? 'ON' : 'OFF'}
            </button>
          </div>
        }
      >
        {/* 1. INTRODUCTION (Native Maplitho Textbook Layout) */}
        {activeSection === 'introduction' && (
          <div className="space-y-7">
            <div className="p-5 sm:p-6 rounded-xl bg-[#f2e8d0] border border-[#cbb793] space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                Core Idea &amp; Definition
              </p>
              <p className="font-serif text-lg sm:text-xl text-[#1f1912] font-semibold leading-relaxed">
                {tense.definition}
              </p>
              {showHindi && (
                <p className="text-sm sm:text-base text-[#8c3b14] font-hindi font-semibold pt-2.5 border-t border-[#705634]/20">
                  {tense.hindiDefinition}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#1f1912] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#9a3412]" />
                When to Use (कब यूज़ करें)
              </h3>
              <ul className="divide-y divide-[#705634]/15 rounded-xl border border-[#cbb793] bg-[#fbf5e6] overflow-hidden">
                {tense.whenToUse.map((rule, idx) => (
                  <li key={idx} className="p-4 flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#9a3412]/12 border border-[#9a3412]/35 text-[#9a3412] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="font-serif text-base font-bold text-[#1f1912]">
                        {rule}
                      </p>
                      {showHindi && tense.hindiWhenToUse[idx] && (
                        <p className="text-xs sm:text-sm text-[#5c4e3d] font-hindi">
                          {tense.hindiWhenToUse[idx]}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#1f1912]">
                Helping Verbs (हेल्पिंग वर्ब्स)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tense.helpingVerbs.map((hv, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#f3ead3] border border-[#cbb793] p-4 space-y-1"
                  >
                    <span className="text-sm font-mono font-extrabold text-[#0f5257]">
                      {hv.verb}
                    </span>
                    <p className="text-xs sm:text-sm text-[#3f3528]">{hv.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. FORMULA (Printed Grammar Book Structure Table) */}
        {activeSection === 'formula' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#cbb793] overflow-hidden bg-[#fbf5e6]">
              <div className="px-4 py-2.5 bg-[#efe3c8] border-b border-[#c2ab82] text-[11px] font-extrabold uppercase tracking-wider text-[#5c4e3d]">
                Sentence Construction Formulas · सेंटेंस बनाने का फॉर्मूला
              </div>
              <div className="divide-y divide-[#705634]/15">
                {(
                  [
                    {
                      key: 'positive',
                      label: '1. Positive (सिंपल बात)',
                      formula: tense.formula.positive,
                      ex: tense.positives[0],
                    },
                    {
                      key: 'negative',
                      label: '2. Negative (नहीं वाली बात)',
                      formula: tense.formula.negative,
                      ex: tense.negatives[0],
                    },
                    {
                      key: 'interrogative',
                      label: '3. Yes / No Question (क्या वाले सवाल)',
                      formula: tense.formula.interrogative,
                      ex: tense.interrogatives[0],
                    },
                    {
                      key: 'wh',
                      label: '4. WH Question (कब, कहाँ, क्यों, क्या)',
                      formula: tense.formula.wh,
                      ex: tense.whQuestions[0],
                    },
                  ] as const
                ).map((row) => (
                  <div key={row.key} className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#9a3412]">
                        {row.label}
                      </span>
                      {row.ex && (
                        <button
                          type="button"
                          onClick={() => speak(row.ex.english, 0.95)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[11px] font-bold text-[#0f5257]"
                        >
                          <Volume2 className="w-3 h-3" />
                          Listen
                        </button>
                      )}
                    </div>

                    <div className="px-3.5 py-2.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793] font-mono text-xs sm:text-sm font-bold text-[#1f1912]">
                      {row.formula}
                    </div>

                    {row.ex && (
                      <div className="pl-3 border-l-2 border-[#0f5257]/45 space-y-0.5">
                        <p className="font-serif text-sm sm:text-base font-semibold text-[#1f1912]">
                          “{row.ex.english}”
                        </p>
                        {showHindi && (
                          <p className="text-xs sm:text-sm text-[#5c4e3d] font-hindi">
                            {row.ex.hindi}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. EXAMPLES & MINI DIALOGUE (Maplitho Book Ruled List) */}
        {activeSection === 'examples' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#705634]/20">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'positive', label: 'Positive' },
                    { id: 'negative', label: 'Negative' },
                    { id: 'interrogative', label: 'Yes/No' },
                    { id: 'wh', label: 'WH' },
                  ] as { id: 'all' | SentenceType; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExampleTypeFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      exampleTypeFilter === tab.id
                        ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                        : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <select
                value={exampleLevelFilter}
                onChange={(e) => setExampleLevelFilter(e.target.value as ExampleLevelFilter)}
                aria-label="Filter examples by level"
                className="px-3 py-1.5 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-xs font-bold text-[#1f1912]"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="divide-y divide-[#705634]/15 rounded-xl border border-[#cbb793] bg-[#fbf5e6] overflow-hidden">
              {filteredExamples.map(({ type, example }, idx) => {
                const badge = TYPE_LABEL[type];
                const saved = isBookmarked(tense.id, example.english);

                return (
                  <div key={`${type}-${idx}`} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[#7a6b58]">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#f2e8d0] text-[#5c4e3d] capitalize">
                          {example.level}
                        </span>
                        {example.mainVerb && (
                          <span className="text-[11px] font-mono text-[#0f5257]">
                            [{example.helpingVerb ? `${example.helpingVerb} + ` : ''}
                            {example.mainVerb}]
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speak(example.english, 0.95)}
                          className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                          title="Listen"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(tense.id, example.english)}
                          className={`p-1.5 rounded-lg border ${
                            saved
                              ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                              : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d]'
                          }`}
                          title="Bookmark sentence"
                        >
                          {saved ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="pl-6 space-y-1">
                      <div className="font-serif text-base sm:text-lg font-semibold text-[#1f1912]">
                        <InteractiveText text={example.english} />
                      </div>
                      {showHindi && (
                        <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi">
                          {example.hindi}
                        </p>
                      )}
                      {example.explanation && (
                        <p className="text-xs text-[#5c4e3d]">
                          <strong className="text-[#0f5257]">Rule:</strong> {example.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {tense.conversations.length > 0 && (
              <div className="space-y-3 pt-4 border-t-2 border-double border-[#705634]/25">
                <h3 className="font-serif text-lg font-bold text-[#1f1912] flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#0f5257]" />
                  Mini Dialogue (बातचीत में यूज़)
                </h3>
                {tense.conversations.slice(0, 1).map((conv, cIdx) => (
                  <div
                    key={cIdx}
                    className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-4 space-y-3"
                  >
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#9a3412]">
                      {conv.context}
                    </p>
                    <div className="divide-y divide-[#705634]/15">
                      {conv.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <span className="text-[11px] font-extrabold text-[#0f5257] uppercase">
                              {line.speaker}:
                            </span>
                            <div className="font-serif text-sm sm:text-base font-semibold text-[#1f1912]">
                              <InteractiveText text={line.english} />
                            </div>
                            {showHindi && (
                              <p className="text-xs text-[#5c4e3d] font-hindi">
                                {line.hindi}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speak(line.english, 0.95)}
                            className="p-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] shrink-0"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Direct CTA to Hindi -> English Sentence Making */}
            <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-serif font-bold text-base text-[#1f1912]">
                  Ready to make sentences yourself?
                </p>
                <p className="text-xs text-[#5c4e3d] font-hindi">
                  अब हिंदी वाक्य देखकर खुद English में वाक्य लिखने का अभ्यास करें!
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCompleteAndAdvance('examples', 'sentences')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#9a3412] hover:bg-[#7c2d12] text-xs font-bold text-[#fbf5e6] shrink-0 transition-colors"
              >
                <PenLine className="w-3.5 h-3.5" />
                Start Making Sentences
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 4. MAKE SENTENCES (Hindi -> English Writing Practice) */}
        {activeSection === 'sentences' && (
          <div className="maplitho-workbook">
            <SentenceMakingSection
              key={`${tense.id}-sentences`}
              tense={tense}
              showHindi={showHindi}
              autoResume={resumeRequested || true}
              onCompleteSection={() => handleCompleteAndAdvance('sentences', 'practice')}
            />
          </div>
        )}

        {/* 5–8. PRACTICE, TEST, MISTAKES, REVISION (Maplitho Workbook Pages) */}
        {activeSection === 'practice' && (
          <div className="maplitho-workbook">
            <PracticeSection
              key={`${tense.id}-practice`}
              tense={tense}
              showHindi={showHindi}
              onCompleteSection={() => handleCompleteAndAdvance('practice', 'test')}
            />
          </div>
        )}

        {activeSection === 'test' && (
          <div className="maplitho-workbook">
            <TestSection
              key={`${tense.id}-test`}
              tense={tense}
              showHindi={showHindi}
              onContinueNext={() => handleCompleteAndAdvance('test', 'mistakes')}
            />
          </div>
        )}

        {activeSection === 'mistakes' && (
          <div className="maplitho-workbook">
            <MistakesSection
              tense={tense}
              showHindi={showHindi}
              onCompleteSection={() => handleCompleteAndAdvance('mistakes', 'revision')}
            />
          </div>
        )}

        {activeSection === 'revision' && (
          <div className="maplitho-workbook">
            <RevisionSection
              tense={tense}
              showHindi={showHindi}
              isCompleted={tenseProg.sectionsCompleted.includes('revision')}
              onCompleteTense={() => markSectionComplete(tense.id, 'revision')}
              nextTense={nextTense}
              onGoToNextTense={() => nextTense && navigate(`/tenses/${nextTense.id}`)}
            />
          </div>
        )}
      </BookPage>

      <TenseCheatSheetModal
        open={showCheatSheet}
        onClose={() => setShowCheatSheet(false)}
      />
    </div>
  );
};

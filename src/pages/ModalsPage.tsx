import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  HelpCircle,
  Layers,
  Link2,
  Sparkles,
  Table2,
  Volume2,
  X,
} from 'lucide-react';
import {
  getTodaysDailyModule,
  MODAL_CATEGORIES,
} from '../data/modalsData';
import {
  ALL_CONNECTORS,
  CONNECTOR_CATEGORIES,
} from '../data/connectorsData';
import {
  ConnectorCategoryId,
  ConnectorItem,
  ConnectorType,
  ModalCategoryId,
  ModalItem,
} from '../types/modals.types';
import { useModals } from '../context/ModalsContext';
import { useAdmin } from '../context/AdminContext';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';
import { BookPage } from '../components/common/BookPage';
import { InteractiveText } from '../components/smart-word/InteractiveText';
import { DailyModalModuleView } from '../components/modals/DailyModalModuleView';

type StudioSection = 'modals' | 'connectors';
type ModalLessonTab = 'uses' | 'sentences' | 'formulas' | 'quiz';

const CONNECTOR_TYPE_LABEL: Record<ConnectorType, string> = {
  coordinating: 'Coordinating',
  subordinating: 'Subordinating',
  correlative: 'Correlative Pair',
  transition: 'Transition',
};

const SENTENCE_BADGE: Record<string, { label: string; cls: string }> = {
  positive: {
    label: 'Positive',
    cls: 'bg-emerald-700/12 text-emerald-900 border-emerald-700/30',
  },
  negative: {
    label: 'Negative',
    cls: 'bg-red-700/12 text-red-900 border-red-700/30',
  },
  question: {
    label: 'Question',
    cls: 'bg-[#0f5257]/12 text-[#0f5257] border-[#0f5257]/30',
  },
  conversation: {
    label: 'Conversation',
    cls: 'bg-[#9a3412]/12 text-[#9a3412] border-[#9a3412]/30',
  },
};

export const ModalsPage: React.FC = () => {
  const {
    isModalLearned,
    toggleModalLearned,
    isConnectorLearned,
    toggleConnectorLearned,
    isSentenceBookmarked,
    toggleSentenceBookmark,
    isDailyModuleCompleted,
    recordQuizAttempt,
  } = useModals();
  const { speak } = useSpeech();
  const { allModals } = useAdmin();
  const findModalById = (id: string) => allModals.find((m) => m.id === id);

  const [activeSection, setActiveSection] = useState<StudioSection>('modals');
  const [selectedCategoryId, setSelectedCategoryId] = useState<'all' | ModalCategoryId>('all');
  const [selectedConnectorCategoryId, setSelectedConnectorCategoryId] = useState<'all' | ConnectorCategoryId>('all');
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [activeConnectorId, setActiveConnectorId] = useState<string | null>(null);
  const [lessonTab, setLessonTab] = useState<ModalLessonTab>('uses');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showDailyBook, setShowDailyBook] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const todaysModule = useMemo(() => getTodaysDailyModule(), []);
  const isTodayDone = isDailyModuleCompleted(todaysModule.id);

  const activeCategory = useMemo(
    () =>
      selectedCategoryId === 'all'
        ? null
        : MODAL_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? null,
    [selectedCategoryId],
  );

  const activeConnectorCategory = useMemo(
    () =>
      selectedConnectorCategoryId === 'all'
        ? null
        : CONNECTOR_CATEGORIES.find((c) => c.id === selectedConnectorCategoryId) ?? null,
    [selectedConnectorCategoryId],
  );

  const visibleModals = useMemo(() => {
    if (!activeCategory) return allModals;
    const byCat = allModals.filter((m) => m.categories.includes(activeCategory.id));
    if (byCat.length > 0) return byCat;
    return activeCategory.modalIds
      .map((id) => findModalById(id))
      .filter((m): m is ModalItem => Boolean(m));
  }, [activeCategory, allModals]);

  const visibleConnectors = useMemo(() => {
    if (!activeConnectorCategory) return ALL_CONNECTORS;
    const byCat = ALL_CONNECTORS.filter((c) =>
      c.categories.includes(activeConnectorCategory.id),
    );
    if (byCat.length > 0) return byCat;
    return activeConnectorCategory.connectorIds
      .map((id) => ALL_CONNECTORS.find((c) => c.id === id))
      .filter((c): c is ConnectorItem => Boolean(c));
  }, [activeConnectorCategory]);

  const activeModalIndex = useMemo(() => {
    if (!activeModalId) return -1;
    const inVisible = visibleModals.findIndex((m) => m.id === activeModalId);
    return inVisible >= 0 ? inVisible : allModals.findIndex((m) => m.id === activeModalId);
  }, [activeModalId, visibleModals, allModals]);

  const activeModalList = useMemo(() => {
    if (!activeModalId) return visibleModals;
    return visibleModals.some((m) => m.id === activeModalId) ? visibleModals : allModals;
  }, [activeModalId, visibleModals, allModals]);

  const activeModal =
    activeModalId !== null ? activeModalList[activeModalIndex] ?? findModalById(activeModalId) ?? null : null;

  const activeConnectorIndex = useMemo(() => {
    if (!activeConnectorId) return -1;
    const inVisible = visibleConnectors.findIndex((c) => c.id === activeConnectorId);
    return inVisible >= 0
      ? inVisible
      : ALL_CONNECTORS.findIndex((c) => c.id === activeConnectorId);
  }, [activeConnectorId, visibleConnectors]);

  const activeConnectorList = useMemo(() => {
    if (!activeConnectorId) return visibleConnectors;
    return visibleConnectors.some((c) => c.id === activeConnectorId)
      ? visibleConnectors
      : ALL_CONNECTORS;
  }, [activeConnectorId, visibleConnectors]);

  const activeConnector =
    activeConnectorId !== null
      ? activeConnectorList[activeConnectorIndex] ??
        ALL_CONNECTORS.find((c) => c.id === activeConnectorId) ??
        null
      : null;

  const switchSection = (section: StudioSection) => {
    sounds.playClick();
    setActiveSection(section);
    setShowDailyBook(false);
    setShowCheatSheet(false);
    setActiveModalId(null);
    setActiveConnectorId(null);
    setSelectedAnswers({});
  };

  const openModalLesson = (modal: ModalItem, tab: ModalLessonTab = 'uses') => {
    setActiveSection('modals');
    setShowDailyBook(false);
    setShowCheatSheet(false);
    setActiveConnectorId(null);
    setActiveModalId(modal.id);
    setLessonTab(tab);
    setSelectedAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openConnectorLesson = (
    connector: ConnectorItem,
    tab: ModalLessonTab = 'uses',
  ) => {
    setActiveSection('connectors');
    setShowDailyBook(false);
    setShowCheatSheet(false);
    setActiveModalId(null);
    setActiveConnectorId(connector.id);
    setLessonTab(tab);
    setSelectedAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionId: string, option: string, correct: string) => {
    if (selectedAnswers[questionId]) return;
    if (option === correct) sounds.playCorrect();
    else sounds.playIncorrect();
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }));
    recordQuizAttempt(option === correct);
  };

  const learnedTotal = allModals.filter((m) => isModalLearned(m.id)).length;
  const learnedConnectorsTotal = ALL_CONNECTORS.filter((c) =>
    isConnectorLearned(c.id),
  ).length;

  const activeLesson = activeSection === 'connectors' ? activeConnector : activeModal;
  const isLessonConnector = activeSection === 'connectors' && activeConnector !== null;
  const isCurrentLessonLearned = activeLesson
    ? isLessonConnector
      ? isConnectorLearned(activeLesson.id)
      : isModalLearned(activeLesson.id)
    : false;

  const toggleCurrentLessonLearned = () => {
    if (!activeLesson) return;
    sounds.playClick();
    if (isLessonConnector) {
      toggleConnectorLearned(activeLesson.id);
    } else {
      toggleModalLearned(activeLesson.id);
    }
  };

  const formulaRows = activeConnector
    ? [
        { label: 'Start of Sentence', value: activeConnector.formula.startOfSentence },
        { label: 'Middle of Sentence', value: activeConnector.formula.middleOfSentence },
        { label: 'Punctuation & Rule', value: activeConnector.formula.punctuationRule },
      ]
    : activeModal
    ? [
        { label: 'Positive', value: activeModal.formula.positive },
        { label: 'Negative', value: activeModal.formula.negative },
        { label: 'Question', value: activeModal.formula.question },
      ]
    : [];

  return (
    <div className="w-full py-2">
      {/* ── VIEW A: DAILY MODAL LESSON BOOK PAGE ── */}
      {showDailyBook ? (
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          runningBookTitle="ENGLIFY · DAILY MODALS WORKBOOK"
          chapterLabel={`Day ${todaysModule.dayNumber} · Daily Practice`}
          title={todaysModule.title}
          hindiTitle={todaysModule.hindiTitle}
          subtitle={todaysModule.subtitle}
          onBack={() => setShowDailyBook(false)}
          backLabel="All Modals Book"
        >
          <div className="maplitho-workbook">
            <DailyModalModuleView onOpenModal={(m) => openModalLesson(m)} />
          </div>
        </BookPage>
      ) : activeLesson ? (
        /* ── VIEW B: OPEN MODAL OR CONNECTOR GRAMMAR BOOK PAGE (Maplitho Paper) ── */
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-4xl"
          runningBookTitle={
            isLessonConnector && activeConnector
              ? `CONNECTORS GRAMMAR BOOK · ${activeConnector.word.toUpperCase()}`
              : activeModal
              ? `MODALS GRAMMAR BOOK · ${activeModal.word.toUpperCase()}`
              : 'ENGLIFY GRAMMAR BOOK'
          }
          chapterLabel={
            isLessonConnector && activeConnector
              ? `${CONNECTOR_TYPE_LABEL[activeConnector.type]} Connector · ${activeConnector.cefrLevel} Level · ${activeConnector.toneLabel}`
              : activeModal
              ? `${activeModal.type === 'pure' ? 'Pure Modal' : 'Semi-Modal'} · ${activeModal.cefrLevel} Level${activeModal.strengthLabel ? ` · ${activeModal.strengthLabel}` : ''}`
              : ''
          }
          title={
            isLessonConnector && activeConnector
              ? `${activeConnector.word} (${activeConnector.relatedForms})`
              : activeModal
              ? `${activeModal.word} (${activeModal.pastOrNegativeForm})`
              : ''
          }
          hindiTitle={activeLesson.hindiMeaning}
          subtitle={activeLesson.meaning}
          pageNumber={
            isLessonConnector
              ? activeConnectorIndex >= 0
                ? activeConnectorIndex + 1
                : 1
              : activeModalIndex >= 0
              ? activeModalIndex + 1
              : 1
          }
          totalPages={
            isLessonConnector ? activeConnectorList.length : activeModalList.length
          }
          onBack={() => {
            setActiveModalId(null);
            setActiveConnectorId(null);
          }}
          backLabel={isLessonConnector ? 'Connectors Index' : 'Modals Index'}
          onPrevPage={
            isLessonConnector
              ? activeConnectorIndex > 0
                ? () =>
                    openConnectorLesson(
                      activeConnectorList[activeConnectorIndex - 1],
                      'uses',
                    )
                : undefined
              : activeModalIndex > 0
              ? () => openModalLesson(activeModalList[activeModalIndex - 1], 'uses')
              : undefined
          }
          onNextPage={
            isLessonConnector
              ? activeConnectorIndex >= 0 &&
                activeConnectorIndex < activeConnectorList.length - 1
                ? () =>
                    openConnectorLesson(
                      activeConnectorList[activeConnectorIndex + 1],
                      'uses',
                    )
                : undefined
              : activeModalIndex >= 0 && activeModalIndex < activeModalList.length - 1
              ? () => openModalLesson(activeModalList[activeModalIndex + 1], 'uses')
              : undefined
          }
          headerActions={
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => speak(activeLesson.word.replace(/\s*\/\s*/g, ', '))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold shadow-sm transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Speak
              </button>
              <button
                type="button"
                onClick={toggleCurrentLessonLearned}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  isCurrentLessonLearned
                    ? 'bg-emerald-700 text-[#fbf5e6] border-emerald-800 shadow-sm'
                    : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#f2e8d0]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCurrentLessonLearned ? 'Learned' : 'Mark Learned'}
              </button>
            </div>
          }
        >
          {/* Lesson Section Tabs inside Maplitho Sheet */}
          <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
            {(
              [
                { id: 'uses', label: `Uses & Rules (${activeLesson.uses.length})` },
                { id: 'sentences', label: `Examples (${activeLesson.sentences.length})` },
                { id: 'formulas', label: 'Formulas & Mistakes' },
                { id: 'quiz', label: `Practice Quiz (${activeLesson.quiz.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLessonTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  lessonTab === tab.id
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                    : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: USES & RULES */}
          {lessonTab === 'uses' && (
            <div className="space-y-4">
              <div className="divide-y divide-[#705634]/15 rounded-xl border border-[#cbb793] bg-[#fbf5e6] overflow-hidden">
                {activeLesson.uses.map((u, idx) => (
                  <div key={idx} className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="w-6 h-6 rounded-full bg-[#9a3412]/12 border border-[#9a3412]/35 text-[#9a3412] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#1f1912]">
                          {u.title}
                        </h3>
                        {u.tone && (
                          <span className="px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] text-[10px] font-bold uppercase">
                            {u.tone}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(u.example)}
                        className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] shrink-0"
                        title="Listen example"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold pl-8">
                      {u.hindiTitle}
                    </p>
                    <p className="text-sm text-[#3f3528] pl-8 leading-relaxed">
                      {u.explanation}
                    </p>

                    <div className="ml-8 pl-3.5 border-l-2 border-[#0f5257]/50 space-y-0.5">
                      <div className="font-serif text-sm sm:text-base font-semibold text-[#1f1912]">
                        <InteractiveText text={u.example} />
                      </div>
                      <p className="text-xs text-[#5c4e3d] font-hindi">
                        {u.exampleHindi}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: EXAMPLE SENTENCES */}
          {lessonTab === 'sentences' && (
            <div className="divide-y divide-[#705634]/15 rounded-xl border border-[#cbb793] bg-[#fbf5e6] overflow-hidden">
              {activeLesson.sentences.map((s, idx) => {
                const badge = SENTENCE_BADGE[s.type] ?? SENTENCE_BADGE.positive;
                const saved = isSentenceBookmarked(s.id);

                return (
                  <div key={s.id} className="p-4 space-y-2">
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
                        <span className="text-[11px] font-semibold text-[#5c4e3d]">
                          {s.situation}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speak(s.english, 0.95)}
                          className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                          title="Listen"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSentenceBookmark(s.id)}
                          className={`p-1.5 rounded-lg border ${
                            saved
                              ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                              : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d]'
                          }`}
                          title="Bookmark sentence"
                        >
                          <Bookmark
                            className="w-3.5 h-3.5"
                            fill={saved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="pl-6 space-y-1">
                      <div className="font-serif text-base sm:text-lg font-semibold text-[#1f1912]">
                        <InteractiveText text={s.english} />
                      </div>
                      <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi">
                        {s.hindi}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: FORMULAS & COMMON MISTAKES */}
          {lessonTab === 'formulas' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#cbb793] overflow-hidden bg-[#fbf5e6]">
                <div className="px-4 py-2.5 bg-[#efe3c8] border-b border-[#c2ab82] text-[11px] font-extrabold uppercase tracking-wider text-[#5c4e3d]">
                  {isLessonConnector
                    ? 'Sentence Placement & Punctuation Rules'
                    : 'Sentence Structure Formulas'}
                </div>
                <div className="divide-y divide-[#705634]/15">
                  {formulaRows.map((f) => (
                    <div
                      key={f.label}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#9a3412] shrink-0">
                        {f.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg bg-[#f2e8d0] border border-[#cbb793] text-[#1f1912]">
                        {f.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {activeLesson.commonMistakes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#1f1912] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#9a3412]" />
                    Common Mistakes to Avoid
                  </h3>
                  <div className="space-y-3">
                    {activeLesson.commonMistakes.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-[#f3ead3] border border-[#cbb793] p-4 space-y-2"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                          <div className="p-2.5 rounded-lg bg-red-700/10 border border-red-700/25 text-red-950">
                            <span className="font-extrabold mr-1.5">✗ Wrong:</span>
                            <span className="line-through">{m.wrong}</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-emerald-700/10 border border-emerald-700/25 text-emerald-950">
                            <span className="font-extrabold mr-1.5">✓ Right:</span>
                            <span className="font-bold">{m.right}</span>
                          </div>
                        </div>
                        <p className="text-xs text-[#4e4234] font-medium">
                          <strong className="text-[#9a3412]">Why:</strong> {m.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PRACTICE QUIZ */}
          {lessonTab === 'quiz' && (
            <div className="space-y-4">
              {activeLesson.quiz.map((q, idx) => {
                const picked = selectedAnswers[q.id];
                const answered = Boolean(picked);

                return (
                  <div
                    key={q.id}
                    className="rounded-xl bg-[#f5edd9] border border-[#cbb793] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-[#9a3412] shrink-0 mt-1" />
                      <div>
                        <p className="font-serif text-base font-bold text-[#1f1912]">
                          {idx + 1}. {q.prompt}
                        </p>
                        {q.hindiHint && (
                          <p className="text-xs text-[#6e5d49] font-hindi mt-0.5">
                            Hint: {q.hindiHint}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const isPicked = picked === opt;
                        const isCorrect = opt === q.correctAnswer;

                        let cls =
                          'bg-[#fbf5e6] border-[#cbb793] text-[#1f1912] hover:bg-[#e9dcc0]';
                        if (answered) {
                          if (isCorrect) {
                            cls =
                              'bg-emerald-700/15 border-emerald-700/55 text-emerald-950 font-bold';
                          } else if (isPicked) {
                            cls = 'bg-red-700/15 border-red-700/55 text-red-950';
                          } else {
                            cls = 'bg-[#fbf5e6]/60 border-[#cbb793]/40 text-[#7a6b58]';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() => handleSelectOption(q.id, opt, q.correctAnswer)}
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="p-3 rounded-lg bg-[#0f5257]/10 border border-[#0f5257]/25 text-xs text-[#0f5257]">
                        <strong>Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </BookPage>
      ) : (
        /* ── VIEW C: MODALS & CONNECTORS GRAMMAR BOOK TABLE OF CONTENTS ── */
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          runningBookTitle={
            activeSection === 'connectors'
              ? 'ENGLIFY · ENGLISH CONNECTORS GRAMMAR BOOK'
              : 'ENGLIFY · ENGLISH MODALS GRAMMAR BOOK'
          }
          chapterLabel={
            activeSection === 'connectors'
              ? `Connectors Handbook · ${ALL_CONNECTORS.length} Connectors · ${learnedConnectorsTotal}/${ALL_CONNECTORS.length} Learned`
              : `Modals Handbook · ${allModals.length} Modals · ${learnedTotal}/${allModals.length} Learned`
          }
          title={
            activeSection === 'connectors'
              ? activeConnectorCategory
                ? activeConnectorCategory.name
                : 'All English Sentence Connectors'
              : activeCategory
              ? activeCategory.name
              : 'All English Modal Verbs'
          }
          hindiTitle={
            activeSection === 'connectors'
              ? activeConnectorCategory
                ? activeConnectorCategory.hindiName
                : 'वाक्यों को जोड़ने वाले शब्द (And, But, Although, Because, However...)'
              : activeCategory
              ? activeCategory.hindiName
              : 'इंग्लिश मॉडल्स की पूरी किताब (Can, Could, Should, Must...)'
          }
          subtitle={
            activeSection === 'connectors'
              ? activeConnectorCategory
                ? activeConnectorCategory.comparisonTip
                : 'Pick a category or tap any connector below to open its book page with uses, examples, comma rules & quiz.'
              : activeCategory
              ? activeCategory.comparisonTip
              : 'Pick a category or tap any modal verb below to open its book page with uses, examples, formulas & quiz.'
          }
          pageNumber={1}
          totalPages={1}
          headerActions={
            <div className="flex items-center gap-2 flex-wrap">
              {activeSection === 'modals' && (
                <button
                  type="button"
                  onClick={() => setShowDailyBook(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold shadow-sm transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  {isTodayDone ? 'Review Daily' : "Today's Lesson"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowCheatSheet(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#0f5257] shadow-sm transition-colors"
              >
                <Table2 className="w-3.5 h-3.5" />
                {activeSection === 'connectors' ? 'Connectors Cheat Sheet' : 'Cheat Sheet'}
              </button>
            </div>
          }
        >
          {/* ── SECTION SWITCHER: MODALS vs CONNECTORS ── */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-[#f3ead3] border border-[#c5b08a]">
            <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#fbf5e6] border border-[#cbb793] self-start">
              <button
                type="button"
                onClick={() => switchSection('modals')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all ${
                  activeSection === 'modals'
                    ? 'bg-[#9a3412] text-[#fbf5e6] shadow-sm'
                    : 'text-[#4e4234] hover:bg-[#f2e8d0]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Modals ({allModals.length})</span>
              </button>
              <button
                type="button"
                onClick={() => switchSection('connectors')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all ${
                  activeSection === 'connectors'
                    ? 'bg-[#0f5257] text-[#fbf5e6] shadow-sm'
                    : 'text-[#4e4234] hover:bg-[#f2e8d0]'
                }`}
              >
                <Link2 className="w-4 h-4" />
                <span>Connectors ({ALL_CONNECTORS.length})</span>
              </button>
            </div>

            <p className="text-xs font-medium text-[#5c4e3d]">
              {activeSection === 'modals'
                ? 'Showing Modal Verbs — switch to Connectors to master linking words.'
                : 'Showing Sentence Connectors — switch back to Modals anytime.'}
            </p>
          </div>

          {activeSection === 'modals' ? (
            <>
              {/* Category Filter Tabs inside Maplitho Sheet (MODALS) */}
              <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
                <button
                  type="button"
                  onClick={() => setSelectedCategoryId('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    selectedCategoryId === 'all'
                      ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                      : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                  }`}
                >
                  All Modals ({allModals.length})
                </button>
                {MODAL_CATEGORIES.map((cat) => {
                  const active = cat.id === selectedCategoryId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        active
                          ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                          : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                      }`}
                    >
                      {cat.name} ({cat.modalIds.length})
                    </button>
                  );
                })}
              </div>

              {/* Printed Book List of Modals */}
              <div className="divide-y divide-[#705634]/15">
                {visibleModals.map((modal, idx) => {
                  const learned = isModalLearned(modal.id);
                  const sample = modal.sentences[0];

                  return (
                    <div
                      key={modal.id}
                      onClick={() => openModalLesson(modal)}
                      className="group py-5 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/65 -mx-3 px-3 rounded-xl transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#7a6b58]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                              {modal.word}
                            </h2>
                            <span className="font-mono text-xs text-[#6e5d49]">
                              ({modal.pastOrNegativeForm})
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speak(modal.word);
                              }}
                              className="p-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                              title={`Pronounce ${modal.word}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] text-[10px] font-bold">
                              {modal.cefrLevel} · {modal.type === 'pure' ? 'Pure' : 'Semi'}
                            </span>
                            {learned && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/30">
                                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                                Learned
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-[#8c3b14] font-hindi font-semibold">
                            {modal.hindiMeaning}
                          </p>
                          <p className="text-sm text-[#3f3528] leading-relaxed">
                            {modal.meaning}
                          </p>

                          {sample && (
                            <p className="font-serif italic text-xs sm:text-sm text-[#1f1912] pl-3 border-l-2 border-[#9a3412]/45">
                              “{sample.english}”{' '}
                              <span className="not-italic font-hindi text-[#6e5d49] ml-1">
                                — {sample.hindi}
                              </span>
                            </p>
                          )}

                          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                            <Sparkles className="w-3 h-3 text-[#9a3412]" />
                            {modal.uses.slice(0, 3).map((u, uIdx) => (
                              <span
                                key={uIdx}
                                className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f2e8d0] border border-[#cbb793] text-[#4e4234]"
                              >
                                {u.title}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="shrink-0 self-start md:self-center">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                            <BookOpen className="w-3.5 h-3.5" />
                            Open Lesson
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Category Filter Tabs inside Maplitho Sheet (CONNECTORS) */}
              <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
                <button
                  type="button"
                  onClick={() => setSelectedConnectorCategoryId('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    selectedConnectorCategoryId === 'all'
                      ? 'bg-[#0f5257] text-[#fbf5e6] border-[#0f5257] shadow-sm'
                      : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                  }`}
                >
                  All Connectors ({ALL_CONNECTORS.length})
                </button>
                {CONNECTOR_CATEGORIES.map((cat) => {
                  const active = cat.id === selectedConnectorCategoryId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedConnectorCategoryId(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        active
                          ? 'bg-[#0f5257] text-[#fbf5e6] border-[#0f5257] shadow-sm'
                          : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                      }`}
                    >
                      {cat.name} ({cat.connectorIds.length})
                    </button>
                  );
                })}
              </div>

              {/* Printed Book List of Connectors */}
              <div className="divide-y divide-[#705634]/15">
                {visibleConnectors.map((conn, idx) => {
                  const learned = isConnectorLearned(conn.id);
                  const sample = conn.sentences[0];

                  return (
                    <div
                      key={conn.id}
                      onClick={() => openConnectorLesson(conn)}
                      className="group py-5 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/65 -mx-3 px-3 rounded-xl transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#7a6b58]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912] group-hover:text-[#0f5257] transition-colors">
                              {conn.word}
                            </h2>
                            <span className="font-mono text-xs text-[#6e5d49]">
                              ({conn.relatedForms})
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speak(conn.word.replace(/\s*\/\s*/g, ', '));
                              }}
                              className="p-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                              title={`Pronounce ${conn.word}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257] text-[10px] font-bold">
                              {conn.cefrLevel} · {CONNECTOR_TYPE_LABEL[conn.type]}
                            </span>
                            {learned && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/30">
                                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                                Learned
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-[#8c3b14] font-hindi font-semibold">
                            {conn.hindiMeaning}
                          </p>
                          <p className="text-sm text-[#3f3528] leading-relaxed">
                            {conn.meaning}
                          </p>

                          {sample && (
                            <p className="font-serif italic text-xs sm:text-sm text-[#1f1912] pl-3 border-l-2 border-[#0f5257]/45">
                              “{sample.english}”{' '}
                              <span className="not-italic font-hindi text-[#6e5d49] ml-1">
                                — {sample.hindi}
                              </span>
                            </p>
                          )}

                          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                            <Sparkles className="w-3 h-3 text-[#0f5257]" />
                            {conn.uses.slice(0, 3).map((u, uIdx) => (
                              <span
                                key={uIdx}
                                className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f2e8d0] border border-[#cbb793] text-[#4e4234]"
                              >
                                {u.title}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="shrink-0 self-start md:self-center">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0f5257] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#0b3e42] transition-colors shadow-sm">
                            <BookOpen className="w-3.5 h-3.5" />
                            Open Lesson
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </BookPage>
      )}

      {/* Cheat Sheet Modal on Maplitho Paper (adapts to Modals or Connectors) */}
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
                  {activeSection === 'connectors'
                    ? `All ${ALL_CONNECTORS.length} Connectors Complete Cheat Sheet`
                    : `All ${allModals.length} Modals Complete Cheat Sheet`}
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
              {activeSection === 'connectors' ? (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                      <th className="py-2.5 px-3">Connector</th>
                      <th className="py-2.5 px-3">Hindi Meaning</th>
                      <th className="py-2.5 px-3">Main Uses</th>
                      <th className="py-2.5 px-3">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#705634]/15">
                    {ALL_CONNECTORS.map((c) => (
                      <tr
                        key={c.id}
                        onClick={() => openConnectorLesson(c)}
                        className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                      >
                        <td className="py-3.5 px-3 align-top">
                          <span className="font-serif font-bold text-[#1f1912] group-hover:text-[#0f5257] transition-colors">
                            {c.word}
                          </span>
                          <span className="block text-[10px] text-[#6e5d49]">
                            {c.cefrLevel} · {CONNECTOR_TYPE_LABEL[c.type]}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 align-top text-[#8c3b14] font-hindi font-semibold">
                          {c.hindiMeaning}
                        </td>
                        <td className="py-3.5 px-3 align-top text-[#3f3528]">
                          {c.uses.map((u) => u.title).join(', ')}
                        </td>
                        <td className="py-3.5 px-3 align-top font-serif italic text-[#0f5257]">
                          “{c.sentences[0]?.english}”
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                      <th className="py-2.5 px-3">Modal</th>
                      <th className="py-2.5 px-3">Hindi Meaning</th>
                      <th className="py-2.5 px-3">Main Uses</th>
                      <th className="py-2.5 px-3">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#705634]/15">
                    {allModals.map((m) => (
                      <tr
                        key={m.id}
                        onClick={() => openModalLesson(m)}
                        className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                      >
                        <td className="py-3.5 px-3 align-top">
                          <span className="font-serif font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                            {m.word}
                          </span>
                          <span className="block text-[10px] text-[#6e5d49]">
                            {m.cefrLevel} · {m.type}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 align-top text-[#8c3b14] font-hindi font-semibold">
                          {m.hindiMeaning}
                        </td>
                        <td className="py-3.5 px-3 align-top text-[#3f3528]">
                          {m.uses.map((u) => u.title).join(', ')}
                        </td>
                        <td className="py-3.5 px-3 align-top font-serif italic text-[#0f5257]">
                          “{m.sentences[0]?.english}”
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

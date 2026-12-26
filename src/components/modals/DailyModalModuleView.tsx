import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  DAILY_MODAL_MODULES,
  getModalById,
  getModalCategoryById,
  getTodaysDailyModule,
} from '../../data/modalsData';
import { useModals } from '../../context/ModalsContext';
import { useSpeech } from '../../hooks/useSpeech';
import { ModalItem } from '../../types/modals.types';

interface DailyModalModuleViewProps {
  onOpenModal: (modal: ModalItem) => void;
}

export const DailyModalModuleView: React.FC<DailyModalModuleViewProps> = ({
  onOpenModal,
}) => {
  const {
    progress,
    isDailyModuleCompleted,
    completeDailyModule,
    recordQuizAttempt,
  } = useModals();
  const { speak } = useSpeech();

  const todaysModule = useMemo(() => getTodaysDailyModule(), []);
  const [selectedDayId, setSelectedDayId] = useState<string>(todaysModule.id);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const activeModule = useMemo(
    () =>
      DAILY_MODAL_MODULES.find((m) => m.id === selectedDayId) ?? todaysModule,
    [selectedDayId, todaysModule],
  );

  const isTodaySelected = activeModule.id === todaysModule.id;
  const isCompleted = isDailyModuleCompleted(activeModule.id);
  const category = getModalCategoryById(activeModule.categoryId);

  const handleQuizPick = (qId: string, option: string, correct: string) => {
    if (answers[qId]) return;
    const next = { ...answers, [qId]: option };
    setAnswers(next);
    recordQuizAttempt(option === correct);

    // If all questions in this module have now been answered, auto-complete the daily module
    const allAnswered = activeModule.dailyQuiz.every((q) => Boolean(next[q.id]));
    if (allAnswered && !isCompleted) {
      completeDailyModule(activeModule.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* 14-Day Module Selector Strip */}
      <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-300" />
            <h3 className="text-sm font-bold text-white">
              Daily Learning Roadmap (New Module Every Day)
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/35 font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              {progress.dailyStreak} Day Streak
            </span>
            <span className="text-white/55 font-medium">
              {progress.completedDailyModuleIds.length}/{DAILY_MODAL_MODULES.length} done
            </span>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {DAILY_MODAL_MODULES.map((mod) => {
            const selected = mod.id === activeModule.id;
            const done = isDailyModuleCompleted(mod.id);
            const isToday = mod.id === todaysModule.id;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setSelectedDayId(mod.id);
                  setAnswers({});
                }}
                className={`relative shrink-0 px-3.5 py-2.5 rounded-2xl border text-left transition-all min-w-[104px] ${
                  selected
                    ? 'bg-gradient-to-br from-indigo-500/35 to-violet-500/25 border-indigo-400 text-white shadow-[0_8px_20px_-6px_rgba(99,102,241,0.55)]'
                    : done
                    ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100 hover:bg-emerald-500/20'
                    : 'bg-white/[0.04] border-white/10 text-white/70 hover:bg-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">
                    Day {mod.dayNumber}
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <p className="text-[11px] text-white/65 line-clamp-1 mt-0.5">
                  {mod.focusModalIds.join(', ')}
                </p>
                {isToday && (
                  <span className="inline-block mt-1 text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400/25 text-amber-200 border border-amber-400/40">
                    Today
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Daily Module Spotlight Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500/15 via-[#0e1424] to-violet-950/30 border border-indigo-400/30 p-6 sm:p-7 space-y-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/40">
                <Sparkles className="w-3.5 h-3.5" />
                {isTodaySelected
                  ? `Today's Fresh Module · Day ${activeModule.dayNumber}`
                  : `Daily Module · Day ${activeModule.dayNumber}`}
              </span>
              {category && (
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/80 border border-white/15">
                  Category: {category.name}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] text-white/60">
                <Clock className="w-3.5 h-3.5" />~{activeModule.estimatedMinutes} min
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {activeModule.title}
            </h2>
            <p className="text-sm text-amber-200/90 font-hindi">{activeModule.hindiTitle}</p>
            <p className="text-sm text-white/70 max-w-3xl">{activeModule.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => completeDailyModule(activeModule.id)}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all ${
              isCompleted
                ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/45'
                : 'bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white border-indigo-400 shadow-lg'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Module Completed' : 'Complete Today’s Module'}
          </button>
        </div>

        {/* Focus Modals Quick-Inspect */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-white/50 mr-1">
            Modals in today’s lesson:
          </span>
          {activeModule.focusModalIds.map((mId) => {
            const modalObj = getModalById(mId);
            if (!modalObj) return null;
            return (
              <button
                key={mId}
                type="button"
                onClick={() => onOpenModal(modalObj)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/15 transition-all"
              >
                <span>{modalObj.word}</span>
                <span className="text-white/55 font-hindi font-normal">
                  ({modalObj.hindiMeaning.split('(')[0].trim()})
                </span>
              </button>
            );
          })}
        </div>

        {/* Key Takeaways */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Key Takeaways (Concept & Meaning)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeModule.keyTakeaways.map((tk, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#070a12]/70 border border-white/10 p-4 space-y-1.5"
              >
                <p className="text-sm font-semibold text-white">{tk.point}</p>
                <p className="text-xs text-white/65 font-hindi">{tk.hindiPoint}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Side-by-Side Comparison Table */}
        <div className="rounded-2xl bg-[#070a12]/70 border border-white/10 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 text-xs font-bold uppercase tracking-wider text-white/60">
            Meaning, Use & Example Comparison
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase text-white/45">
                  <th className="py-3 px-4">Modal</th>
                  <th className="py-3 px-4">Meaning</th>
                  <th className="py-3 px-4">When to Use</th>
                  <th className="py-3 px-4">Example Sentence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {activeModule.comparisonRows.map((row) => (
                  <tr key={row.modal} className="hover:bg-white/[0.03]">
                    <td className="py-3 px-4 font-extrabold text-indigo-300">
                      {row.modal}
                    </td>
                    <td className="py-3 px-4 text-amber-200/90 font-hindi">
                      {row.meaning}
                    </td>
                    <td className="py-3 px-4 text-white/75">{row.whenToUse}</td>
                    <td className="py-3 px-4 text-emerald-200 font-medium">
                      {row.sampleSentence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Daily Sentences Practice */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white">
            Daily Real-Life Sentences (Listen & Repeat)
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {activeModule.dailySentences.map((s, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                    Focus: {s.highlightModal}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {s.english}
                  </p>
                  <p className="text-xs sm:text-sm text-white/65 font-hindi">{s.hindi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(s.english)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/35 text-indigo-200 border border-indigo-400/35 text-xs font-semibold shrink-0 self-end sm:self-center"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Pronounce
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Check Quiz */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-200">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            Today’s Mini-Challenge
          </div>
          <div className="grid grid-cols-1 gap-3">
            {activeModule.dailyQuiz.map((q, qIdx) => {
              const chosen = answers[q.id];
              const answered = Boolean(chosen);
              const correct = chosen === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-[#070a12]/80 border border-white/10 p-4 space-y-3"
                >
                  <p className="text-sm font-bold text-white">
                    Q{qIdx + 1}. {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      let cls =
                        'bg-white/[0.05] hover:bg-white/[0.1] border-white/15 text-white/85';
                      if (answered) {
                        if (opt === q.correctAnswer) {
                          cls =
                            'bg-emerald-500/25 border-emerald-400/60 text-emerald-100 font-bold';
                        } else if (opt === chosen) {
                          cls = 'bg-rose-500/25 border-rose-400/60 text-rose-100';
                        } else {
                          cls = 'bg-white/[0.03] border-white/10 text-white/45';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => handleQuizPick(q.id, opt, q.correctAnswer)}
                          className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`rounded-xl px-4 py-2.5 text-xs border ${
                        correct
                          ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-100'
                          : 'bg-rose-500/15 border-rose-400/30 text-rose-100'
                      }`}
                    >
                      <span className="font-bold">
                        {correct ? 'Great job! ' : `Answer: ${q.correctAnswer}. `}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

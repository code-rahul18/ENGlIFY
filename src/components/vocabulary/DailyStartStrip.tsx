import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  GraduationCap,
  HelpCircle,
  Zap,
} from 'lucide-react';
import { useTenses } from '../../context/TensesContext';
import {
  DailyPracticePlan,
  getDailyPlan,
  getDailyStripCollapsed,
  getLastStorySession,
  openQuickGuide,
  setDailyStripCollapsed,
} from '../../utils/dailyProgress';

interface DailyStartStripProps {
  onStartDailyWords: () => void;
  onStartQuickCheck: () => void;
}

export const DailyStartStrip: React.FC<DailyStartStripProps> = ({
  onStartDailyWords,
  onStartQuickCheck,
}) => {
  const navigate = useNavigate();
  const { lastSentenceSession } = useTenses();
  const [plan, setPlan] = useState<DailyPracticePlan>(() => getDailyPlan());
  const [collapsed, setCollapsed] = useState<boolean>(() => getDailyStripCollapsed());
  const lastStory = getLastStorySession();

  useEffect(() => {
    const refresh = () => setPlan(getDailyPlan());
    window.addEventListener('englify:daily-plan-updated', refresh);
    return () => window.removeEventListener('englify:daily-plan-updated', refresh);
  }, []);

  const completedCount =
    (plan.wordsDone ? 1 : 0) + (plan.tensesDone ? 1 : 0) + (plan.readDone ? 1 : 0);

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    setDailyStripCollapsed(next);
  };

  return (
    <section
      aria-label="Today's 3-Step Practice"
      className="max-w-5xl mx-auto rounded-2xl bg-[var(--book-bg)] border border-[var(--book-border)] p-4 sm:p-5 shadow-sm space-y-3.5 theme-book-scope"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-[11px] font-bold">
            <Compass className="w-3.5 h-3.5" />
            Aaj Ka Practice
          </span>
          <span className="text-xs font-bold text-[#4e4234]">
            {completedCount}/3 Done Today
          </span>
          {collapsed && (
            <span className="text-xs text-[#6e5d49] hidden sm:inline">
              · Roz ke 3 simple steps (Words, Tense, Story)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openQuickGuide}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] text-[11px] font-bold text-[#9a3412] transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Pehle Kya Karu? (Guide)
          </button>

          <button
            type="button"
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-[11px] font-bold text-[#5c4e3d] transition-colors"
          >
            {collapsed ? (
              <>
                <span>Show</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Hide</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Step 1: 5 Daily Words */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-3.5 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                  Step 1 · 3 min
                </span>
                {plan.wordsDone && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" />
                    Done
                  </span>
                )}
              </div>
              <h3 className="font-serif text-base font-bold text-[#1f1912]">
                5 Daily Words
              </h3>
              <p className="text-xs text-[#5c4e3d] font-hindi">
                Flashcards dekhein ya 30-sec quiz dein
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onStartDailyWords}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                Flashcards
              </button>
              <button
                type="button"
                onClick={onStartQuickCheck}
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#0f5257] text-xs font-bold transition-colors"
              >
                5-Word Quiz
              </button>
            </div>
          </div>

          {/* Step 2: Tense & Sentences */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-3.5 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                  Step 2 · 5 min
                </span>
                {plan.tensesDone && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" />
                    Done
                  </span>
                )}
              </div>
              <h3 className="font-serif text-base font-bold text-[#1f1912]">
                {lastSentenceSession ? `Continue: ${lastSentenceSession.tenseName}` : 'Tenses & Sentences'}
              </h3>
              <p className="text-xs text-[#5c4e3d] font-hindi">
                {lastSentenceSession
                  ? `Sentence ${Math.min(lastSentenceSession.nextIndex + 1, Math.max(1, lastSentenceSession.totalCount))} of ${lastSentenceSession.totalCount}`
                  : 'Formula dekhein aur Hindi se English banayein'}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  lastSentenceSession
                    ? `/tenses/${lastSentenceSession.tenseId}?section=sentences&resume=1`
                    : '/tenses',
                )
              }
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{lastSentenceSession ? 'Resume Sentences' : 'Open Tenses'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step 3: Read & Speak */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-3.5 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                  Step 3 · 5 min
                </span>
                {plan.readDone && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" />
                    Done
                  </span>
                )}
              </div>
              <h3 className="font-serif text-base font-bold text-[#1f1912] truncate">
                {lastStory ? `Continue: ${lastStory.title}` : 'Read Story & Speak'}
              </h3>
              <p className="text-xs text-[#5c4e3d] font-hindi">
                {lastStory
                  ? `Page ${lastStory.page} of ${lastStory.totalPages} · Yahin se padhein`
                  : 'Short story padhein ya daily conversation bolein'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    lastStory ? `/reading/${lastStory.storyId}?resume=1` : '/reading',
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {lastStory ? 'Resume Story' : 'Stories'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/conversion')}
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#0f5257] text-xs font-bold transition-colors"
              >
                Speak
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

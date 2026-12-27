import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import { WeeklyTestArena } from '../components/assessment/WeeklyTestArena';
import { useAssessment } from '../context/AssessmentContext';

export const WeeklyProgressPage: React.FC = () => {
  const { currentWeekLabel } = useAssessment();

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 py-2 animate-fade-up">
      {/* Simple Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--book-accent-soft)] border border-[var(--book-accent-border)] text-[var(--book-accent-text)] text-xs font-bold">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>{currentWeekLabel}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--app-text)]">
            Weekly Test
          </h1>
        </div>
      </div>

      {/* Weekly Test Arena */}
      <WeeklyTestArena />
    </div>
  );
};

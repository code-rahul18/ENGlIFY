import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, ClipboardCheck, Sparkles } from 'lucide-react';
import { WeeklyTestMode } from '../types';
import { ProgressDashboardView } from '../components/assessment/ProgressDashboardView';
import { WeeklyTestArena } from '../components/assessment/WeeklyTestArena';
import { useAssessment } from '../context/AssessmentContext';

type DashboardTab = 'progress' | 'test';

export const WeeklyProgressPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentWeekLabel, hasCompletedWeeklyFullTest } = useAssessment();

  const initialTab: DashboardTab = location.pathname.includes('weekly-test')
    ? 'test'
    : 'progress';

  const [activeTab, setActiveTab] = useState<DashboardTab>(initialTab);
  const [autoStartRequest, setAutoStartRequest] = useState<{
    mode: WeeklyTestMode;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    if (location.pathname.includes('weekly-test')) {
      setActiveTab('test');
    } else if (location.pathname.includes('progress')) {
      setActiveTab('progress');
    }
  }, [location.pathname]);

  const handleTabSwitch = (tab: DashboardTab) => {
    setActiveTab(tab);
    navigate(tab === 'test' ? '/weekly-test' : '/progress', { replace: true });
  };

  const handleLaunchTestFromDashboard = (mode: WeeklyTestMode) => {
    setAutoStartRequest({ mode, nonce: Date.now() });
    setActiveTab('test');
    navigate('/weekly-test', { replace: true });
  };

  return (
    <div className="w-full space-y-8 text-white">
      {/* Page Header & Tab Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/35 text-purple-200 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            Evaluate & Grow · {currentWeekLabel}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Weekly Test &{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              Progress
            </span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Track your mastery across all 5 Englify modules, inspect weak areas, and take your timed Weekly Checkpoint Test.
          </p>
        </div>

        {/* Sleek Segmented Control */}
        <div className="inline-flex p-1.5 rounded-2xl bg-[var(--app-surface)] border border-[var(--app-border)] self-start lg:self-auto gap-1">
          <button
            type="button"
            onClick={() => handleTabSwitch('progress')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
              activeTab === 'progress'
                ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-glow-aqua'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Progress Dashboard
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('test')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
              activeTab === 'test'
                ? 'bg-gradient-to-r from-purple-600 via-red-600 to-orange-500 text-white shadow-glow-purple'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Weekly Test
            {!hasCompletedWeeklyFullTest && (
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* Active View */}
      {activeTab === 'progress' ? (
        <ProgressDashboardView onLaunchTest={handleLaunchTestFromDashboard} />
      ) : (
        <WeeklyTestArena
          autoStartRequest={autoStartRequest}
          onGoToDashboard={() => handleTabSwitch('progress')}
        />
      )}
    </div>
  );
};

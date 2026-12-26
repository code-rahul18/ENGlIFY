import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Edit3,
  Flame,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAssessment } from '../../context/AssessmentContext';
import { AssessmentResult, WeeklyTestMode } from '../../types';
import { getCefrBadgeColor } from '../../utils/cefrCalculator';
import { getCefrInfo } from '../../utils/progressAnalytics';
import { ProgressRing } from '../common/ProgressRing';
import { ProgressBar } from '../common/ProgressBar';
import { AssessmentReviewModal } from './AssessmentReviewModal';

interface ProgressDashboardViewProps {
  onLaunchTest: (mode: WeeklyTestMode) => void;
}

export const ProgressDashboardView: React.FC<ProgressDashboardViewProps> = ({
  onLaunchTest,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    analytics,
    history,
    weeklyGoal,
    currentWeekLabel,
    thisWeekResults,
    hasCompletedWeeklyFullTest,
    updateWeeklyGoal,
  } = useAssessment();

  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(weeklyGoal);
  const [reviewResult, setReviewResult] = useState<AssessmentResult | null>(null);

  const cefrInfo = getCefrInfo(analytics.cefrCurrent);
  const maxDayXp = Math.max(80, ...analytics.last7Days.map((d) => d.xpEarned));
  const weeklyXpPercent = Math.min(
    100,
    Math.round((analytics.weeklyXpTotal / Math.max(1, weeklyGoal.weeklyXpTarget)) * 100)
  );
  const weeklyTestsPercent = Math.min(
    100,
    Math.round((thisWeekResults.length / Math.max(1, weeklyGoal.weeklyTestsTarget)) * 100)
  );

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateWeeklyGoal({
      weeklyTestsTarget: Math.max(1, Math.min(7, Number(goalDraft.weeklyTestsTarget) || 2)),
      weeklyXpTarget: Math.max(100, Math.min(2000, Number(goalDraft.weeklyXpTarget) || 350)),
      dailyMinutesTarget: Math.max(10, Math.min(180, Number(goalDraft.dailyMinutesTarget) || 25)),
    });
    setEditingGoal(false);
  };

  return (
    <div className="space-y-8 animate-fade-up">
      {/* ── HERO: OVERALL READINESS + THIS WEEK CHECKPOINT ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Mastery & CEFR Trajectory */}
        <div className="lg:col-span-7 fluid-card p-6 sm:p-8 flex flex-col justify-between gap-6 border-cyan-500/25">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-xs font-extrabold px-3 py-1 rounded-full border ${getCefrBadgeColor(
                    analytics.cefrCurrent
                  )}`}
                >
                  CEFR {analytics.cefrCurrent} · {cefrInfo.title}
                </span>
                {user && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-extrabold">
                    <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                    {user.streak.currentStreak}-Day Streak
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {user?.name ? `${user.name.split(' ')[0]}'s ` : 'Your '}
                English Mastery
              </h2>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                {cefrInfo.description}. Level {user?.stats.currentLevel ?? 1} ·{' '}
                <span className="text-cyan-300 font-bold">
                  {user?.stats.currentXp ?? 0} Total XP
                </span>
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-center">
              <ProgressRing
                progress={analytics.overallMasteryPercent}
                size={118}
                strokeWidth={9}
                ringColor="text-cyan-400"
                trackColor="text-white/10"
              >
                <span className="text-2xl font-black text-white">
                  {analytics.overallMasteryPercent}%
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Mastery
                </span>
              </ProgressRing>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300">
                Next Level Progress ({user?.stats.currentLevel ?? 1} →{' '}
                {(user?.stats.currentLevel ?? 1) + 1})
                {analytics.cefrNext ? ` · Target ${analytics.cefrNext}` : ''}
              </span>
              <span className="text-cyan-300">{analytics.cefrProgressPercent}%</span>
            </div>
            <ProgressBar
              value={analytics.cefrProgressPercent}
              barColor="bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-500"
            />
          </div>
        </div>

        {/* Right: This Week's Assessment Checkpoint */}
        <div className="lg:col-span-5 fluid-card p-6 sm:p-8 flex flex-col justify-between gap-5 border-purple-500/35 bg-gradient-to-br from-purple-600/15 via-transparent to-orange-500/10">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/35">
                <Calendar className="w-3.5 h-3.5" />
                {currentWeekLabel}
              </span>
              {hasCompletedWeeklyFullTest ? (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> Completed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-orange-300">
                  <Sparkles className="w-4 h-4" /> Test Due
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white">
              {hasCompletedWeeklyFullTest
                ? 'Weekly Checkpoint Passed!'
                : 'Weekly Checkpoint Ready'}
            </h3>
            <p className="text-xs sm:text-sm text-orange-200/85 font-hindi font-semibold">
              {hasCompletedWeeklyFullTest
                ? 'इस सप्ताह का मुख्य टेस्ट पूरा हो चुका है — आप फिर से अभ्यास या कमजोर विषयों का टेस्ट दे सकते हैं।'
                : 'इस सप्ताह की आपकी शब्दावली, Tenses, Modals और Reading की परीक्षा तैयार है।'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-black/25 border border-white/10">
              <div className="text-slate-400 font-medium">Tests This Week</div>
              <div className="text-lg font-black text-white mt-0.5">
                {thisWeekResults.length}{' '}
                <span className="text-xs font-bold text-slate-400">
                  / {weeklyGoal.weeklyTestsTarget}
                </span>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-black/25 border border-white/10">
              <div className="text-slate-400 font-medium">Best Accuracy</div>
              <div className="text-lg font-black text-emerald-300 mt-0.5">
                {analytics.bestTestAccuracy > 0 ? `${analytics.bestTestAccuracy}%` : '—'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onLaunchTest('full_weekly')}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-red-600 to-orange-500 text-white text-sm font-extrabold shadow-glow-purple hover:brightness-110 transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-white" />
              {hasCompletedWeeklyFullTest ? 'Retake Weekly Test' : 'Start Weekly Test'}
            </button>
            <button
              type="button"
              onClick={() => onLaunchTest('weak_area_rescue')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 text-xs font-bold text-slate-200 transition-all"
              title="Targeted 10-question rescue quiz"
            >
              <Zap className="w-4 h-4 text-orange-400" />
              Rescue Quiz
            </button>
          </div>
        </div>
      </div>

      {/* ── KPI STRIP ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fluid-card p-5 space-y-2 border-orange-500/25">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Weekly XP</span>
            <Zap className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {analytics.weeklyXpTotal}
            <span className="text-xs font-semibold text-slate-400">
              {' '}
              / {weeklyGoal.weeklyXpTarget}
            </span>
          </div>
          <ProgressBar
            value={weeklyXpPercent}
            barColor="bg-gradient-to-r from-orange-500 to-red-500"
          />
        </div>

        <div className="fluid-card p-5 space-y-2 border-emerald-500/25">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Weekly Study Time</span>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {analytics.weeklyStudyMinutes}m
            <span className="text-xs font-semibold text-slate-400">
              {' '}
              / {weeklyGoal.dailyMinutesTarget * 7}m
            </span>
          </div>
          <ProgressBar
            value={Math.min(
              100,
              Math.round(
                (analytics.weeklyStudyMinutes / Math.max(1, weeklyGoal.dailyMinutesTarget * 7)) *
                  100
              )
            )}
            barColor="bg-gradient-to-r from-emerald-500 to-cyan-400"
          />
        </div>

        <div className="fluid-card p-5 space-y-2 border-cyan-500/25">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Test Accuracy</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white">{analytics.averageTestAccuracy}%</div>
          <div className="text-[11px] font-semibold text-slate-400">
            {history.length} tests logged ({user?.stats.totalQuizzesTaken ?? 0} lifetime)
          </div>
        </div>

        <div className="fluid-card p-5 space-y-2 border-purple-500/25">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Weekly Goal</span>
            <Target className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {thisWeekResults.length}/{weeklyGoal.weeklyTestsTarget}
            <span className="text-xs font-semibold text-slate-400"> tests</span>
          </div>
          <ProgressBar
            value={weeklyTestsPercent}
            barColor="bg-gradient-to-r from-purple-500 to-fuchsia-500"
          />
        </div>
      </div>

      {/* ── 7-DAY WEEKLY ACTIVITY CHART + GOAL SETTINGS ── */}
      <div className="fluid-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-black text-white">
                7-Day Study & XP Momentum
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Daily XP and active practice minutes across the last 7 days.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setGoalDraft(weeklyGoal);
              setEditingGoal((prev) => !prev);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white transition-all self-start sm:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5 text-cyan-300" />
            {editingGoal ? 'Close Goal Editor' : 'Adjust Weekly Target'}
          </button>
        </div>

        {editingGoal && (
          <form
            onSubmit={handleSaveGoal}
            className="p-4 rounded-2xl bg-white/[0.04] border border-cyan-500/30 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end animate-pop-in"
          >
            <label className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-300 block">Weekly Tests Target</span>
              <input
                type="number"
                min={1}
                max={7}
                value={goalDraft.weeklyTestsTarget}
                onChange={(e) =>
                  setGoalDraft((g) => ({ ...g, weeklyTestsTarget: Number(e.target.value) }))
                }
                className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/15 text-white font-bold focus:outline-none focus:border-cyan-400"
              />
            </label>
            <label className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-300 block">Weekly XP Target</span>
              <input
                type="number"
                min={100}
                max={2000}
                step={25}
                value={goalDraft.weeklyXpTarget}
                onChange={(e) =>
                  setGoalDraft((g) => ({ ...g, weeklyXpTarget: Number(e.target.value) }))
                }
                className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/15 text-white font-bold focus:outline-none focus:border-cyan-400"
              />
            </label>
            <label className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-300 block">Daily Study Minutes</span>
              <input
                type="number"
                min={10}
                max={180}
                step={5}
                value={goalDraft.dailyMinutesTarget}
                onChange={(e) =>
                  setGoalDraft((g) => ({ ...g, dailyMinutesTarget: Number(e.target.value) }))
                }
                className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/15 text-white font-bold focus:outline-none focus:border-cyan-400"
              />
            </label>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white text-xs font-extrabold hover:brightness-110 transition-all"
            >
              Save Goals
            </button>
          </form>
        )}

        {/* 7-Day Bars */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-2 items-end h-48">
          {analytics.last7Days.map((day) => {
            const heightPercent = Math.max(10, Math.round((day.xpEarned / maxDayXp) * 100));
            return (
              <div key={day.date} className="flex flex-col items-center gap-2 h-full justify-end group">
                <div className="text-[11px] font-extrabold text-cyan-300 opacity-85 group-hover:opacity-100">
                  {day.xpEarned > 0 ? `+${day.xpEarned}` : '0'}
                </div>
                <div className="w-full max-w-[44px] flex-1 flex items-end bg-white/[0.04] rounded-2xl p-1 border border-white/10">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full rounded-xl transition-all duration-500 ${
                      day.isToday
                        ? 'bg-gradient-to-t from-purple-600 via-red-500 to-orange-400 shadow-glow-orange'
                        : day.xpEarned > 0
                        ? 'bg-gradient-to-t from-cyan-600 to-emerald-400'
                        : 'bg-white/10'
                    }`}
                    title={`${day.date}: ${day.xpEarned} XP · ${day.studyMinutes} mins · ${day.testsCompleted} tests`}
                  />
                </div>
                <div className="text-center">
                  <div
                    className={`text-xs font-extrabold ${
                      day.isToday ? 'text-orange-300' : 'text-slate-300'
                    }`}
                  >
                    {day.isToday ? 'Today' : day.dayLabel}
                  </div>
                  <div className="text-[10px] text-slate-400">{day.studyMinutes}m</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 5-MODULE BOOK MASTERY GRID ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-white">Module-by-Module Progress</h3>
            <p className="text-xs text-slate-400">
              Live progress synced from every Englify book chapter.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {analytics.modules.map((mod) => (
            <div
              key={mod.id}
              onClick={() => navigate(mod.path)}
              className={`fluid-card p-6 cursor-pointer flex flex-col justify-between gap-4 ${mod.borderClass}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${mod.badgeClass}`}
                  >
                    {mod.completionPercent}% Complete
                  </span>
                  <span className="text-xs font-bold text-slate-400">{mod.metricLabel}</span>
                </div>
                <h4 className="text-lg font-black text-white">{mod.title}</h4>
                <p className="text-xs text-orange-200/85 font-hindi font-semibold">
                  {mod.hindiTitle}
                </p>
              </div>

              <div className="space-y-2.5">
                <ProgressBar
                  value={mod.completionPercent}
                  barColor={`bg-gradient-to-r ${mod.accentGradient}`}
                />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{mod.secondaryLabel}</span>
                  <span className="inline-flex items-center gap-1 font-extrabold text-cyan-300">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WEAK TOPICS + RECENT WEEKLY TESTS & BADGES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weak Topics & Action Plan */}
        <div className="lg:col-span-5 fluid-card p-6 space-y-5 border-orange-500/25">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-orange-400" />
              <h3 className="text-lg font-black text-white">Focus Areas & Weak Topics</h3>
            </div>
          </div>

          <div className="space-y-3">
            {analytics.weakActions.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(item.targetPath)}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-orange-400/40 transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-400/30">
                      {item.skillBadge}
                    </span>
                    <span className="text-sm font-bold text-white truncate">{item.label}</span>
                  </div>
                  <p className="text-xs text-slate-400 truncate">{item.reason}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-orange-300 shrink-0" />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onLaunchTest('weak_area_rescue')}
            className="w-full py-3 rounded-2xl bg-orange-500/20 hover:bg-orange-500/30 border border-orange-400/40 text-orange-200 text-xs font-extrabold flex items-center justify-center gap-2 transition-all"
          >
            <Zap className="w-4 h-4 text-orange-400" />
            Start Weak-Area Rescue Test (10 Qs)
          </button>
        </div>

        {/* Assessment History + Badges */}
        <div className="lg:col-span-7 space-y-6">
          {/* Recent Weekly Assessments */}
          <div className="fluid-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-black text-white">Recent Weekly Test History</h3>
              </div>
              <span className="text-xs font-bold text-slate-400">{history.length} total</span>
            </div>

            {history.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-dashed border-white/15 text-center space-y-3">
                <Trophy className="w-8 h-8 text-purple-400 mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">No tests recorded yet this week</p>
                  <p className="text-xs text-slate-400">
                    Complete your first Weekly Test to unlock skill breakdowns and mistake review.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchTest('full_weekly')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/80 hover:bg-purple-500 text-white text-xs font-extrabold transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-white" /> Take First Test
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {history.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setReviewResult(item)}
                    className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 cursor-pointer transition-all flex items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-white truncate">
                          {item.assessmentTitle}
                        </span>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${getCefrBadgeColor(
                            item.estimatedCefrLevel
                          )}`}
                        >
                          {item.estimatedCefrLevel}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {new Date(item.completedAt).toLocaleDateString()} · {item.correctCount}/
                        {item.totalQuestions} correct · +{item.xpEarned} XP
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-base font-black ${
                          item.accuracyPercentage >= 75
                            ? 'text-emerald-300'
                            : item.accuracyPercentage >= 50
                            ? 'text-orange-300'
                            : 'text-red-300'
                        }`}
                      >
                        {item.accuracyPercentage}%
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Milestones / Badges */}
          {user && user.badges.length > 0 && (
            <div className="fluid-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-black text-white">Achievements & Milestones</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {user.badges.map((badge) => {
                  const unlocked = Boolean(badge.unlockedAt);
                  return (
                    <div
                      key={badge.id}
                      className={`p-3.5 rounded-2xl border space-y-2 ${
                        unlocked
                          ? 'bg-emerald-500/[0.08] border-emerald-500/30'
                          : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-white">{badge.name}</span>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            unlocked
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-white/10 text-slate-400'
                          }`}
                        >
                          {unlocked ? 'Unlocked' : `${badge.progressPercent}%`}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">
                        {badge.description}
                      </p>
                      <ProgressBar
                        value={badge.progressPercent}
                        barColor={
                          unlocked
                            ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                            : 'bg-gradient-to-r from-purple-500 to-orange-400'
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      <AssessmentReviewModal result={reviewResult} onClose={() => setReviewResult(null)} />
    </div>
  );
};

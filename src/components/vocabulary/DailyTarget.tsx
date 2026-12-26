import React, { useState } from 'react';
import { Target, ChevronDown, ChevronUp, Flame } from 'lucide-react';

interface DailyTargetProps {
  target: number;
  learned: number;
  streak: number;
  onChangeTarget: (newTarget: number) => void;
}

const TARGET_OPTIONS = [5, 10, 15, 20, 25, 30];

export const DailyTarget: React.FC<DailyTargetProps> = ({
  target, learned, streak, onChangeTarget,
}) => {
  const [showTargetPicker, setShowTargetPicker] = useState(false);
  const percentage = target > 0 ? Math.min(100, Math.round((learned / target) * 100)) : 0;
  const remaining = Math.max(0, target - learned);
  const isComplete = learned >= target;

  return (
    <div className="fluid-card p-6 sm:p-7 bg-gradient-to-br from-purple-600/15 via-orange-500/10 to-[#0B0F19] border-purple-400/25">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Target size={18} className="text-purple-400" />
            <span className="text-sm font-extrabold text-white">Daily Goal</span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-300 bg-orange-500/15 px-2.5 py-0.5 rounded-full border border-orange-500/30">
                <Flame size={12} className="fill-orange-400 text-orange-400" /> {streak} day streak
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-black text-white">{learned}</span>
            <span className="text-slate-400 text-lg font-bold">/ {target} words today</span>
          </div>

          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isComplete
                  ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                  : 'bg-gradient-to-r from-orange-400 via-red-500 to-purple-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-400">
              {isComplete ? '🎉 Goal complete!' : `${remaining} more words to hit today’s goal`}
            </span>
            <span className={isComplete ? 'text-emerald-400 font-extrabold' : 'text-cyan-300 font-extrabold'}>
              {percentage}%
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <button
            onClick={() => setShowTargetPicker(!showTargetPicker)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2.5 rounded-xl border border-white/15 transition-colors"
          >
            Change goal {showTargetPicker ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {showTargetPicker && (
            <div className="mt-2 grid grid-cols-3 gap-1.5 p-2 bg-[#0B0F19] border border-white/15 rounded-2xl shadow-xl">
              {TARGET_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    onChangeTarget(t);
                    setShowTargetPicker(false);
                  }}
                  className={`text-xs py-2 px-2.5 rounded-xl font-bold transition-colors ${
                    target === t
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {t}/day
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

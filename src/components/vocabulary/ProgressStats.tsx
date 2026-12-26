import React from 'react';
import { WordItem } from '../../types/vocabulary.types';
import { Star, AlertCircle, Bookmark, TrendingUp } from 'lucide-react';

interface ProgressStatsProps {
  words: WordItem[];
}

export const ProgressStats: React.FC<ProgressStatsProps> = ({ words }) => {
  const total = words.length;
  const mastered = words.filter((w) => w.isMastered).length;
  const saved = words.filter((w) => w.isSaved && !w.isMastered).length;
  const difficult = words.filter((w) => w.isDifficult).length;
  const newWords = words.filter((w) => w.status === 'new').length;
  const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;

  const stats = [
    { label: 'Total Words', value: total, icon: <TrendingUp size={14} />, color: 'text-white/70 bg-white/5 border-white/10' },
    { label: 'Mastered', value: mastered, icon: <Star size={14} fill="currentColor" />, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    { label: 'Saved', value: saved, icon: <Bookmark size={14} fill="currentColor" />, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
    { label: 'Difficult', value: difficult, icon: <AlertCircle size={14} />, color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
  ];

  return (
    <div className="space-y-3">
      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className={`flex items-center gap-3 p-3 rounded-xl border ${stat.color}`}>
            <span className="flex-shrink-0">{stat.icon}</span>
            <div>
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs opacity-70">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Overall progress bar */}
      <div className="p-4 bg-white/5 rounded-xl border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/60">Overall Mastery</span>
          <span className="text-sm font-bold text-emerald-400">{masteredPct}%</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700"
            style={{ width: `${masteredPct}%` }}
          />
        </div>
        <p className="text-xs text-white/30 mt-1.5">
          {mastered} of {total} words mastered · {newWords} new words pending
        </p>
      </div>
    </div>
  );
};

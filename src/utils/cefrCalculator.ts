import { CEFRLevel } from '../types';

export function calculateCefrLevel(accuracyPercentage: number, completedCount: number): CEFRLevel {
  if (completedCount < 3) return 'A1';

  if (accuracyPercentage >= 92) return 'C2';
  if (accuracyPercentage >= 84) return 'C1';
  if (accuracyPercentage >= 72) return 'B2';
  if (accuracyPercentage >= 60) return 'B1';
  if (accuracyPercentage >= 45) return 'A2';
  return 'A1';
}

export function getCefrBadgeColor(level: CEFRLevel): string {
  switch (level) {
    case 'A1':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    case 'A2':
      return 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300 border-teal-200 dark:border-teal-800';
    case 'B1':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    case 'B2':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    case 'C1':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border-purple-200 dark:border-purple-800';
    case 'C2':
      return 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 border-rose-200 dark:border-rose-800';
    default:
      return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  }
}

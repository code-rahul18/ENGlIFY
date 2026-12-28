import { LocalStorageService } from '../services/storage/localStorageService';

const LAST_STORY_KEY = 'englify_last_story_v1';
const DAILY_PLAN_KEY = 'englify_daily_plan_v1';
const STRIP_COLLAPSED_KEY = 'englify_daily_strip_collapsed_v1';

export interface LastStorySession {
  storyId: string;
  title: string;
  page: number;
  totalPages: number;
  updatedAt: string;
}

export interface DailyPracticePlan {
  date: string;
  wordsDone: boolean;
  tensesDone: boolean;
  readDone: boolean;
}

function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getLastStorySession(): LastStorySession | null {
  return LocalStorageService.getItem<LastStorySession | null>(LAST_STORY_KEY, null);
}

export function saveLastStorySession(session: Omit<LastStorySession, 'updatedAt'>): void {
  LocalStorageService.setItem<LastStorySession>(LAST_STORY_KEY, {
    ...session,
    updatedAt: new Date().toISOString(),
  });
}

export function getDailyPlan(): DailyPracticePlan {
  const today = getTodayDateKey();
  const stored = LocalStorageService.getItem<DailyPracticePlan | null>(DAILY_PLAN_KEY, null);
  if (!stored || stored.date !== today) {
    return { date: today, wordsDone: false, tensesDone: false, readDone: false };
  }
  return stored;
}

export function markDailyTask(task: 'wordsDone' | 'tensesDone' | 'readDone'): DailyPracticePlan {
  const current = getDailyPlan();
  if (current[task]) return current;
  const updated: DailyPracticePlan = { ...current, [task]: true };
  LocalStorageService.setItem(DAILY_PLAN_KEY, updated);
  window.dispatchEvent(new CustomEvent('englify:daily-plan-updated'));
  return updated;
}

export function getDailyStripCollapsed(): boolean {
  return LocalStorageService.getItem<boolean>(STRIP_COLLAPSED_KEY, false);
}

export function setDailyStripCollapsed(collapsed: boolean): void {
  LocalStorageService.setItem(STRIP_COLLAPSED_KEY, collapsed);
}

export function openQuickGuide(): void {
  window.dispatchEvent(new CustomEvent('englify:open-guide'));
}

import { IAssessmentService } from '../interfaces/IAssessmentService';
import {
  AssessmentResult,
  DailyActivityEntry,
  QuestionSkillType,
  QuizQuestion,
  WeeklyGoalConfig,
} from '../../types';
import { INITIAL_MOCK_QUESTIONS } from './data/mockTests';
import { LocalStorageService } from '../storage/localStorageService';

const ASSESSMENTS_STORAGE_KEY = 'englify_mock_assessments';
const WEEKLY_ACTIVITY_KEY = 'englify_weekly_activity_v1';
const WEEKLY_GOAL_KEY = 'englify_weekly_goal_v1';

const DEFAULT_WEEKLY_GOAL: WeeklyGoalConfig = {
  weeklyTestsTarget: 2,
  weeklyXpTarget: 350,
  dailyMinutesTarget: 25,
};

function getIsoDateOffset(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

function buildInitialActivitySeed(): DailyActivityEntry[] {
  // Seed last 6 days with light baseline study data so the weekly trend chart is meaningful on first visit
  const baseline = [
    { daysAgo: 6, xp: 45, minutes: 18, tests: 0, qs: 8 },
    { daysAgo: 5, xp: 70, minutes: 26, tests: 0, qs: 12 },
    { daysAgo: 4, xp: 35, minutes: 14, tests: 0, qs: 6 },
    { daysAgo: 3, xp: 85, minutes: 32, tests: 1, qs: 15 },
    { daysAgo: 2, xp: 55, minutes: 22, tests: 0, qs: 10 },
    { daysAgo: 1, xp: 60, minutes: 24, tests: 0, qs: 11 },
    { daysAgo: 0, xp: 0, minutes: 0, tests: 0, qs: 0 },
  ];

  return baseline.map((b) => ({
    date: getIsoDateOffset(b.daysAgo),
    xpEarned: b.xp,
    studyMinutes: b.minutes,
    testsCompleted: b.tests,
    questionsAnswered: b.qs,
  }));
}

export class MockAssessmentService implements IAssessmentService {
  private getStoredHistory(): AssessmentResult[] {
    return LocalStorageService.getItem<AssessmentResult[]>(ASSESSMENTS_STORAGE_KEY, []);
  }

  private saveHistory(history: AssessmentResult[]): void {
    LocalStorageService.setItem(ASSESSMENTS_STORAGE_KEY, history);
  }

  public async getQuestionsBySkill(
    skill: QuestionSkillType,
    count = 5
  ): Promise<QuizQuestion[]> {
    const filtered = INITIAL_MOCK_QUESTIONS.filter((q) => q.skillType === skill);
    return (filtered.length > 0 ? filtered : INITIAL_MOCK_QUESTIONS).slice(0, count);
  }

  public async getWeeklyAssessmentQuestions(): Promise<QuizQuestion[]> {
    return INITIAL_MOCK_QUESTIONS;
  }

  public async saveAssessmentResult(result: AssessmentResult): Promise<boolean> {
    const history = this.getStoredHistory();
    history.unshift(result);
    this.saveHistory(history);
    return true;
  }

  public async getAssessmentHistory(): Promise<AssessmentResult[]> {
    return this.getStoredHistory();
  }

  public async getWeakTopics(): Promise<{ topic: string; incorrectCount: number }[]> {
    const history = this.getStoredHistory();
    const map = new Map<string, number>();

    history.forEach((h) => {
      h.answers.forEach((ans) => {
        if (!ans.isCorrect) {
          const key = ans.topicLabel || ans.topicRef;
          map.set(key, (map.get(key) || 0) + 1);
        }
      });
    });

    const list = Array.from(map.entries()).map(([topic, incorrectCount]) => ({
      topic,
      incorrectCount,
    }));

    return list.sort((a, b) => b.incorrectCount - a.incorrectCount);
  }

  public async getWeeklyActivity(): Promise<DailyActivityEntry[]> {
    const stored = LocalStorageService.getItem<DailyActivityEntry[]>(WEEKLY_ACTIVITY_KEY, []);
    if (stored.length === 0) {
      const seeded = buildInitialActivitySeed();
      LocalStorageService.setItem(WEEKLY_ACTIVITY_KEY, seeded);
      return seeded;
    }

    // Ensure last 7 days exist in order
    const byDate = new Map(stored.map((e) => [e.date, e]));
    const last7: DailyActivityEntry[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = getIsoDateOffset(i);
      last7.push(
        byDate.get(date) ?? {
          date,
          xpEarned: 0,
          studyMinutes: 0,
          testsCompleted: 0,
          questionsAnswered: 0,
        }
      );
    }
    return last7;
  }

  public async recordDailyActivity(
    entry: Omit<DailyActivityEntry, 'date'> & { date?: string }
  ): Promise<DailyActivityEntry[]> {
    const date = entry.date ?? getIsoDateOffset(0);
    const current = LocalStorageService.getItem<DailyActivityEntry[]>(
      WEEKLY_ACTIVITY_KEY,
      buildInitialActivitySeed()
    );

    const idx = current.findIndex((item) => item.date === date);
    if (idx >= 0) {
      current[idx] = {
        ...current[idx],
        xpEarned: current[idx].xpEarned + entry.xpEarned,
        studyMinutes: current[idx].studyMinutes + entry.studyMinutes,
        testsCompleted: current[idx].testsCompleted + entry.testsCompleted,
        questionsAnswered: current[idx].questionsAnswered + entry.questionsAnswered,
      };
    } else {
      current.push({
        date,
        xpEarned: entry.xpEarned,
        studyMinutes: entry.studyMinutes,
        testsCompleted: entry.testsCompleted,
        questionsAnswered: entry.questionsAnswered,
      });
    }

    // Keep last 30 days max
    const trimmed = current.slice(-30);
    LocalStorageService.setItem(WEEKLY_ACTIVITY_KEY, trimmed);
    return this.getWeeklyActivity();
  }

  public async getWeeklyGoal(): Promise<WeeklyGoalConfig> {
    return LocalStorageService.getItem<WeeklyGoalConfig>(WEEKLY_GOAL_KEY, DEFAULT_WEEKLY_GOAL);
  }

  public async saveWeeklyGoal(goal: Partial<WeeklyGoalConfig>): Promise<WeeklyGoalConfig> {
    const current = await this.getWeeklyGoal();
    const updated = { ...current, ...goal };
    LocalStorageService.setItem(WEEKLY_GOAL_KEY, updated);
    return updated;
  }
}

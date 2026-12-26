import { IReadingService } from '../interfaces/IReadingService';
import { StoryItem, StoryCategory, CEFRLevel } from '../../types';
import { INITIAL_MOCK_STORIES } from './data/mockStories';
import { LocalStorageService } from '../storage/localStorageService';

const STORIES_STORAGE_KEY = 'englify_mock_stories';

export class MockReadingService implements IReadingService {
  private getStoredStories(): StoryItem[] {
    const stored = LocalStorageService.getItem<StoryItem[]>(
      STORIES_STORAGE_KEY,
      INITIAL_MOCK_STORIES,
    );

    const defaultsById = new Map(INITIAL_MOCK_STORIES.map((s) => [s.id, s]));
    let hydrated = false;

    const merged = stored.map((story) => {
      const def = defaultsById.get(story.id);
      if (!def) return story;

      // Backfill built-in cover & per-paragraph illustrations when undefined in cached storage
      const needsCover = story.coverImageUrl === undefined && Boolean(def.coverImageUrl);
      const needsParagraphImg = story.paragraphs.some((p) => {
        const defP = def.paragraphs.find((dp) => dp.id === p.id);
        return Boolean(defP?.imageUrl) && p.imageUrl === undefined;
      });

      if (needsCover || needsParagraphImg) {
        hydrated = true;
        return {
          ...story,
          coverImageUrl: needsCover ? def.coverImageUrl : story.coverImageUrl,
          coverImageCaption: story.coverImageCaption ?? def.coverImageCaption,
          paragraphs: story.paragraphs.map((p) => {
            const defP = def.paragraphs.find((dp) => dp.id === p.id);
            if (!defP?.imageUrl || p.imageUrl !== undefined) return p;
            return {
              ...p,
              imageUrl: defP.imageUrl,
              imageCaption: p.imageCaption ?? defP.imageCaption,
              imageLayout: p.imageLayout ?? defP.imageLayout,
            };
          }),
        };
      }

      return story;
    });

    if (hydrated) {
      this.saveStories(merged);
    }

    return merged;
  }

  private saveStories(stories: StoryItem[]): void {
    LocalStorageService.setItem(STORIES_STORAGE_KEY, stories);
  }

  public async getAllStories(): Promise<StoryItem[]> {
    return this.getStoredStories();
  }

  public async getStoriesByCategory(category: StoryCategory): Promise<StoryItem[]> {
    const stories = this.getStoredStories();
    return stories.filter((s) => s.category === category);
  }

  public async getStoriesByLevel(level: CEFRLevel): Promise<StoryItem[]> {
    const stories = this.getStoredStories();
    return stories.filter((s) => s.cefrLevel === level);
  }

  public async getStoryById(id: string): Promise<StoryItem | undefined> {
    const stories = this.getStoredStories();
    return stories.find((s) => s.id === id);
  }

  public async markStoryCompleted(id: string): Promise<boolean> {
    const stories = this.getStoredStories();
    const story = stories.find((s) => s.id === id);
    if (!story) return false;
    story.isCompleted = true;
    this.saveStories(stories);
    return true;
  }

  public async toggleBookmarkStory(id: string): Promise<boolean> {
    const stories = this.getStoredStories();
    const story = stories.find((s) => s.id === id);
    if (!story) return false;
    story.isBookmarked = !story.isBookmarked;
    this.saveStories(stories);
    return true;
  }

  public async createStory(story: StoryItem): Promise<StoryItem> {
    const stories = this.getStoredStories();
    const next = [story, ...stories];
    this.saveStories(next);
    return story;
  }

  public async createStoriesBulk(newStories: StoryItem[]): Promise<StoryItem[]> {
    if (newStories.length === 0) return [];
    const existing = this.getStoredStories();
    const next = [...newStories, ...existing];
    this.saveStories(next);
    return newStories;
  }

  public async updateStory(story: StoryItem): Promise<StoryItem> {
    const stories = this.getStoredStories();
    const idx = stories.findIndex((s) => s.id === story.id);
    if (idx >= 0) {
      stories[idx] = story;
    } else {
      stories.unshift(story);
    }
    this.saveStories(stories);
    return story;
  }

  public async deleteStory(id: string): Promise<boolean> {
    const stories = this.getStoredStories();
    const next = stories.filter((s) => s.id !== id);
    if (next.length === stories.length) return false;
    this.saveStories(next);
    return true;
  }

  public async resetStories(): Promise<StoryItem[]> {
    this.saveStories(INITIAL_MOCK_STORIES);
    return INITIAL_MOCK_STORIES;
  }
}

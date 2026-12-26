import { StoryItem, StoryCategory, CEFRLevel } from '../../types';

export interface IReadingService {
  getAllStories(): Promise<StoryItem[]>;
  getStoriesByCategory(category: StoryCategory): Promise<StoryItem[]>;
  getStoriesByLevel(level: CEFRLevel): Promise<StoryItem[]>;
  getStoryById(id: string): Promise<StoryItem | undefined>;
  markStoryCompleted(id: string): Promise<boolean>;
  toggleBookmarkStory(id: string): Promise<boolean>;
  createStory(story: StoryItem): Promise<StoryItem>;
  createStoriesBulk(stories: StoryItem[]): Promise<StoryItem[]>;
  updateStory(story: StoryItem): Promise<StoryItem>;
  deleteStory(id: string): Promise<boolean>;
  resetStories(): Promise<StoryItem[]>;
}

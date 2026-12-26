import { IGrammarService } from '../interfaces/IGrammarService';
import { GrammarTopic, GrammarCategory } from '../../types';
import { INITIAL_MOCK_GRAMMAR } from './data/mockGrammar';
import { LocalStorageService } from '../storage/localStorageService';

const GRAMMAR_STORAGE_KEY = 'englify_mock_grammar';

export class MockGrammarService implements IGrammarService {
  private getStoredTopics(): GrammarTopic[] {
    return LocalStorageService.getItem<GrammarTopic[]>(GRAMMAR_STORAGE_KEY, INITIAL_MOCK_GRAMMAR);
  }

  private saveTopics(topics: GrammarTopic[]): void {
    LocalStorageService.setItem(GRAMMAR_STORAGE_KEY, topics);
  }

  public async getAllTopics(): Promise<GrammarTopic[]> {
    return this.getStoredTopics();
  }

  public async getTopicsByCategory(category: GrammarCategory): Promise<GrammarTopic[]> {
    const topics = this.getStoredTopics();
    return topics.filter((t) => t.category === category);
  }

  public async getTopicById(id: string): Promise<GrammarTopic | undefined> {
    const topics = this.getStoredTopics();
    return topics.find((t) => t.id === id);
  }

  public async markTopicCompleted(id: string): Promise<boolean> {
    const topics = this.getStoredTopics();
    const topic = topics.find((t) => t.id === id);
    if (!topic) return false;
    topic.isCompleted = true;
    this.saveTopics(topics);
    return true;
  }
}

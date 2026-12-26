import { GrammarTopic, GrammarCategory } from '../../types';

export interface IGrammarService {
  getAllTopics(): Promise<GrammarTopic[]>;
  getTopicsByCategory(category: GrammarCategory): Promise<GrammarTopic[]>;
  getTopicById(id: string): Promise<GrammarTopic | undefined>;
  markTopicCompleted(id: string): Promise<boolean>;
}

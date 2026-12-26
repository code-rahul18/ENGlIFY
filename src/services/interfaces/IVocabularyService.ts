import { WordItem, WordFilterOptions } from '../../types';

export interface IVocabularyService {
  getAllWords(): Promise<WordItem[]>;
  getDailyWords(): Promise<WordItem[]>;
  getWordById(id: string): Promise<WordItem | undefined>;
  searchWords(query: string): Promise<WordItem[]>;
  filterWords(options: WordFilterOptions): Promise<WordItem[]>;
  toggleSaveWord(id: string): Promise<WordItem>;
  toggleDifficult(id: string): Promise<WordItem>;
  markMastered(id: string): Promise<WordItem>;
  upsertWord(word: WordItem): Promise<WordItem>;
  getSavedWords(): Promise<WordItem[]>;
  getDifficultWords(): Promise<WordItem[]>;
  getMasteredWords(): Promise<WordItem[]>;
}

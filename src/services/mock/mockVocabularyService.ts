import { IVocabularyService } from '../interfaces/IVocabularyService';
import { WordItem, WordFilterOptions } from '../../types';
import { INITIAL_MOCK_WORDS } from './data/mockWords';
import { LocalStorageService } from '../storage/localStorageService';
import { appConfig } from '../../config/appConfig';

export class MockVocabularyService implements IVocabularyService {
  private getStoredWords(): WordItem[] {
    return LocalStorageService.getItem<WordItem[]>(
      appConfig.storageKeys.savedWords,
      INITIAL_MOCK_WORDS
    );
  }

  private saveWords(words: WordItem[]): void {
    LocalStorageService.setItem(appConfig.storageKeys.savedWords, words);
  }

  public async getAllWords(): Promise<WordItem[]> {
    return this.getStoredWords();
  }

  public async getDailyWords(): Promise<WordItem[]> {
    const all = this.getStoredWords();
    return all.filter((w) => w.status === 'today_target').slice(0, 10);
  }

  public async getWordById(id: string): Promise<WordItem | undefined> {
    const all = this.getStoredWords();
    return all.find((w) => w.id === id);
  }

  public async searchWords(query: string): Promise<WordItem[]> {
    const all = this.getStoredWords();
    const q = query.toLowerCase().trim();
    if (!q) return all;
    return all.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.hindiMeaning.includes(q) ||
        w.hindiPronunciation.includes(q) ||
        w.englishDefinition.toLowerCase().includes(q)
    );
  }

  public async filterWords(options: WordFilterOptions): Promise<WordItem[]> {
    let result = await this.getAllWords();

    if (options.searchQuery) {
      const q = options.searchQuery.toLowerCase().trim();
      result = result.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.hindiMeaning.includes(q) ||
          w.englishDefinition.toLowerCase().includes(q)
      );
    }

    if (options.status && options.status !== 'all') {
      if (options.status === 'saved') result = result.filter((w) => w.isSaved);
      else if (options.status === 'difficult') result = result.filter((w) => w.isDifficult);
      else if (options.status === 'mastered') result = result.filter((w) => w.isMastered);
      else result = result.filter((w) => w.status === options.status);
    }

    if (options.cefrLevel && options.cefrLevel !== 'all') {
      result = result.filter((w) => w.cefrLevel === options.cefrLevel);
    }

    if (options.partOfSpeech && options.partOfSpeech !== 'all') {
      result = result.filter((w) => w.partOfSpeech === options.partOfSpeech);
    }

    return result;
  }

  public async toggleSaveWord(id: string): Promise<WordItem> {
    const all = this.getStoredWords();
    const item = all.find((w) => w.id === id);
    if (!item) throw new Error(`Word ${id} not found`);

    item.isSaved = !item.isSaved;
    if (item.isSaved && item.status === 'new') {
      item.status = 'saved';
    }
    this.saveWords(all);
    return item;
  }

  public async toggleDifficult(id: string): Promise<WordItem> {
    const all = this.getStoredWords();
    const item = all.find((w) => w.id === id);
    if (!item) throw new Error(`Word ${id} not found`);

    item.isDifficult = !item.isDifficult;
    if (item.isDifficult) {
      item.status = 'difficult';
    }
    this.saveWords(all);
    return item;
  }

  public async markMastered(id: string): Promise<WordItem> {
    const all = this.getStoredWords();
    const item = all.find((w) => w.id === id);
    if (!item) throw new Error(`Word ${id} not found`);

    item.isMastered = true;
    item.status = 'mastered';
    this.saveWords(all);
    return item;
  }

  public async upsertWord(word: WordItem): Promise<WordItem> {
    const all = this.getStoredWords();
    const existingIdx = all.findIndex(
      (w) => w.id === word.id || w.word.toLowerCase() === word.word.toLowerCase()
    );
    if (existingIdx >= 0) {
      const updated = { ...all[existingIdx], ...word, id: all[existingIdx].id };
      all[existingIdx] = updated;
      this.saveWords(all);
      return updated;
    }
    const created = { ...word };
    all.unshift(created);
    this.saveWords(all);
    return created;
  }

  public async getSavedWords(): Promise<WordItem[]> {
    const all = this.getStoredWords();
    return all.filter((w) => w.isSaved);
  }

  public async getDifficultWords(): Promise<WordItem[]> {
    const all = this.getStoredWords();
    return all.filter((w) => w.isDifficult);
  }

  public async getMasteredWords(): Promise<WordItem[]> {
    const all = this.getStoredWords();
    return all.filter((w) => w.isMastered);
  }
}

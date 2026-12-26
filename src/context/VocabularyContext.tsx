import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { WordItem, WordFilterOptions } from '../types';
import { vocabularyService } from '../services';

interface VocabularyContextType {
  words: WordItem[];
  dailyWords: WordItem[];
  savedWords: WordItem[];
  difficultWords: WordItem[];
  masteredWords: WordItem[];
  loading: boolean;
  toggleSaveWord: (id: string, fallbackWord?: WordItem) => Promise<WordItem>;
  toggleDifficult: (id: string, fallbackWord?: WordItem) => Promise<WordItem>;
  markMastered: (id: string, fallbackWord?: WordItem) => Promise<WordItem>;
  searchWords: (query: string) => Promise<WordItem[]>;
  filterWords: (options: WordFilterOptions) => Promise<WordItem[]>;
  refreshWords: () => Promise<void>;
}

const VocabularyContext = createContext<VocabularyContextType | undefined>(undefined);

export const VocabularyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [words, setWords] = useState<WordItem[]>([]);
  const [dailyWords, setDailyWords] = useState<WordItem[]>([]);
  const [savedWords, setSavedWords] = useState<WordItem[]>([]);
  const [difficultWords, setDifficultWords] = useState<WordItem[]>([]);
  const [masteredWords, setMasteredWords] = useState<WordItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshWords = useCallback(async () => {
    try {
      const [all, daily, saved, difficult, mastered] = await Promise.all([
        vocabularyService.getAllWords(),
        vocabularyService.getDailyWords(),
        vocabularyService.getSavedWords(),
        vocabularyService.getDifficultWords(),
        vocabularyService.getMasteredWords(),
      ]);
      setWords(all);
      setDailyWords(daily);
      setSavedWords(saved);
      setDifficultWords(difficult);
      setMasteredWords(mastered);
    } catch (err) {
      console.error('Failed to load words:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshWords();
  }, [refreshWords]);

  const ensureWordExists = async (id: string, fallbackWord?: WordItem): Promise<string> => {
    const existing = words.find((w) => w.id === id);
    if (existing) return existing.id;
    if (fallbackWord) {
      const saved = await vocabularyService.upsertWord(fallbackWord);
      return saved.id;
    }
    return id;
  };

  const toggleSaveWord = async (id: string, fallbackWord?: WordItem): Promise<WordItem> => {
    const targetId = await ensureWordExists(id, fallbackWord);
    const updated = await vocabularyService.toggleSaveWord(targetId);
    await refreshWords();
    return updated;
  };

  const toggleDifficult = async (id: string, fallbackWord?: WordItem): Promise<WordItem> => {
    const targetId = await ensureWordExists(id, fallbackWord);
    const updated = await vocabularyService.toggleDifficult(targetId);
    await refreshWords();
    return updated;
  };

  const markMastered = async (id: string, fallbackWord?: WordItem): Promise<WordItem> => {
    const targetId = await ensureWordExists(id, fallbackWord);
    const updated = await vocabularyService.markMastered(targetId);
    await refreshWords();
    return updated;
  };

  const searchWords = async (query: string) => {
    return vocabularyService.searchWords(query);
  };

  const filterWords = async (options: WordFilterOptions) => {
    return vocabularyService.filterWords(options);
  };

  return (
    <VocabularyContext.Provider
      value={{
        words,
        dailyWords,
        savedWords,
        difficultWords,
        masteredWords,
        loading,
        toggleSaveWord,
        toggleDifficult,
        markMastered,
        searchWords,
        filterWords,
        refreshWords,
      }}
    >
      {children}
    </VocabularyContext.Provider>
  );
};

export const useVocabulary = (): VocabularyContextType => {
  const context = useContext(VocabularyContext);
  if (!context) {
    throw new Error('useVocabulary must be used within a VocabularyProvider');
  }
  return context;
};

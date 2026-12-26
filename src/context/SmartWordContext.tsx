import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { WordItem } from '../types';
import { vocabularyService } from '../services';
import { useAdmin } from './AdminContext';
import { enrichWordItem } from '../utils/wordEnricher';

interface SmartWordContextType {
  activeWord: WordItem | null;
  isModalOpen: boolean;
  selectedSentence: { english: string; hindi?: string } | null;
  inspectWord: (wordOrToken: string) => Promise<void>;
  inspectSentence: (english: string, hindi?: string) => void;
  closeInspector: () => void;
  openWordDirectly: (wordItem: WordItem) => void;
  updateActiveWord: (updated: WordItem) => void;
}

const SmartWordContext = createContext<SmartWordContextType | undefined>(undefined);

export const SmartWordProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { allVocabWords } = useAdmin();
  const [activeWord, setActiveWord] = useState<WordItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedSentence, setSelectedSentence] = useState<{ english: string; hindi?: string } | null>(null);
  const latestLookupRef = useRef<string>('');

  const inspectWord = useCallback(async (wordOrToken: string) => {
    // Clean token: strip punctuation and whitespace
    const cleanWord = wordOrToken.replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’]/g, '').trim();
    if (!cleanWord) return;
    latestLookupRef.current = cleanWord.toLowerCase();

    // Search in live admin/book vocab first, then stored vocabulary service
    const matches = await vocabularyService.searchWords(cleanWord);
    const exactMatch =
      allVocabWords.find((w) => w.word.toLowerCase() === cleanWord.toLowerCase()) ||
      matches.find((w) => w.word.toLowerCase() === cleanWord.toLowerCase());

    if (exactMatch) {
      setActiveWord(exactMatch);
      setIsModalOpen(true);
    } else {
      const dynamicItem: WordItem = {
        id: `dyn-${cleanWord.toLowerCase()}`,
        word: cleanWord.charAt(0).toUpperCase() + cleanWord.slice(1),
        phoneticIpa: `/${cleanWord.toLowerCase()}/`,
        partOfSpeech: 'noun',
        cefrLevel: 'B1',
        hindiMeaning: cleanWord,
        hindiPronunciation: cleanWord,
        englishDefinition: '',
        examples: [],
        synonyms: [],
        antonyms: [],
        tags: ['contextual'],
        status: 'new',
        isSaved: false,
        isDifficult: false,
        isMastered: false,
      };
      setActiveWord(dynamicItem);
      setIsModalOpen(true);

      const enriched = await enrichWordItem(dynamicItem);
      if (latestLookupRef.current === cleanWord.toLowerCase()) {
        setActiveWord((prev) => (prev?.id === dynamicItem.id ? enriched : prev));
      }
    }
  }, [allVocabWords]);

  const openWordDirectly = useCallback((wordItem: WordItem) => {
    setActiveWord(wordItem);
    setIsModalOpen(true);
  }, []);

  const updateActiveWord = useCallback((updated: WordItem) => {
    setActiveWord(updated);
  }, []);

  const inspectSentence = useCallback((english: string, hindi?: string) => {
    setSelectedSentence({ english, hindi });
  }, []);

  const closeInspector = useCallback(() => {
    setIsModalOpen(false);
    setSelectedSentence(null);
  }, []);

  return (
    <SmartWordContext.Provider
      value={{
        activeWord,
        isModalOpen,
        selectedSentence,
        inspectWord,
        inspectSentence,
        closeInspector,
        openWordDirectly,
        updateActiveWord,
      }}
    >
      {children}
    </SmartWordContext.Provider>
  );
};

export const useSmartWord = (): SmartWordContextType => {
  const context = useContext(SmartWordContext);
  if (!context) {
    throw new Error('useSmartWord must be used within a SmartWordProvider');
  }
  return context;
};

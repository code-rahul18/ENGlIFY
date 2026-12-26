import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { WordItem, VocabCategory } from '../types/vocabulary.types';
import { StoryItem } from '../types/reading.types';
import { ModalItem } from '../types/modals.types';
import { ConversationScenario } from '../types/conversion.types';
import { HindiPracticeSentence } from '../types/tenses.types';
import { BOOK_VOCAB_WORDS } from '../data/bookVocabData';
import { VOCAB_CATEGORIES } from '../services/mock/data/mockVocabCategories';
import { ALL_MODALS } from '../data/modalsData';
import { CONVERSATION_SCENARIOS } from '../data/conversionData';
import { readingService } from '../services';
import { LocalStorageService } from '../services/storage/localStorageService';

const ADMIN_STORAGE_KEY = 'englify_admin_cms_v1';

export interface AdminCmsStore {
  customWords: WordItem[];
  hiddenWordIds: string[];
  customCategories: VocabCategory[];
  customModals: ModalItem[];
  customConversations: ConversationScenario[];
  customTenseSentences: HindiPracticeSentence[];
  announcement: string;
}

const DEFAULT_CMS_STORE: AdminCmsStore = {
  customWords: [],
  hiddenWordIds: [],
  customCategories: [],
  customModals: [],
  customConversations: [],
  customTenseSentences: [],
  announcement: '',
};

interface AdminContextValue {
  cms: AdminCmsStore;
  stories: StoryItem[];
  storiesLoading: boolean;

  // Merged live datasets used across app pages
  allVocabWords: WordItem[];
  allVocabCategories: VocabCategory[];
  allModals: ModalItem[];
  allConversations: ConversationScenario[];

  // Vocab Word CRUD
  saveVocabWord: (word: WordItem) => void;
  saveVocabWordsBulk: (words: WordItem[]) => void;
  deleteVocabWord: (wordId: string) => void;
  deleteVocabWordsBulk: (wordIds: string[]) => void;
  clearAllCustomWords: () => void;

  // Vocab Module / Category CRUD
  saveVocabCategory: (category: VocabCategory) => void;
  saveVocabCategoriesBulk: (categories: VocabCategory[]) => void;
  deleteVocabCategory: (categoryId: string) => void;

  // Story CRUD (persisted via readingService)
  saveStory: (story: StoryItem, isEdit?: boolean) => Promise<void>;
  saveStoriesBulk: (newStories: StoryItem[]) => Promise<void>;
  deleteStory: (storyId: string) => Promise<void>;
  refreshStories: () => Promise<void>;

  // Modal Lesson CRUD
  saveModalLesson: (modal: ModalItem) => void;
  deleteModalLesson: (modalId: string) => void;

  // Conversation Scenario CRUD
  saveConversation: (scenario: ConversationScenario) => void;
  deleteConversation: (scenarioId: string) => void;

  // Custom Tense Hindi Sentences CRUD
  saveTenseSentence: (sentence: HindiPracticeSentence) => void;
  saveTenseSentencesBulk: (sentences: HindiPracticeSentence[]) => void;
  deleteTenseSentence: (sentenceId: string) => void;

  // Announcement & Backup/Reset
  setAnnouncement: (text: string) => void;
  exportBackupJson: () => string;
  importBackupJson: (rawJson: string) => Promise<{ ok: boolean; message: string }>;
  resetAllCustomContent: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

function upsertById<T extends { id: string }>(list: T[], item: T): T[] {
  const idx = list.findIndex((x) => x.id === item.id);
  if (idx >= 0) {
    const copy = [...list];
    copy[idx] = item;
    return copy;
  }
  return [item, ...list];
}

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cms, setCms] = useState<AdminCmsStore>(() =>
    LocalStorageService.getItem<AdminCmsStore>(ADMIN_STORAGE_KEY, DEFAULT_CMS_STORE)
  );
  const [stories, setStories] = useState<StoryItem[]>([]);
  const [storiesLoading, setStoriesLoading] = useState<boolean>(true);

  useEffect(() => {
    LocalStorageService.setItem(ADMIN_STORAGE_KEY, cms);
  }, [cms]);

  const refreshStories = useCallback(async () => {
    setStoriesLoading(true);
    try {
      const list = await readingService.getAllStories();
      setStories(list);
    } finally {
      setStoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshStories();
  }, [refreshStories]);

  // Merged live datasets
  const allVocabWords = useMemo(() => {
    const hiddenSet = new Set(cms.hiddenWordIds);
    const customMap = new Map(cms.customWords.map((w) => [w.id, w]));
    const customWordNames = new Set(cms.customWords.map((w) => w.word.toLowerCase()));

    const builtIns = BOOK_VOCAB_WORDS.filter(
      (w) => !hiddenSet.has(w.id) && !customMap.has(w.id) && !customWordNames.has(w.word.toLowerCase())
    );
    return [...cms.customWords, ...builtIns];
  }, [cms.customWords, cms.hiddenWordIds]);

  const allVocabCategories = useMemo(() => {
    const customIds = new Set(cms.customCategories.map((c) => c.id));
    return [...cms.customCategories, ...VOCAB_CATEGORIES.filter((c) => !customIds.has(c.id))];
  }, [cms.customCategories]);

  const allModals = useMemo(() => {
    const customIds = new Set(cms.customModals.map((m) => m.id));
    return [...cms.customModals, ...ALL_MODALS.filter((m) => !customIds.has(m.id))];
  }, [cms.customModals]);

  const allConversations = useMemo(() => {
    const customIds = new Set(cms.customConversations.map((c) => c.id));
    return [
      ...cms.customConversations,
      ...CONVERSATION_SCENARIOS.filter((c) => !customIds.has(c.id)),
    ];
  }, [cms.customConversations]);

  // CRUD handlers
  const saveVocabWord = useCallback((word: WordItem) => {
    setCms((prev) => ({
      ...prev,
      customWords: upsertById(prev.customWords, word),
      hiddenWordIds: prev.hiddenWordIds.filter((id) => id !== word.id),
    }));
  }, []);

  const saveVocabWordsBulk = useCallback((words: WordItem[]) => {
    if (words.length === 0) return;
    setCms((prev) => {
      let nextCustom = [...prev.customWords];
      const newIds = new Set(words.map((w) => w.id));
      for (const word of words) {
        nextCustom = upsertById(nextCustom, word);
      }
      return {
        ...prev,
        customWords: nextCustom,
        hiddenWordIds: prev.hiddenWordIds.filter((id) => !newIds.has(id)),
      };
    });
  }, []);

  const deleteVocabWord = useCallback((wordId: string) => {
    setCms((prev) => {
      const isCustom = prev.customWords.some((w) => w.id === wordId);
      return {
        ...prev,
        customWords: prev.customWords.filter((w) => w.id !== wordId),
        hiddenWordIds: isCustom
          ? prev.hiddenWordIds
          : Array.from(new Set([...prev.hiddenWordIds, wordId])),
      };
    });
  }, []);

  const deleteVocabWordsBulk = useCallback((wordIds: string[]) => {
    if (wordIds.length === 0) return;
    const idSet = new Set(wordIds);
    setCms((prev) => {
      const customIdSet = new Set(prev.customWords.map((w) => w.id));
      const builtInIdsToHide = wordIds.filter((id) => !customIdSet.has(id));
      return {
        ...prev,
        customWords: prev.customWords.filter((w) => !idSet.has(w.id)),
        hiddenWordIds: Array.from(new Set([...prev.hiddenWordIds, ...builtInIdsToHide])),
      };
    });
  }, []);

  const clearAllCustomWords = useCallback(() => {
    setCms((prev) => ({
      ...prev,
      customWords: [],
    }));
  }, []);

  const saveVocabCategory = useCallback((category: VocabCategory) => {
    setCms((prev) => ({
      ...prev,
      customCategories: upsertById(prev.customCategories, category),
    }));
  }, []);

  const saveVocabCategoriesBulk = useCallback((categories: VocabCategory[]) => {
    if (categories.length === 0) return;
    setCms((prev) => {
      let nextCats = [...prev.customCategories];
      for (const cat of categories) {
        nextCats = upsertById(nextCats, cat);
      }
      return {
        ...prev,
        customCategories: nextCats,
      };
    });
  }, []);

  const deleteVocabCategory = useCallback((categoryId: string) => {
    setCms((prev) => ({
      ...prev,
      customCategories: prev.customCategories.filter((c) => c.id !== categoryId),
    }));
  }, []);

  const saveStory = useCallback(async (story: StoryItem, isEdit = false) => {
    if (isEdit) {
      await readingService.updateStory(story);
    } else {
      await readingService.createStory(story);
    }
    await refreshStories();
  }, [refreshStories]);

  const saveStoriesBulk = useCallback(async (newStories: StoryItem[]) => {
    if (newStories.length === 0) return;
    await readingService.createStoriesBulk(newStories);
    await refreshStories();
  }, [refreshStories]);

  const deleteStory = useCallback(async (storyId: string) => {
    await readingService.deleteStory(storyId);
    await refreshStories();
  }, [refreshStories]);

  const saveModalLesson = useCallback((modal: ModalItem) => {
    setCms((prev) => ({
      ...prev,
      customModals: upsertById(prev.customModals, modal),
    }));
  }, []);

  const deleteModalLesson = useCallback((modalId: string) => {
    setCms((prev) => ({
      ...prev,
      customModals: prev.customModals.filter((m) => m.id !== modalId),
    }));
  }, []);

  const saveConversation = useCallback((scenario: ConversationScenario) => {
    setCms((prev) => ({
      ...prev,
      customConversations: upsertById(prev.customConversations, scenario),
    }));
  }, []);

  const deleteConversation = useCallback((scenarioId: string) => {
    setCms((prev) => ({
      ...prev,
      customConversations: prev.customConversations.filter((c) => c.id !== scenarioId),
    }));
  }, []);

  const saveTenseSentence = useCallback((sentence: HindiPracticeSentence) => {
    const clean: HindiPracticeSentence = { ...sentence, isCustom: true };
    setCms((prev) => ({
      ...prev,
      customTenseSentences: upsertById(prev.customTenseSentences ?? [], clean),
    }));
  }, []);

  const saveTenseSentencesBulk = useCallback((sentences: HindiPracticeSentence[]) => {
    if (sentences.length === 0) return;
    setCms((prev) => {
      let next = [...(prev.customTenseSentences ?? [])];
      for (const s of sentences) {
        next = upsertById(next, { ...s, isCustom: true });
      }
      return {
        ...prev,
        customTenseSentences: next,
      };
    });
  }, []);

  const deleteTenseSentence = useCallback((sentenceId: string) => {
    setCms((prev) => ({
      ...prev,
      customTenseSentences: (prev.customTenseSentences ?? []).filter(
        (s) => s.id !== sentenceId
      ),
    }));
  }, []);

  const setAnnouncement = useCallback((text: string) => {
    setCms((prev) => ({ ...prev, announcement: text }));
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: 'Englify',
        cms,
        stories,
      },
      null,
      2
    );
  }, [cms, stories]);

  const importBackupJson = useCallback(
    async (rawJson: string): Promise<{ ok: boolean; message: string }> => {
      try {
        const parsed = JSON.parse(rawJson);
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, message: 'Invalid JSON file format.' };
        }
        if (parsed.cms) {
          setCms({
            customWords: Array.isArray(parsed.cms.customWords) ? parsed.cms.customWords : [],
            hiddenWordIds: Array.isArray(parsed.cms.hiddenWordIds) ? parsed.cms.hiddenWordIds : [],
            customCategories: Array.isArray(parsed.cms.customCategories)
              ? parsed.cms.customCategories
              : [],
            customModals: Array.isArray(parsed.cms.customModals) ? parsed.cms.customModals : [],
            customConversations: Array.isArray(parsed.cms.customConversations)
              ? parsed.cms.customConversations
              : [],
            customTenseSentences: Array.isArray(parsed.cms.customTenseSentences)
              ? parsed.cms.customTenseSentences
              : [],
            announcement: typeof parsed.cms.announcement === 'string' ? parsed.cms.announcement : '',
          });
        }
        if (Array.isArray(parsed.stories)) {
          for (const st of parsed.stories as StoryItem[]) {
            if (st && st.id && st.title) {
              await readingService.updateStory(st);
            }
          }
          await refreshStories();
        }
        return { ok: true, message: 'Backup imported and applied successfully!' };
      } catch {
        return { ok: false, message: 'Could not parse JSON. Please verify the file.' };
      }
    },
    [refreshStories]
  );

  const resetAllCustomContent = useCallback(async () => {
    setCms(DEFAULT_CMS_STORE);
    await readingService.resetStories();
    await refreshStories();
  }, [refreshStories]);

  const value = useMemo<AdminContextValue>(
    () => ({
      cms,
      stories,
      storiesLoading,
      allVocabWords,
      allVocabCategories,
      allModals,
      allConversations,
      saveVocabWord,
      saveVocabWordsBulk,
      deleteVocabWord,
      deleteVocabWordsBulk,
      clearAllCustomWords,
      saveVocabCategory,
      saveVocabCategoriesBulk,
      deleteVocabCategory,
      saveStory,
      saveStoriesBulk,
      deleteStory,
      refreshStories,
      saveModalLesson,
      deleteModalLesson,
      saveConversation,
      deleteConversation,
      saveTenseSentence,
      saveTenseSentencesBulk,
      deleteTenseSentence,
      setAnnouncement,
      exportBackupJson,
      importBackupJson,
      resetAllCustomContent,
    }),
    [
      cms,
      stories,
      storiesLoading,
      allVocabWords,
      allVocabCategories,
      allModals,
      allConversations,
      saveVocabWord,
      saveVocabWordsBulk,
      deleteVocabWord,
      deleteVocabWordsBulk,
      clearAllCustomWords,
      saveVocabCategory,
      saveVocabCategoriesBulk,
      deleteVocabCategory,
      saveStory,
      saveStoriesBulk,
      deleteStory,
      refreshStories,
      saveModalLesson,
      deleteModalLesson,
      saveConversation,
      deleteConversation,
      saveTenseSentence,
      saveTenseSentencesBulk,
      deleteTenseSentence,
      setAnnouncement,
      exportBackupJson,
      importBackupJson,
      resetAllCustomContent,
    ]
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export const useAdmin = (): AdminContextValue => {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return ctx;
};

import { CEFRLevel } from './user.types';

export type PartOfSpeech = 
  | 'noun' 
  | 'verb' 
  | 'adjective' 
  | 'adverb' 
  | 'preposition' 
  | 'conjunction' 
  | 'pronoun' 
  | 'idiom' 
  | 'phrasal_verb';

export type WordStatus = 'new' | 'saved' | 'difficult' | 'mastered' | 'today_target';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface BilingualExample {
  english: string;
  hindi: string;
}

export interface VerbForms {
  v1: string;        // Base form: "create"
  v2: string;        // Past: "created"
  v3: string;        // Past participle: "created"
  ving: string;      // Continuous: "creating"
  hindiMeaning: string;    // Hindi meaning of verb
  pronunciation: string;   // Hindi script pronunciation
}

export interface TenseSentence {
  sentence: string;
  hindi: string;
}

export interface TenseExample {
  tenseName: string;         // "Simple Present"
  hindiName: string;         // "सामान्य वर्तमान"
  structure: string;         // "Subject + V1 + Object"
  helpingVerb: string;       // "do / does"
  verbForm: string;          // "V1"
  positive: TenseSentence;
  negative: TenseSentence;
  interrogative: TenseSentence;
  whQuestion: TenseSentence;
}

export interface Collocation {
  phrase: string;            // "make a decision"
  meaning: string;           // "decide something"
  example: string;
}

export interface CommonMistakeVocab {
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface RealConversation {
  situation: string;         // "At the office"
  dialogue: { speaker: string; line: string }[];
}

export interface WordItem {
  id: string;
  word: string;
  phoneticIpa: string;
  partOfSpeech: PartOfSpeech;
  cefrLevel: CEFRLevel;
  difficultyLevel?: DifficultyLevel;
  categoryId?: string;        // links to VocabCategory
  
  // Hindi Assistance
  hindiMeaning: string;
  hindiPronunciation: string;
  
  // Detailed Explanations
  englishDefinition: string;
  detailedDefinition?: string;
  usageNotes?: string;        // "When/where to use this word"
  examples: BilingualExample[];
  
  // Extended learning data
  verbForms?: VerbForms;
  tenseExamples?: TenseExample[];   // All 12 tenses
  collocations?: Collocation[];
  realConversations?: RealConversation[];
  vocabCommonMistakes?: CommonMistakeVocab[];
  
  // Relations
  synonyms: string[];
  antonyms: string[];
  
  // Audio & Tags
  audioUrl?: string;
  tags: string[];
  
  // Learning State & Spaced Repetition
  status: WordStatus;
  isSaved: boolean;
  isDifficult: boolean;
  isMastered: boolean;
  lastReviewedDate?: string;
  reviewIntervalDays?: number;
}

export interface WordFilterOptions {
  searchQuery?: string;
  status?: WordStatus | 'all';
  cefrLevel?: CEFRLevel | 'all';
  partOfSpeech?: PartOfSpeech | 'all';
  tag?: string;
  categoryId?: string;
  difficultyLevel?: DifficultyLevel | 'all';
}

// ───── Category Types ─────

export interface VocabSubcategory {
  id: string;
  name: string;
  wordCount: number;
}

export interface VocabCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;          // Lucide icon name
  color: string;             // Tailwind color class prefix e.g. 'blue'
  totalWords: number;
  learnedWords: number;
  subcategories: VocabSubcategory[];
}

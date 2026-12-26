import { CEFRLevel } from './user.types';

export type GrammarCategory = 
  | 'tenses' 
  | 'modals' 
  | 'wh_questions' 
  | 'sentence_structures' 
  | 'prepositions' 
  | 'articles' 
  | 'active_passive' 
  | 'conditionals';

export interface RuleFormula {
  structure: string;       // e.g. "Subject + has/have + Verb (3rd form) + Object"
  hindiStructure: string;  // e.g. "कर्ता + has/have + क्रिया (III) + कर्म"
  usageNote: string;
}

export interface CommonMistake {
  incorrect: string;       // e.g. "I am having two cars."
  correct: string;         // e.g. "I have two cars."
  whyExplanation: string;
  hindiExplanation: string;
}

export interface GrammarExerciseItem {
  id: string;
  prompt: string;
  hindiPrompt?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hindiExplanation: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  hindiTitle: string;
  category: GrammarCategory;
  cefrLevel: CEFRLevel;
  overview: string;
  hindiOverview: string;
  formula: RuleFormula;
  examples: {
    english: string;
    hindi: string;
    highlightedKeywords: string[];
  }[];
  commonMistakes: CommonMistake[];
  exercises: GrammarExerciseItem[];
  isCompleted?: boolean;
}

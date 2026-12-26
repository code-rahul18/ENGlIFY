export type TranslationDirection = 'hinglish-to-en' | 'en-to-hinglish';

export type TranslatorMode = 'translate' | 'compare';

export type GrammarSeverity = 'error' | 'warning' | 'style';

export interface GrammarIssue {
  id: string;
  rule: string;
  severity: GrammarSeverity;
  wrongSegment: string;
  suggestion: string;
  hinglishExplanation: string;
  englishExplanation: string;
}

export interface EnglishCheckResult {
  original: string;
  corrected: string;
  naturalUpgrade: string;
  isCorrect: boolean;
  score: number; // 0 - 100
  verdictLabel: 'Perfect English!' | 'Almost Correct (Minor Polish)' | 'Needs Grammar Fix';
  verdictHinglish: string;
  detectedTense: string;
  issues: GrammarIssue[];
  hinglishMeaning: string;
  onlineChecked?: boolean;
}

export interface ToneVariants {
  standard: string;
  casual: string;
  polite: string;
}

export interface WordGlossaryItem {
  source: string;
  target: string;
  note?: string;
}

export interface TranslationResult {
  direction: TranslationDirection;
  input: string;
  primaryOutput: string;
  secondaryOutput?: string; // e.g., natural upgrade or Hinglish back-check
  hindiOutput?: string;     // Devanagari Hindi when online boost is active
  tones?: ToneVariants;
  detectedTense?: string;
  grammarFormula?: string;
  grammarTipHinglish: string;
  wordBreakdown: WordGlossaryItem[];
  englishCheck?: EnglishCheckResult;
  sourceMethod: 'phrase-match' | 'grammar-engine' | 'online-assisted';
}

export interface CompareCheckResult {
  hinglishIntent: string;
  userEnglish: string;
  expectedEnglish: string;
  tones: ToneVariants;
  englishCheck: EnglishCheckResult;
  meaningMatchPercent: number;
  meaningVerdict: 'Exact Match!' | 'Close Match' | 'Meaning Mismatch';
  meaningFeedbackHinglish: string;
}

export interface TranslatorSample {
  id: string;
  category: string;
  direction: TranslationDirection;
  input: string;
  hint?: string;
  compareHinglish?: string;
}

export interface TranslatorHistoryItem {
  id: string;
  timestamp: number;
  direction: TranslationDirection;
  input: string;
  output: string;
  score?: number;
}

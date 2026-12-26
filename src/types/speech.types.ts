export type VoiceAccent = 'en-US' | 'en-GB' | 'en-IN';

export interface VoiceConfig {
  accent: VoiceAccent;
  rate: number; // 0.75, 1.0, 1.25
  pitch: number;
}

export interface MinimalPair {
  id: string;
  word1: string;
  word2: string;
  phonetic1: string;
  phonetic2: string;
  meaning1Hindi: string;
  meaning2Hindi: string;
  differenceTip: string;
}

export interface PronunciationChallenge {
  id: string;
  targetText: string;
  phoneticIpa: string;
  hindiPronunciation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  expectedKeywords: string[];
}

export interface SpeechRecognitionResult {
  spokenText: string;
  confidence: number;
  matchPercentage: number;
  isMatch: boolean;
  feedback: string;
}

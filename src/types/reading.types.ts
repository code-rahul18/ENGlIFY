import { CEFRLevel } from './user.types';

export type StoryCategory = 
  | 'daily_conversations' 
  | 'short_stories' 
  | 'inspirational' 
  | 'professional_business' 
  | 'news_articles';

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  hindiExplanation?: string;
}

export type StoryImageLayout = 'full' | 'left' | 'right';

export interface StoryParagraph {
  id: string;
  paragraphIndex: number;
  englishText: string;
  hindiTranslation: string;
  audioTimestampSec?: number;
  imageUrl?: string;
  imageCaption?: string;
  imageLayout?: StoryImageLayout;
}

export interface StoryItem {
  id: string;
  title: string;
  hindiTitle: string;
  summary: string;
  category: StoryCategory;
  cefrLevel: CEFRLevel;
  estimatedReadTimeMinutes: number;
  wordCount: number;
  coverImageUrl?: string;
  coverImageCaption?: string;
  audioDurationSec?: number;
  paragraphs: StoryParagraph[];
  comprehensionQuestions: ComprehensionQuestion[];
  isCompleted?: boolean;
  isBookmarked?: boolean;
}

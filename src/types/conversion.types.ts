// ============================================================
// ENGLIFY – Real-Life Conversations Studio Types
// ============================================================

export type ConversationTypeId =
  | 'friends_group'
  | 'daily_life'
  | 'office_work'
  | 'interview'
  | 'storytelling'
  | 'travel_dining'
  | 'phone_calls'
  | 'opinions_debate';

export type ConversationThemeColor =
  | 'brand'
  | 'emerald'
  | 'amber'
  | 'violet'
  | 'rose'
  | 'cyan';

export interface DialogueTurn {
  id: string;
  speaker: string;
  speakerBadge: 'A' | 'B' | 'C' | 'D';
  isUserRole?: boolean;
  english: string;
  hindi: string;
  naturalAlternative?: string;
  phraseHighlight?: string;
}

export interface ConversationKeyPhrase {
  id: string;
  phrase: string;
  hindiMeaning: string;
  whenToUse: string;
  example: string;
}

export interface ConversationRoleplayPrompt {
  id: string;
  promptSpeaker: string;
  promptLine: string;
  promptHindi: string;
  options: {
    text: string;
    tone: string;
    isBest: boolean;
    feedback: string;
  }[];
}

export interface ConversationScenario {
  id: string;
  typeId: ConversationTypeId;
  title: string;
  hindiTitle: string;
  setting: string;
  level: 'A2' | 'B1' | 'B2';
  participantsCount: number;
  participantsLabel: string;
  durationMinutes: number;
  color: ConversationThemeColor;
  turns: DialogueTurn[];
  keyPhrases: ConversationKeyPhrase[];
  roleplayCheck?: ConversationRoleplayPrompt;
}

export interface ConversationCategoryMeta {
  id: ConversationTypeId;
  title: string;
  hindiTitle: string;
  tagline: string;
  toneLabel: string;
  color: ConversationThemeColor;
  cefrRange: string;
  starterTips: string[];
}

export interface ConversationProgressState {
  completedScenarioIds: string[];
  bookmarkedPhraseIds: string[];
  roleplayCorrectCount: number;
  roleplayAttemptedCount: number;
}

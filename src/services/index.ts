import { IVocabularyService } from './interfaces/IVocabularyService';
import { IReadingService } from './interfaces/IReadingService';
import { IGrammarService } from './interfaces/IGrammarService';
import { IAssessmentService } from './interfaces/IAssessmentService';
import { IUserService } from './interfaces/IUserService';
import { ISpeechService } from './interfaces/ISpeechService';

import { MockVocabularyService } from './mock/mockVocabularyService';
import { MockReadingService } from './mock/mockReadingService';
import { MockGrammarService } from './mock/mockGrammarService';
import { MockAssessmentService } from './mock/mockAssessmentService';
import { MockUserService } from './mock/mockUserService';
import { speechService } from './speech/speechService';

// Service Singletons (Hot-swappable when ASP.NET Core backend is activated)
export const vocabularyService: IVocabularyService = new MockVocabularyService();
export const readingService: IReadingService = new MockReadingService();
export const grammarService: IGrammarService = new MockGrammarService();
export const assessmentService: IAssessmentService = new MockAssessmentService();
export const userService: IUserService = new MockUserService();
export const audioSpeechService: ISpeechService = speechService;

export * from './interfaces/IVocabularyService';
export * from './interfaces/IReadingService';
export * from './interfaces/IGrammarService';
export * from './interfaces/IAssessmentService';
export * from './interfaces/IUserService';
export * from './interfaces/ISpeechService';
export * from './storage/localStorageService';
export * from './speech/speechService';

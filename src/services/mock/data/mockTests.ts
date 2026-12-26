import { QuizQuestion } from '../../../types';

export const INITIAL_MOCK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    skillType: 'vocabulary',
    topicRef: 'persistence_determination',
    prompt: 'Choose the word closest in meaning to "Persistence":',
    options: ['Perseverance', 'Hesitation', 'Confusion', 'Disinterest'],
    correctOptionIndex: 0,
    explanation: 'Persistence means to keep continuing despite hurdles; perseverance is an exact synonym.',
    hindiExplanation: 'Perseverance is an exact synonym for persistence.'
  },
  {
    id: 'q-2',
    skillType: 'grammar',
    topicRef: 'prepositions_of_time',
    prompt: 'Select the grammatically correct sentence:',
    options: [
      'The seminar begins in 10:00 AM on Monday.',
      'The seminar begins at 10:00 AM on Monday.',
      'The seminar begins on 10:00 AM in Monday.',
      'The seminar begins at 10:00 AM in Monday.'
    ],
    correctOptionIndex: 1,
    explanation: 'Exact clock times take "at" (at 10:00 AM) and days of the week take "on" (on Monday).',
    hindiExplanation: 'Use at for clock time and on for days.'
  },
  {
    id: 'q-3',
    skillType: 'vocabulary',
    topicRef: 'eloquent_communication',
    prompt: 'An "Eloquent" speaker is someone who is:',
    options: [
      'Very silent and shy',
      'Articulate, fluent, and persuasive in speech',
      'Extremely aggressive',
      'Unable to express clear ideas'
    ],
    correctOptionIndex: 1,
    explanation: 'Eloquent refers to expressing oneself fluently, persuasively, and with clarity.',
    hindiExplanation: 'Eloquent means fluent and persuasive.'
  },
  {
    id: 'q-4',
    skillType: 'grammar',
    topicRef: 'stative_verbs',
    prompt: 'Identify the grammatically correct statement:',
    options: [
      'I am knowing the answer to this question.',
      'I know the answer to this question.',
      'I am knowing about the answer.',
      'I was knowing the answer.'
    ],
    correctOptionIndex: 1,
    explanation: '"Know" is a stative verb and is used in simple present form, not present continuous.',
    hindiExplanation: 'Know is a stative verb and does not take continuous aspect.'
  },
  {
    id: 'q-5',
    skillType: 'reading',
    topicRef: 'reading_comprehension',
    prompt: 'When polite requests are made in professional environments, which auxiliary is preferred?',
    options: ['Must', 'Could', 'Shall', 'Can only'],
    correctOptionIndex: 1,
    explanation: '"Could" is the universally accepted standard for courteous workplace requests.',
    hindiExplanation: 'Could is preferred for courteous workplace requests.'
  }
];

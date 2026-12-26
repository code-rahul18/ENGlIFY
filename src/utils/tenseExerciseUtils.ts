import { Exercise } from '../data/tensesData';
import { ExerciseType } from '../types/tenses.types';

/**
 * Map pedagogical exercise types from tensesData into TensesContext MistakeRecord ExerciseType.
 */
export function mapExerciseType(type: Exercise['type']): ExerciseType {
  switch (type) {
    case 'fill_blank':
      return 'fill_blank';
    case 'sentence_builder':
      return 'sentence_builder';
    case 'correct_mistake':
      return 'sentence_correction';
    case 'convert':
      return 'sentence_transformation';
    case 'identify_tense':
    case 'translate':
    default:
      return 'multiple_choice';
  }
}

/**
 * Human-readable badge label for an exercise type.
 */
export const EXERCISE_TYPE_LABELS: Record<Exercise['type'], string> = {
  fill_blank: 'Fill in the Blank',
  translate: 'Translate (Hindi → English)',
  correct_mistake: 'Spot & Fix Mistake',
  identify_tense: 'Identify the Tense',
  sentence_builder: 'Sentence Builder',
  convert: 'Transform Sentence',
};

/**
 * Normalize an answer string for lenient punctuation/spacing comparison.
 */
export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.?!]+$/, '')
    .toLowerCase();
}

/**
 * Check whether the user's answer matches the exercise's correctAnswer.
 */
export function isExerciseAnswerCorrect(userAnswer: string, correctAnswer: string): boolean {
  return normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer);
}

/**
 * Deterministically or randomly shuffle an array without mutating the source.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Avoid leaking the answer inside sentence_builder prompts when question embeds correctAnswer.
 */
export function getSafeExercisePrompt(exercise: Exercise): string {
  if (exercise.type === 'sentence_builder') {
    const normQuestion = normalizeAnswer(exercise.question);
    const normAnswer = normalizeAnswer(exercise.correctAnswer);
    if (normAnswer && normQuestion.includes(normAnswer)) {
      return 'Pick the right words in order to build the correct English sentence (watch out for extra distractor words):';
    }
  }
  return exercise.question;
}

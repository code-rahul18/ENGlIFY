import {
  HindiPracticeSentence,
  HindiSentenceLevel,
  HindiSentenceType,
} from '../types/tenses.types';

const CONTRACTION_REPLACEMENTS: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bit'll\b/g, 'it will'],
  [/\bi'd\b/g, 'i had'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bthat's\b/g, 'that is'],
  [/\bwhat's\b/g, 'what is'],
  [/\bwhere's\b/g, 'where is'],
];

/**
 * Normalize an English sentence for lenient grading (case, punctuation, spacing, contractions).
 */
export function normalizeEnglishSentence(text: string): string {
  let s = text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”"]/g, '')
    .trim();

  for (const [pattern, replacement] of CONTRACTION_REPLACEMENTS) {
    s = s.replace(pattern, replacement);
  }

  return s
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SentenceEvaluationResult {
  isCorrect: boolean;
  matchScore: number; // 0-100 word overlap score
  feedbackTitle: string;
  feedbackHindi: string;
  matchedExpected: string;
  missingWords: string[];
  extraWords: string[];
}

/**
 * Evaluate a user's typed English translation against the expected sentence and optional alternatives.
 */
export function evaluateSentenceTranslation(
  userInput: string,
  expectedEnglish: string,
  acceptableAnswers: string[] = [],
): SentenceEvaluationResult {
  const normUser = normalizeEnglishSentence(userInput);
  const candidates = [expectedEnglish, ...acceptableAnswers].filter(
    (c) => c && c.trim().length > 0,
  );

  // Check exact normalized match (also allow raw without contraction normalization for he's = he has)
  const rawLowerUser = userInput
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  for (const candidate of candidates) {
    const normCand = normalizeEnglishSentence(candidate);
    const rawCand = candidate
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (normUser && (normUser === normCand || rawLowerUser === rawCand)) {
      return {
        isCorrect: true,
        matchScore: 100,
        feedbackTitle: 'Bilkul Sahi! Perfect English Sentence.',
        feedbackHindi: 'शानदार! आपने बिल्कुल सही अंग्रेज़ी वाक्य बनाया है।',
        matchedExpected: candidate,
        missingWords: [],
        extraWords: [],
      };
    }
  }

  // Compute closest candidate by token overlap to give constructive feedback
  const userTokens = normUser ? normUser.split(' ') : [];
  let bestCandidate = expectedEnglish;
  let bestScore = -1;
  let bestMissing: string[] = [];
  let bestExtra: string[] = [];

  for (const candidate of candidates) {
    const candTokens = normalizeEnglishSentence(candidate).split(' ').filter(Boolean);
    const userSet = new Set(userTokens);
    const candSet = new Set(candTokens);

    const missing = candTokens.filter((t) => !userSet.has(t));
    const extra = userTokens.filter((t) => !candSet.has(t));
    const hits = candTokens.length - missing.length;
    const unionSize = new Set([...candTokens, ...userTokens]).size || 1;
    const score = Math.round((hits / unionSize) * 100);

    if (score > bestScore) {
      bestScore = score;
      bestCandidate = candidate;
      bestMissing = missing;
      bestExtra = extra;
    }
  }

  const clampedScore = Math.max(0, Math.min(99, bestScore));

  return {
    isCorrect: false,
    matchScore: clampedScore,
    feedbackTitle:
      clampedScore >= 75
        ? 'Very Close! Check small grammar or word differences.'
        : 'Not quite right — compare with the correct sentence below.',
    feedbackHindi:
      clampedScore >= 75
        ? 'आप बहुत करीब हैं! बस छोटे शब्दों या tense के नियम पर ध्यान दें।'
        : 'सही अंग्रेज़ी वाक्य नीचे देखें और फॉर्मूले से मिलाएँ।',
    matchedExpected: bestCandidate,
    missingWords: Array.from(new Set(bestMissing)),
    extraWords: Array.from(new Set(bestExtra)),
  };
}

export interface BulkSentenceParseResult {
  items: HindiPracticeSentence[];
  duplicatesCount: number;
  skippedCount: number;
}

/**
 * Parse bulk Hindi -> English sentences pasted in Admin Studio.
 * Supports:
 * - JSON array of { hindi, english, hint?, acceptableAnswers?, sentenceType?, level? }
 * - Lines formatted as: Hindi | English | Optional Hint | Optional Type (positive/negative/interrogative/wh)
 * - Tab-separated lines: Hindi \t English \t Optional Hint
 */
export function parseBulkHindiSentences(
  rawText: string,
  tenseId: string,
  defaultType: HindiSentenceType = 'positive',
  defaultLevel: HindiSentenceLevel = 'intermediate',
  existingSentences: HindiPracticeSentence[] = [],
): BulkSentenceParseResult {
  const existingKeys = new Set(
    existingSentences.map((s) => normalizeEnglishSentence(s.english)),
  );
  const seenInBatch = new Set<string>();
  const items: HindiPracticeSentence[] = [];
  let duplicatesCount = 0;
  let skippedCount = 0;

  const trimmed = rawText.trim();
  if (!trimmed) {
    return { items: [], duplicatesCount: 0, skippedCount: 0 };
  }

  const pushCandidate = (cand: {
    hindi?: string;
    english?: string;
    hint?: string;
    acceptableAnswers?: string[];
    sentenceType?: string;
    level?: string;
    explanation?: string;
  }) => {
    const hindi = (cand.hindi ?? '').trim();
    const english = (cand.english ?? '').trim();
    if (!hindi || !english) {
      skippedCount += 1;
      return;
    }

    const norm = normalizeEnglishSentence(english);
    if (!norm) {
      skippedCount += 1;
      return;
    }

    if (existingKeys.has(norm) || seenInBatch.has(norm)) {
      duplicatesCount += 1;
      return;
    }
    seenInBatch.add(norm);

    const validTypes: HindiSentenceType[] = ['positive', 'negative', 'interrogative', 'wh'];
    const validLevels: HindiSentenceLevel[] = ['beginner', 'intermediate', 'advanced'];

    const rawType = (cand.sentenceType ?? '').toLowerCase().trim() as HindiSentenceType;
    const inferredType: HindiSentenceType = validTypes.includes(rawType)
      ? rawType
      : english.endsWith('?')
      ? /^(what|where|when|why|who|whom|whose|which|how)\b/i.test(english)
        ? 'wh'
        : 'interrogative'
      : /\b(not|n't|never)\b/i.test(english)
      ? 'negative'
      : defaultType;

    const rawLevel = (cand.level ?? '').toLowerCase().trim() as HindiSentenceLevel;
    const level: HindiSentenceLevel = validLevels.includes(rawLevel)
      ? rawLevel
      : defaultLevel;

    items.push({
      id: `adm-ts-${tenseId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tenseId,
      hindi,
      english,
      acceptableAnswers: cand.acceptableAnswers?.filter(Boolean),
      sentenceType: inferredType,
      level,
      hint: cand.hint?.trim() || undefined,
      explanation: cand.explanation?.trim() || undefined,
      isCustom: true,
    });
  };

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      arr.forEach((entry) => {
        if (entry && typeof entry === 'object') {
          pushCandidate({
            hindi: entry.hindi ?? entry.hindiSentence ?? entry.hi,
            english: entry.english ?? entry.englishSentence ?? entry.en,
            hint: entry.hint,
            acceptableAnswers: Array.isArray(entry.acceptableAnswers)
              ? entry.acceptableAnswers
              : undefined,
            sentenceType: entry.sentenceType ?? entry.type,
            level: entry.level,
            explanation: entry.explanation,
          });
        }
      });
      return { items, duplicatesCount, skippedCount };
    } catch {
      // Fall through to line-by-line parser
    }
  }

  const lines = trimmed.split(/\r?\n/);
  for (const line of lines) {
    const clean = line.trim();
    if (!clean || clean.startsWith('#') || clean.startsWith('//')) continue;

    const parts = clean.includes('|')
      ? clean.split('|')
      : clean.includes('\t')
      ? clean.split('\t')
      : clean.split('->');

    if (parts.length < 2) {
      skippedCount += 1;
      continue;
    }

    pushCandidate({
      hindi: parts[0],
      english: parts[1],
      hint: parts[2],
      sentenceType: parts[3],
      level: parts[4],
    });
  }

  return { items, duplicatesCount, skippedCount };
}

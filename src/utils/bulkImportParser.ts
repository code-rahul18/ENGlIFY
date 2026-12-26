import {
  WordItem,
  VocabCategory,
  PartOfSpeech,
  BilingualExample,
} from '../types/vocabulary.types';
import {
  StoryItem,
  StoryCategory,
  StoryParagraph,
  ComprehensionQuestion,
} from '../types/reading.types';
import { CEFRLevel } from '../types/user.types';

export interface DuplicateEntry {
  label: string;
  reason: 'Already exists in app' | 'Duplicate inside uploaded input';
}

export interface BulkVocabResult {
  items: WordItem[];
  newCategories: VocabCategory[];
  duplicates: DuplicateEntry[];
  totalParsed: number;
  detectedFormat: 'JSON' | 'CSV / TSV' | 'Smart Text';
}

export interface BulkStoryResult {
  items: StoryItem[];
  duplicates: DuplicateEntry[];
  totalParsed: number;
  detectedFormat: 'JSON' | 'Structured Text / Markdown';
}

const VALID_POS: PartOfSpeech[] = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'conjunction',
  'pronoun',
  'idiom',
  'phrasal_verb',
];

const VALID_CEFR: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const CATEGORY_KEYWORDS: { categoryId: string; keywords: string[] }[] = [
  {
    categoryId: 'office-workplace',
    keywords: ['office', 'meeting', 'deadline', 'colleague', 'manager', 'boss', 'client', 'report', 'salary', 'email', 'project', 'workplace', 'corporate'],
  },
  {
    categoryId: 'interview-career',
    keywords: ['interview', 'resume', 'career', 'hire', 'candidate', 'skill', 'promotion', 'experience', 'job'],
  },
  {
    categoryId: 'technology-computer',
    keywords: ['computer', 'software', 'code', 'internet', 'app', 'digital', 'server', 'data', 'algorithm', 'device', 'screen', 'network', 'ai'],
  },
  {
    categoryId: 'business-management',
    keywords: ['business', 'strategy', 'profit', 'market', 'revenue', 'startup', 'growth', 'brand', 'company'],
  },
  {
    categoryId: 'finance-economics',
    keywords: ['money', 'bank', 'budget', 'loan', 'tax', 'invest', 'price', 'cost', 'expense', 'payment'],
  },
  {
    categoryId: 'food-cooking',
    keywords: ['food', 'cook', 'kitchen', 'meal', 'dish', 'taste', 'spicy', 'sweet', 'breakfast', 'dinner', 'restaurant'],
  },
  {
    categoryId: 'travel-transportation',
    keywords: ['travel', 'airport', 'flight', 'train', 'hotel', 'ticket', 'trip', 'journey', 'luggage', 'passport'],
  },
  {
    categoryId: 'health-body',
    keywords: ['health', 'doctor', 'hospital', 'medicine', 'pain', 'fever', 'fitness', 'exercise', 'diet', 'body'],
  },
  {
    categoryId: 'emotions-feelings',
    keywords: ['happy', 'sad', 'angry', 'fear', 'anxious', 'excited', 'calm', 'confident', 'grateful', 'emotion', 'feeling'],
  },
  {
    categoryId: 'education-study',
    keywords: ['school', 'college', 'study', 'exam', 'learn', 'student', 'teacher', 'book', 'degree', 'lecture'],
  },
  {
    categoryId: 'nature-environment',
    keywords: ['nature', 'tree', 'river', 'mountain', 'climate', 'weather', 'rain', 'forest', 'earth', 'pollution'],
  },
];

function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCefr(raw: unknown, fallbackWord = ''): CEFRLevel {
  if (typeof raw === 'string') {
    const upper = raw.trim().toUpperCase() as CEFRLevel;
    if (VALID_CEFR.includes(upper)) return upper;
  }
  const len = fallbackWord.replace(/\s+/g, '').length;
  if (len <= 4) return 'A2';
  if (len <= 7) return 'B1';
  if (len <= 10) return 'B2';
  return 'C1';
}

function normalizePos(raw: unknown, word: string, definition: string): PartOfSpeech {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase().replace(/\s+/g, '_') as PartOfSpeech;
    if (VALID_POS.includes(cleaned)) return cleaned;
  }
  const wordsCount = word.trim().split(/\s+/).length;
  if (wordsCount === 2) return 'phrasal_verb';
  if (wordsCount >= 3) return 'idiom';
  const defLower = definition.trim().toLowerCase();
  const wLower = word.trim().toLowerCase();
  if (defLower.startsWith('to ')) return 'verb';
  if (wLower.endsWith('ly')) return 'adverb';
  if (/(ous|ful|less|able|ible|ive|ic)$/.test(wLower)) return 'adjective';
  return 'noun';
}

function inferVocabCategory(
  explicitCategory: string | undefined,
  textSignal: string,
  existingCategories: VocabCategory[],
  createdCategoriesMap: Map<string, VocabCategory>,
  autoCreateCategories: boolean,
  fallbackCategoryId: string
): string {
  if (explicitCategory && explicitCategory.trim()) {
    const target = explicitCategory.trim().toLowerCase();
    const matched = existingCategories.find(
      (c) =>
        c.id.toLowerCase() === target ||
        c.name.toLowerCase() === target ||
        c.name.toLowerCase().includes(target) ||
        target.includes(c.name.toLowerCase())
    );
    if (matched) return matched.id;

    const alreadyCreated = createdCategoriesMap.get(target);
    if (alreadyCreated) return alreadyCreated.id;

    if (autoCreateCategories) {
      const slug = target.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const newCat: VocabCategory = {
        id: `mod-${slug || Date.now()}`,
        name: explicitCategory.trim(),
        description: `Auto-created module from bulk import (${explicitCategory.trim()}).`,
        iconName: 'BookOpen',
        color: 'purple',
        totalWords: 0,
        learnedWords: 0,
        subcategories: [],
      };
      createdCategoriesMap.set(target, newCat);
      return newCat.id;
    }
  }

  const lower = textSignal.toLowerCase();
  for (const rule of CATEGORY_KEYWORDS) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      if (existingCategories.some((c) => c.id === rule.categoryId)) {
        return rule.categoryId;
      }
    }
  }

  return fallbackCategoryId;
}

function parseCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

interface RawVocabRow {
  word?: unknown;
  hindiMeaning?: unknown;
  englishDefinition?: unknown;
  partOfSpeech?: unknown;
  cefrLevel?: unknown;
  category?: unknown;
  phoneticIpa?: unknown;
  hindiPronunciation?: unknown;
  usageNotes?: unknown;
  exampleEnglish?: unknown;
  exampleHindi?: unknown;
  examples?: unknown;
  synonyms?: unknown;
  antonyms?: unknown;
}

function isDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

function isIpaString(text: string): boolean {
  const t = text.trim();
  return /^\/.*\/$/.test(t) || /[əɪʊæɑɔɛɜʃʒθðŋˈˌː]/.test(t);
}

function mapObjectToRawVocab(obj: Record<string, unknown>): RawVocabRow {
  const get = (...keys: string[]): unknown => {
    for (const k of keys) {
      if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== '') {
        return obj[k];
      }
      const normKey = k.toLowerCase().replace(/[\s_-]+/g, '');
      const lowerMatch = Object.keys(obj).find(
        (ok) => ok.toLowerCase().replace(/[\s_-]+/g, '') === normKey
      );
      if (lowerMatch && obj[lowerMatch] !== undefined && String(obj[lowerMatch]).trim() !== '') {
        return obj[lowerMatch];
      }
    }
    return undefined;
  };

  const rawPron = get('pronunciation', 'pronounce');
  const rawPronStr = rawPron ? String(rawPron).trim() : '';

  let phoneticIpa = get('phoneticIpa', 'ipa', 'phonetic');
  let hindiPronunciation = get('hindiPronunciation', 'hindi_pronunciation', 'hindi pronunciation', 'uchcharan');

  if (rawPronStr) {
    if (isDevanagari(rawPronStr) && !hindiPronunciation) {
      hindiPronunciation = rawPronStr;
    } else if (!phoneticIpa && isIpaString(rawPronStr)) {
      phoneticIpa = rawPronStr;
    } else if (!hindiPronunciation) {
      hindiPronunciation = rawPronStr;
    }
  }

  return {
    word: get('word', 'term', 'english', 'vocab', 'title', 'english word'),
    hindiMeaning: get('hindiMeaning', 'hindi', 'hindi_meaning', 'hindi meaning', 'meaning_hi', 'hi', 'arth'),
    englishDefinition: get('englishDefinition', 'definition', 'meaning', 'english_meaning', 'english meaning', 'desc', 'description'),
    partOfSpeech: get('partOfSpeech', 'pos', 'part_of_speech', 'part of speech', 'type', 'grammar'),
    cefrLevel: get('cefrLevel', 'cefr', 'level', 'difficulty'),
    category: get('category', 'categoryId', 'module', 'topic', 'chapter'),
    phoneticIpa,
    hindiPronunciation,
    usageNotes: get('usageNotes', 'usage', 'note', 'notes', 'tip'),
    exampleEnglish: get('exampleEnglish', 'example', 'sentence', 'example_en', 'example english'),
    exampleHindi: get('exampleHindi', 'example_hi', 'sentence_hi', 'example hindi'),
    examples: get('examples'),
    synonyms: get('synonyms', 'synonym', 'similar'),
    antonyms: get('antonyms', 'antonym', 'opposite'),
  };
}

function mapPositionalColumns(cols: string[]): RawVocabRow {
  const word = cols[0];
  const col1 = cols[1]?.trim() ?? '';
  const col2 = cols[2]?.trim() ?? '';
  const col3 = cols[3]?.trim() ?? '';

  // Pattern: Word | Hindi Meaning | Hindi Pronunciation (like Excel tables!)
  if (col1 && isDevanagari(col1)) {
    const col2IsDevanagari = Boolean(col2 && isDevanagari(col2));
    const col2IsIpa = Boolean(col2 && isIpaString(col2));
    return {
      word,
      hindiMeaning: col1,
      hindiPronunciation: col2IsDevanagari ? col2 : undefined,
      phoneticIpa: col2IsIpa ? col2 : undefined,
      englishDefinition: !col2IsDevanagari && !col2IsIpa ? col2 : col3 || undefined,
      partOfSpeech: col2IsDevanagari || col2IsIpa ? (col3 || undefined) : cols[3],
      cefrLevel: cols[4],
      category: cols[5],
      exampleEnglish: cols[6],
      exampleHindi: cols[7],
      synonyms: cols[8],
    };
  }

  return {
    word,
    hindiMeaning: col1 || undefined,
    englishDefinition: col2 || undefined,
    partOfSpeech: col3 || undefined,
    cefrLevel: cols[4],
    category: cols[5],
    exampleEnglish: cols[6],
    exampleHindi: cols[7],
    synonyms: cols[8],
  };
}

export function parseBulkVocab(
  rawText: string,
  existingWords: WordItem[],
  existingCategories: VocabCategory[],
  options: { autoCreateCategories: boolean; fallbackCategoryId: string }
): BulkVocabResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      items: [],
      newCategories: [],
      duplicates: [],
      totalParsed: 0,
      detectedFormat: 'Smart Text',
    };
  }

  let rows: RawVocabRow[] = [];
  let detectedFormat: BulkVocabResult['detectedFormat'] = 'Smart Text';

  // 1. Try JSON
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.words)
          ? parsed.words
          : [parsed];
      rows = list
        .filter((x: unknown): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
        .map(mapObjectToRawVocab);
      detectedFormat = 'JSON';
    } catch {
      // Fall through to CSV/text parser
    }
  }

  // 2. CSV / TSV / Smart Text Lines
  if (rows.length === 0) {
    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('//') && !l.startsWith('#'));

    if (lines.length > 0) {
      const firstLine = lines[0];
      const hasTab = firstLine.includes('\t');
      const hasPipe = firstLine.includes('|');
      const hasComma = firstLine.includes(',');

      if (hasTab || hasComma) {
        detectedFormat = 'CSV / TSV';
        const delimiter = hasTab ? '\t' : ',';
        const firstCols = parseCsvLine(firstLine, delimiter).map((c) => c.toLowerCase());
        const isHeader =
          firstCols.some((c) => ['word', 'english', 'term'].includes(c)) &&
          firstCols.length >= 2;

        const dataLines = isHeader ? lines.slice(1) : lines;
        const headers = isHeader ? firstCols : [];

        for (const line of dataLines) {
          const cols = parseCsvLine(line, delimiter);
          if (!cols[0]) continue;

          if (isHeader) {
            const obj: Record<string, unknown> = {};
            headers.forEach((h, i) => {
              obj[h] = cols[i] ?? '';
            });
            rows.push(mapObjectToRawVocab(obj));
          } else {
            rows.push(mapPositionalColumns(cols));
          }
        }
      } else {
        detectedFormat = 'Smart Text';
        for (const line of lines) {
          if (hasPipe || line.includes('|')) {
            const parts = line.split('|').map((p) => p.trim());
            rows.push(mapPositionalColumns(parts));
          } else if (line.includes(' - ') || line.includes(' — ')) {
            const parts = line.split(/\s+[-—]\s+/).map((p) => p.trim());
            rows.push(mapPositionalColumns(parts));
          } else if (line.includes(':')) {
            const [w, ...rest] = line.split(':');
            const detail = rest.join(':').trim();
            const isHindi = /[\u0900-\u097F]/.test(detail);
            rows.push({
              word: w.trim(),
              hindiMeaning: isHindi ? detail : undefined,
              englishDefinition: isHindi ? undefined : detail,
            });
          } else if (/\s{2,}/.test(line)) {
            const parts = line.split(/\s{2,}/).map((p) => p.trim()).filter(Boolean);
            const isHeaderRow = parts[0]?.toLowerCase() === 'word' && parts.length >= 2;
            if (!isHeaderRow) {
              rows.push(mapPositionalColumns(parts));
            }
          } else if (/^([a-zA-Z-]+)\s+([^\u0900-\u097F]*[\u0900-\u097F].*)$/.test(line)) {
            // Single-space separated e.g. "Humble विनम्र / साधारण हम्बल" or "Wealthy अमीर वेल्दी"
            const m = line.match(/^([a-zA-Z-]+)\s+([\s\S]+)$/);
            if (m) {
              const wordToken = m[1].trim();
              const rest = m[2].trim();
              const parts = rest.split(/\t|\s{2,}/).map((p) => p.trim()).filter(Boolean);
              if (parts.length >= 2) {
                rows.push(mapPositionalColumns([wordToken, ...parts]));
              } else {
                // Split last Devanagari token if multiple space-separated Hindi tokens? Wait: Hindi meaning can have spaces like "पास में होना", so treat as hindiMeaning if 1 chunk!
                rows.push({ word: wordToken, hindiMeaning: rest });
              }
            }
          } else {
            rows.push({ word: line });
          }
        }
      }
    }
  }

  // Deduplicate & Auto-Adjust
  const existingKeys = new Set(existingWords.map((w) => w.word.trim().toLowerCase()));
  const batchSeen = new Set<string>();
  const createdCategoriesMap = new Map<string, VocabCategory>();
  const items: WordItem[] = [];
  const duplicates: DuplicateEntry[] = [];
  const timestamp = Date.now();

  rows.forEach((raw, idx) => {
    const rawWord = String(raw.word ?? '').trim();
    if (!rawWord) return;

    const cleanWord = rawWord.charAt(0).toUpperCase() + rawWord.slice(1);
    const key = cleanWord.toLowerCase();

    if (existingKeys.has(key)) {
      duplicates.push({ label: cleanWord, reason: 'Already exists in app' });
      return;
    }
    if (batchSeen.has(key)) {
      duplicates.push({ label: cleanWord, reason: 'Duplicate inside uploaded input' });
      return;
    }
    batchSeen.add(key);

    const englishDef = String(raw.englishDefinition ?? '').trim();
    const hindiMeaning = String(raw.hindiMeaning ?? '').trim() || cleanWord;
    const hindiPron = String(raw.hindiPronunciation ?? '').trim() || cleanWord;
    const cefr = normalizeCefr(raw.cefrLevel, cleanWord);
    const pos = normalizePos(raw.partOfSpeech, cleanWord, englishDef);

    const examples: BilingualExample[] = [];
    if (Array.isArray(raw.examples)) {
      for (const ex of raw.examples) {
        if (ex && typeof ex === 'object') {
          const exObj = ex as Record<string, unknown>;
          const en = String(exObj.english ?? exObj.en ?? '').trim();
          const hi = String(exObj.hindi ?? exObj.hi ?? '').trim();
          if (en) examples.push({ english: en, hindi: hi });
        }
      }
    }
    if (examples.length === 0 && raw.exampleEnglish) {
      examples.push({
        english: String(raw.exampleEnglish).trim(),
        hindi: String(raw.exampleHindi ?? '').trim(),
      });
    }

    const parseList = (val: unknown): string[] => {
      if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
      if (typeof val === 'string') return val.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
      return [];
    };

    const categoryId = inferVocabCategory(
      raw.category ? String(raw.category) : undefined,
      `${cleanWord} ${englishDef} ${examples.map((e) => e.english).join(' ')}`,
      existingCategories,
      createdCategoriesMap,
      options.autoCreateCategories,
      options.fallbackCategoryId
    );

    items.push({
      id: `bulk-w-${timestamp}-${idx}`,
      word: cleanWord,
      phoneticIpa: String(raw.phoneticIpa ?? '').trim() || `/${cleanWord.toLowerCase()}/`,
      partOfSpeech: pos,
      cefrLevel: cefr,
      categoryId,
      hindiMeaning,
      hindiPronunciation: hindiPron,
      englishDefinition: englishDef,
      usageNotes: raw.usageNotes ? String(raw.usageNotes).trim() : undefined,
      examples,
      synonyms: parseList(raw.synonyms),
      antonyms: parseList(raw.antonyms),
      tags: ['bulk-import', cefr],
      status: 'new',
      isSaved: false,
      isDifficult: false,
      isMastered: false,
    });
  });

  return {
    items,
    newCategories: Array.from(createdCategoriesMap.values()),
    duplicates,
    totalParsed: items.length + duplicates.length,
    detectedFormat,
  };
}

function inferStoryCategory(explicit: unknown, text: string, fallback: StoryCategory): StoryCategory {
  if (typeof explicit === 'string') {
    const val = explicit.trim().toLowerCase().replace(/\s+/g, '_');
    const valid: StoryCategory[] = [
      'daily_conversations',
      'short_stories',
      'inspirational',
      'professional_business',
      'news_articles',
    ];
    if (valid.includes(val as StoryCategory)) return val as StoryCategory;
    if (val.includes('business') || val.includes('office') || val.includes('work')) return 'professional_business';
    if (val.includes('news') || val.includes('article')) return 'news_articles';
    if (val.includes('inspir')) return 'inspirational';
    if (val.includes('conv') || val.includes('dialog') || val.includes('chat')) return 'daily_conversations';
    if (val.includes('story') || val.includes('stories')) return 'short_stories';
  }

  const lower = text.toLowerCase();
  if (/(meeting|client|office|boss|deadline|presentation|interview|teamwork)/.test(lower)) {
    return 'professional_business';
  }
  if (/(news|report|government|economy|announced|researchers)/.test(lower)) {
    return 'news_articles';
  }
  if (/(dream|courage|inspire|success|believe|never give up|journey)/.test(lower)) {
    return 'inspirational';
  }
  if ((text.match(/["“].+?["”]/g)?.length ?? 0) >= 2 || /\b(said|asked|replied)\b/i.test(lower)) {
    return 'daily_conversations';
  }
  return fallback;
}

function estimateStoryCefr(text: string, explicit?: unknown): CEFRLevel {
  if (typeof explicit === 'string') {
    const upper = explicit.trim().toUpperCase() as CEFRLevel;
    if (VALID_CEFR.includes(upper)) return upper;
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'B1';
  const avgLen = words.reduce((s, w) => s + w.length, 0) / words.length;
  if (avgLen < 4.1) return 'A2';
  if (avgLen < 4.9) return 'B1';
  if (avgLen < 5.7) return 'B2';
  return 'C1';
}

function buildParagraphsFromBlocks(blocks: string[], storyId: string): StoryParagraph[] {
  const paragraphs: StoryParagraph[] = [];
  let i = 0;

  while (i < blocks.length) {
    const block = blocks[i].trim();
    if (!block) {
      i++;
      continue;
    }

    // Support explicit EN: / HI: pairs
    if (/^en\s*:/i.test(block)) {
      const en = block.replace(/^en\s*:\s*/i, '').trim();
      const next = blocks[i + 1]?.trim() ?? '';
      let hi = 'हिंदी अनुवाद उपलब्ध नहीं है।';
      if (/^hi\s*:/i.test(next)) {
        hi = next.replace(/^hi\s*:\s*/i, '').trim();
        i += 2;
      } else {
        i++;
      }
      paragraphs.push({
        id: `${storyId}-p${paragraphs.length + 1}`,
        paragraphIndex: paragraphs.length + 1,
        englishText: en,
        hindiTranslation: hi,
      });
      continue;
    }

    // Pair English block with immediately following Devanagari block if present
    const next = blocks[i + 1]?.trim() ?? '';
    const isCurrentDevanagari = /[\u0900-\u097F]/.test(block) && !/[a-zA-Z]{4,}/.test(block);
    const isNextDevanagari = /[\u0900-\u097F]/.test(next) && !/[a-zA-Z]{4,}/.test(next);

    if (!isCurrentDevanagari && isNextDevanagari) {
      paragraphs.push({
        id: `${storyId}-p${paragraphs.length + 1}`,
        paragraphIndex: paragraphs.length + 1,
        englishText: block,
        hindiTranslation: next,
      });
      i += 2;
    } else if (!isCurrentDevanagari) {
      paragraphs.push({
        id: `${storyId}-p${paragraphs.length + 1}`,
        paragraphIndex: paragraphs.length + 1,
        englishText: block,
        hindiTranslation: 'हिंदी अनुवाद उपलब्ध नहीं है।',
      });
      i++;
    } else {
      i++;
    }
  }

  return paragraphs;
}

export function parseBulkStories(
  rawText: string,
  existingStories: StoryItem[],
  options: { fallbackCategory: StoryCategory }
): BulkStoryResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      items: [],
      duplicates: [],
      totalParsed: 0,
      detectedFormat: 'Structured Text / Markdown',
    };
  }

  const rawStories: Record<string, unknown>[] = [];
  let detectedFormat: BulkStoryResult['detectedFormat'] = 'Structured Text / Markdown';

  // 1. Try JSON
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.stories)
          ? parsed.stories
          : [parsed];
      for (const item of list) {
        if (item && typeof item === 'object') {
          rawStories.push(item as Record<string, unknown>);
        }
      }
      detectedFormat = 'JSON';
    } catch {
      // Fallback to text/markdown
    }
  }

  // 2. Structured Text / Markdown
  if (rawStories.length === 0) {
    let chunks = trimmed
      .split(/\r?\n\s*(?:---|===)\s*\r?\n/)
      .map((c) => c.trim())
      .filter(Boolean);

    // If single chunk has multiple "# Title" headings, split by heading
    if (chunks.length === 1 && (trimmed.match(/^#\s+.+/gm)?.length ?? 0) > 1) {
      chunks = trimmed
        .split(/(?=^#\s+.+)/gm)
        .map((c) => c.trim())
        .filter(Boolean);
    }

    for (const chunk of chunks) {
      const lines = chunk.split(/\r?\n/);
      let title = '';
      let hindiTitle = '';
      let summary = '';
      let category = '';
      let cefrLevel = '';
      let coverImageUrl = '';
      let coverImageCaption = '';
      const bodyLines: string[] = [];

      for (const line of lines) {
        const t = line.trim();
        if (!title && /^#\s+/.test(t)) {
          title = t.replace(/^#\s+/, '').trim();
        } else if (/^title\s*:/i.test(t)) {
          title = t.replace(/^title\s*:/i, '').trim();
        } else if (/^(hindi|hindi_title|hindititle)\s*:/i.test(t)) {
          hindiTitle = t.replace(/^(hindi|hindi_title|hindititle)\s*:/i, '').trim();
        } else if (/^summary\s*:/i.test(t)) {
          summary = t.replace(/^summary\s*:/i, '').trim();
        } else if (/^(category|topic)\s*:/i.test(t)) {
          category = t.replace(/^(category|topic)\s*:/i, '').trim();
        } else if (/^(level|cefr)\s*:/i.test(t)) {
          cefrLevel = t.replace(/^(level|cefr)\s*:/i, '').trim();
        } else if (/^(image|cover|cover_image)\s*:/i.test(t)) {
          coverImageUrl = t.replace(/^(image|cover|cover_image)\s*:/i, '').trim();
        } else if (/^(caption|cover_caption)\s*:/i.test(t)) {
          coverImageCaption = t.replace(/^(caption|cover_caption)\s*:/i, '').trim();
        } else {
          bodyLines.push(line);
        }
      }

      const bodyText = bodyLines.join('\n').trim();
      const blocks = bodyText
        .split(/\r?\n\s*\r?\n/)
        .map((b) => b.trim())
        .filter(Boolean);

      if (!title && blocks.length > 0) {
        const firstLine = blocks[0];
        if (blocks.length > 1 && firstLine.length <= 75 && !firstLine.endsWith('.')) {
          title = firstLine;
          blocks.shift();
        } else {
          title = firstLine.split(/\s+/).slice(0, 6).join(' ').replace(/[.,!?]+$/, '');
        }
      }

      rawStories.push({
        title,
        hindiTitle,
        summary,
        category,
        cefrLevel,
        coverImageUrl,
        coverImageCaption,
        blocks,
      });
    }
  }

  // Deduplicate & Auto-Adjust
  const existingTitles = new Set(existingStories.map((s) => normalizeKey(s.title)));
  const existingSnippets = new Set(
    existingStories
      .map((s) => normalizeKey(s.paragraphs[0]?.englishText ?? '').slice(0, 80))
      .filter(Boolean)
  );
  const batchTitles = new Set<string>();
  const batchSnippets = new Set<string>();

  const items: StoryItem[] = [];
  const duplicates: DuplicateEntry[] = [];
  const timestamp = Date.now();

  rawStories.forEach((raw, idx) => {
    const storyId = `bulk-st-${timestamp}-${idx}`;
    let paragraphs: StoryParagraph[] = [];

    if (Array.isArray(raw.paragraphs)) {
      paragraphs = raw.paragraphs
        .map((p, pIdx) => {
          if (typeof p === 'string') {
            return {
              id: `${storyId}-p${pIdx + 1}`,
              paragraphIndex: pIdx + 1,
              englishText: p.trim(),
              hindiTranslation: 'हिंदी अनुवाद उपलब्ध नहीं है।',
            };
          }
          if (p && typeof p === 'object') {
            const pObj = p as Record<string, unknown>;
            const en = String(pObj.englishText ?? pObj.english ?? pObj.text ?? '').trim();
            const hi = String(pObj.hindiTranslation ?? pObj.hindi ?? '').trim() || 'हिंदी अनुवाद उपलब्ध नहीं है।';
            const img = String(pObj.imageUrl ?? pObj.image ?? '').trim();
            const cap = String(pObj.imageCaption ?? pObj.caption ?? '').trim();
            const layoutRaw = String(pObj.imageLayout ?? '').trim().toLowerCase();
            const imageLayout =
              layoutRaw === 'left' || layoutRaw === 'right' || layoutRaw === 'full'
                ? layoutRaw
                : undefined;
            if (!en) return null;
            return {
              id: `${storyId}-p${pIdx + 1}`,
              paragraphIndex: pIdx + 1,
              englishText: en,
              hindiTranslation: hi,
              imageUrl: img || undefined,
              imageCaption: cap || undefined,
              imageLayout,
            };
          }
          return null;
        })
        .filter((p): p is StoryParagraph => Boolean(p));
    } else if (Array.isArray(raw.blocks)) {
      paragraphs = buildParagraphsFromBlocks(raw.blocks as string[], storyId);
    } else if (typeof raw.content === 'string' || typeof raw.text === 'string' || typeof raw.story === 'string') {
      const fullText = String(raw.content ?? raw.text ?? raw.story ?? '').trim();
      const blocks = fullText.split(/\r?\n\s*\r?\n/).map((b) => b.trim()).filter(Boolean);
      paragraphs = buildParagraphsFromBlocks(blocks, storyId);
    }

    if (paragraphs.length === 0) return;

    const rawTitle = String(raw.title ?? '').trim() ||
      paragraphs[0].englishText.split(/\s+/).slice(0, 6).join(' ').replace(/[.,!?]+$/, '');
    const titleKey = normalizeKey(rawTitle);
    const snippetKey = normalizeKey(paragraphs[0].englishText).slice(0, 80);

    if (existingTitles.has(titleKey) || (snippetKey && existingSnippets.has(snippetKey))) {
      duplicates.push({ label: rawTitle, reason: 'Already exists in app' });
      return;
    }
    if (batchTitles.has(titleKey) || (snippetKey && batchSnippets.has(snippetKey))) {
      duplicates.push({ label: rawTitle, reason: 'Duplicate inside uploaded input' });
      return;
    }

    batchTitles.add(titleKey);
    if (snippetKey) batchSnippets.add(snippetKey);

    const combinedText = paragraphs.map((p) => p.englishText).join(' ');
    const wordCount = combinedText.split(/\s+/).filter(Boolean).length;
    const category = inferStoryCategory(raw.category, `${rawTitle} ${combinedText}`, options.fallbackCategory);
    const cefrLevel = estimateStoryCefr(combinedText, raw.cefrLevel);

    const questions: ComprehensionQuestion[] = Array.isArray(raw.comprehensionQuestions)
      ? (raw.comprehensionQuestions as Record<string, unknown>[])
          .filter((q) => q && typeof q === 'object' && q.question)
          .map((q, qIdx) => ({
            id: `${storyId}-q${qIdx + 1}`,
            question: String(q.question).trim(),
            options: Array.isArray(q.options) ? q.options.map((o) => String(o)) : ['Option A', 'Option B'],
            correctOptionIndex: typeof q.correctOptionIndex === 'number' ? q.correctOptionIndex : 0,
            explanation: String(q.explanation ?? 'Review the story paragraph for details.').trim(),
          }))
      : [];

    const coverImageUrl = String(raw.coverImageUrl ?? raw.coverImage ?? raw.imageUrl ?? '').trim();
    const coverImageCaption = String(raw.coverImageCaption ?? raw.imageCaption ?? '').trim();

    items.push({
      id: storyId,
      title: rawTitle,
      hindiTitle: String(raw.hindiTitle ?? '').trim() || rawTitle,
      summary: String(raw.summary ?? '').trim() || paragraphs[0].englishText.slice(0, 120),
      coverImageUrl: coverImageUrl || undefined,
      coverImageCaption: coverImageCaption || undefined,
      category,
      cefrLevel,
      estimatedReadTimeMinutes: Math.max(1, Math.ceil(wordCount / 110)),
      wordCount,
      paragraphs,
      comprehensionQuestions: questions,
    });
  });

  return {
    items,
    duplicates,
    totalParsed: items.length + duplicates.length,
    detectedFormat,
  };
}

import { WordItem, PartOfSpeech, BilingualExample } from '../types/vocabulary.types';
import { CEFRLevel } from '../types/user.types';

const DEVANAGARI_RE = /[\u0900-\u097F]/;

async function fetchWithTimeout(url: string, timeoutMs = 4500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function getWordCandidates(word: string): string[] {
  const w = word.toLowerCase().trim();
  const list = [w];

  if (w.endsWith('ies') && w.length > 4) list.push(w.slice(0, -3) + 'y');
  if (w.endsWith('ied') && w.length > 4) list.push(w.slice(0, -3) + 'y');
  if (w.endsWith('es') && w.length > 3) list.push(w.slice(0, -2));
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) list.push(w.slice(0, -1));
  if (w.endsWith('ed') && w.length > 4) {
    list.push(w.slice(0, -2));
    list.push(w.slice(0, -1)); // collapsed -> collapse, encouraged -> encourage, pursued -> pursue
  }
  if (w.endsWith('ing') && w.length > 5) {
    list.push(w.slice(0, -3));
    list.push(w.slice(0, -3) + 'e'); // inspiring -> inspire
  }
  if (w.endsWith('ly') && w.length > 4) {
    list.push(w.slice(0, -2)); // effortlessly -> effortless
  }

  return Array.from(new Set(list));
}

interface DictionaryLookupResult {
  phoneticIpa?: string;
  partOfSpeech?: PartOfSpeech;
  englishDefinition?: string;
  exampleEnglish?: string;
  synonyms: string[];
  antonyms: string[];
}

const VALID_POS = new Set<PartOfSpeech>([
  'noun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'conjunction',
  'pronoun',
  'idiom',
  'phrasal_verb',
]);

async function fetchDictionaryEntry(word: string): Promise<DictionaryLookupResult | null> {
  const candidates = getWordCandidates(word);

  for (const candidate of candidates) {
    try {
      const res = await fetchWithTimeout(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(candidate)}`
      );
      if (!res.ok) continue;
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) continue;

      const entry = data[0];
      let phoneticIpa: string | undefined = entry.phonetic;
      if (!phoneticIpa && Array.isArray(entry.phonetics)) {
        const withText = entry.phonetics.find(
          (p: { text?: string }) => typeof p?.text === 'string' && p.text.trim()
        );
        phoneticIpa = withText?.text?.trim();
      }

      const meanings = Array.isArray(entry.meanings) ? entry.meanings : [];
      let partOfSpeech: PartOfSpeech | undefined;
      let englishDefinition: string | undefined;
      let exampleEnglish: string | undefined;
      const synSet = new Set<string>();
      const antSet = new Set<string>();

      for (const m of meanings) {
        const rawPos = String(m?.partOfSpeech ?? '').toLowerCase();
        if (!partOfSpeech && VALID_POS.has(rawPos as PartOfSpeech)) {
          partOfSpeech = rawPos as PartOfSpeech;
        }
        if (Array.isArray(m?.synonyms)) {
          m.synonyms.slice(0, 4).forEach((s: string) => synSet.add(String(s).trim()));
        }
        if (Array.isArray(m?.antonyms)) {
          m.antonyms.slice(0, 3).forEach((a: string) => antSet.add(String(a).trim()));
        }
        if (Array.isArray(m?.definitions)) {
          for (const d of m.definitions) {
            if (!englishDefinition && typeof d?.definition === 'string' && d.definition.trim()) {
              englishDefinition = d.definition.trim();
            }
            if (!exampleEnglish && typeof d?.example === 'string' && d.example.trim()) {
              exampleEnglish = d.example.trim();
            }
            if (Array.isArray(d?.synonyms)) {
              d.synonyms.slice(0, 3).forEach((s: string) => synSet.add(String(s).trim()));
            }
            if (Array.isArray(d?.antonyms)) {
              d.antonyms.slice(0, 2).forEach((a: string) => antSet.add(String(a).trim()));
            }
          }
        }
      }

      if (englishDefinition || phoneticIpa || partOfSpeech) {
        return {
          phoneticIpa,
          partOfSpeech,
          englishDefinition,
          exampleEnglish,
          synonyms: Array.from(synSet).filter(Boolean).slice(0, 5),
          antonyms: Array.from(antSet).filter(Boolean).slice(0, 4),
        };
      }
    } catch {
      // Try next candidate or continue gracefully
    }
  }

  return null;
}

async function translateEnToHi(text: string): Promise<string | null> {
  if (!text.trim()) return null;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(
      text
    )}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = data[0]
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((seg: any) => seg?.[0] || '')
        .join('')
        .trim();
      return translated || null;
    }
    return null;
  } catch {
    return null;
  }
}

async function transliterateEnglishWordToHindiScript(word: string): Promise<string | null> {
  if (!word.trim()) return null;
  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
      word.toLowerCase()
    )}&itc=hi-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data[0] === 'SUCCESS' && Array.isArray(data[1])) {
      const rebuilt = data[1]
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((chunk: any) => chunk?.[1]?.[0] || chunk?.[0] || '')
        .join(' ')
        .trim();
      if (rebuilt && DEVANAGARI_RE.test(rebuilt)) return rebuilt;
    }
    return null;
  } catch {
    return null;
  }
}

export function isPlaceholderDefinition(def?: string): boolean {
  if (!def || !def.trim()) return true;
  const lower = def.toLowerCase();
  return (
    lower.includes('added via smart bulk import') ||
    lower.includes('observed in texts and spoken conversations')
  );
}

export function isPlaceholderExample(ex?: string): boolean {
  if (!ex || !ex.trim()) return true;
  const lower = ex.toLowerCase();
  return (
    lower.includes('naturally in your next conversation') ||
    lower.includes('naturally in everyday dialogue')
  );
}

export function needsWordEnrichment(w: WordItem): boolean {
  const missingHindi =
    !w.hindiMeaning || w.hindiMeaning.trim().toLowerCase() === w.word.trim().toLowerCase();
  const missingPron =
    !w.hindiPronunciation ||
    w.hindiPronunciation.trim().toLowerCase() === w.word.trim().toLowerCase();
  const missingDef = isPlaceholderDefinition(w.englishDefinition);
  const missingExample =
    w.examples.length === 0 || isPlaceholderExample(w.examples[0]?.english);
  return missingHindi || missingPron || missingDef || missingExample;
}

function estimateCefrFromDef(word: string, current: CEFRLevel): CEFRLevel {
  if (current) return current;
  const len = word.length;
  if (len <= 4) return 'A2';
  if (len <= 7) return 'B1';
  if (len <= 10) return 'B2';
  return 'C1';
}

export async function enrichWordItem(item: WordItem): Promise<WordItem> {
  const cleanWord = item.word.trim();
  const missingDef = isPlaceholderDefinition(item.englishDefinition);
  const missingHindi =
    !item.hindiMeaning || item.hindiMeaning.trim().toLowerCase() === cleanWord.toLowerCase();
  const missingPron =
    !item.hindiPronunciation ||
    item.hindiPronunciation.trim().toLowerCase() === cleanWord.toLowerCase();
  const missingExample =
    item.examples.length === 0 || isPlaceholderExample(item.examples[0]?.english);
  const missingIpa =
    !item.phoneticIpa || item.phoneticIpa === `/${cleanWord.toLowerCase()}/`;

  const [dict, hiMeaningFetched, hiPronFetched] = await Promise.all([
    missingDef || missingExample || missingIpa ? fetchDictionaryEntry(cleanWord) : Promise.resolve(null),
    missingHindi ? translateEnToHi(cleanWord) : Promise.resolve(null),
    missingPron ? transliterateEnglishWordToHindiScript(cleanWord) : Promise.resolve(null),
  ]);

  let englishDefinition = item.englishDefinition;
  if (missingDef) {
    if (dict?.englishDefinition) {
      englishDefinition = dict.englishDefinition;
    } else if (hiMeaningFetched && DEVANAGARI_RE.test(hiMeaningFetched)) {
      englishDefinition = `English word meaning "${hiMeaningFetched}".`;
    } else if (!missingHindi && item.hindiMeaning) {
      englishDefinition = `English term meaning "${item.hindiMeaning}".`;
    }
  }

  const hindiMeaning =
    !missingHindi
      ? item.hindiMeaning
      : hiMeaningFetched || item.hindiMeaning || cleanWord;

  const hindiPronunciation =
    !missingPron
      ? item.hindiPronunciation
      : hiPronFetched || item.hindiPronunciation || cleanWord;

  const phoneticIpa =
    !missingIpa
      ? item.phoneticIpa
      : dict?.phoneticIpa || item.phoneticIpa || `/${cleanWord.toLowerCase()}/`;

  const partOfSpeech = dict?.partOfSpeech || item.partOfSpeech;

  let examples: BilingualExample[] = item.examples;
  if (missingExample) {
    const chosenExample = dict?.exampleEnglish;
    if (chosenExample) {
      const exampleHindi = await translateEnToHi(chosenExample);
      examples = [
        {
          english: chosenExample,
          hindi: exampleHindi || `${cleanWord} (${hindiMeaning})`,
        },
      ];
    } else if (DEVANAGARI_RE.test(hindiMeaning)) {
      examples = [
        {
          english: `The word "${cleanWord.toLowerCase()}" means ${englishDefinition.charAt(0).toLowerCase() + englishDefinition.slice(1).replace(/\.$/, '')}.`,
          hindi: `"${cleanWord}" का अर्थ "${hindiMeaning}" होता है।`,
        },
      ];
    }
  }

  return {
    ...item,
    phoneticIpa,
    partOfSpeech,
    cefrLevel: estimateCefrFromDef(cleanWord, item.cefrLevel),
    hindiMeaning,
    hindiPronunciation,
    englishDefinition,
    examples,
    synonyms: item.synonyms.length > 0 ? item.synonyms : dict?.synonyms ?? [],
    antonyms: item.antonyms.length > 0 ? item.antonyms : dict?.antonyms ?? [],
  };
}

export async function enrichWordItemsBatch(
  items: WordItem[],
  onProgress?: (completed: number, total: number) => void
): Promise<WordItem[]> {
  if (items.length === 0) return [];
  const results: WordItem[] = new Array(items.length);
  const CONCURRENCY = 4;
  let nextIdx = 0;
  let completed = 0;

  async function worker() {
    while (nextIdx < items.length) {
      const current = nextIdx++;
      results[current] = await enrichWordItem(items[current]);
      completed++;
      onProgress?.(completed, items.length);
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

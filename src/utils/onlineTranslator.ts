import { GrammarIssue } from '../types/translator.types';

const DEVANAGARI_VOWELS: Record<string, string> = {
  अ: 'a',
  आ: 'aa',
  इ: 'i',
  ई: 'ee',
  उ: 'u',
  ऊ: 'oo',
  ऋ: 'ri',
  ए: 'e',
  ऐ: 'ai',
  ओ: 'o',
  औ: 'au',
  अं: 'an',
  अः: 'ah',
};

const DEVANAGARI_MATRAS: Record<string, string> = {
  'ा': 'a',
  'ि': 'i',
  'ी': 'ee',
  'ु': 'u',
  'ू': 'oo',
  'ृ': 'ri',
  'े': 'e',
  'ै': 'ai',
  'ो': 'o',
  'ौ': 'au',
  'ं': 'n',
  'ँ': 'n',
  'ः': 'h',
  '्': '', // halant suppresses inherent 'a'
  '़': '',
};

const DEVANAGARI_CONSONANTS: Record<string, string> = {
  क: 'k',
  ख: 'kh',
  ग: 'g',
  घ: 'gh',
  ङ: 'ng',
  च: 'ch',
  छ: 'chh',
  ज: 'j',
  झ: 'jh',
  ञ: 'ny',
  ट: 't',
  ठ: 'th',
  ड: 'd',
  ढ: 'dh',
  ण: 'n',
  त: 't',
  थ: 'th',
  द: 'd',
  ध: 'dh',
  न: 'n',
  प: 'p',
  फ: 'ph',
  ब: 'b',
  भ: 'bh',
  म: 'm',
  य: 'y',
  र: 'r',
  ल: 'l',
  व: 'v',
  श: 'sh',
  ष: 'sh',
  स: 's',
  ह: 'h',
  क़: 'q',
  ख़: 'kh',
  ग़: 'gh',
  ज़: 'z',
  ड़: 'd',
  ढ़: 'dh',
  फ़: 'f',
  य़: 'y',
};

const HINDI_COMMON_WORD_OVERRIDES: Record<string, string> = {
  'मैं': 'main',
  'मेरा': 'mera',
  'मेरी': 'meri',
  'मेरे': 'mere',
  'मुझे': 'mujhe',
  'हम': 'hum',
  'तुम': 'tum',
  'आप': 'aap',
  'वह': 'woh',
  'यह': 'yeh',
  'ये': 'ye',
  'वो': 'wo',
  'हूँ': 'hoon',
  'हूं': 'hoon',
  'है': 'hai',
  'हैं': 'hain',
  'हो': 'ho',
  'था': 'tha',
  'थी': 'thi',
  'थे': 'the',
  'नहीं': 'nahi',
  'नही': 'nahi',
  'हाँ': 'haan',
  'क्या': 'kya',
  'क्यों': 'kyun',
  'कैसे': 'kaise',
  'कहाँ': 'kahan',
  'कब': 'kab',
  'कौन': 'kaun',
  'और': 'aur',
  'लेकिन': 'lekin',
  'क्योंकि': 'kyunki',
  'आज': 'aaj',
  'कल': 'kal',
  'अभी': 'abhi',
  'में': 'mein',
  'पर': 'par',
  'से': 'se',
  'को': 'ko',
  'का': 'ka',
  'की': 'ki',
  'के': 'ke',
  'कर': 'kar',
  'करना': 'karna',
  'जा': 'ja',
  'जाना': 'jaana',
  'आ': 'aa',
  'आना': 'aana',
  'रहा': 'raha',
  'रही': 'rahi',
  'रहे': 'rahe',
  'गया': 'gaya',
  'गई': 'gayi',
  'गए': 'gaye',
  'सकता': 'sakta',
  'सकती': 'sakti',
  'सकते': 'sakte',
  'चाहिए': 'chahiye',
  'बहुत': 'bahut',
  'अच्छा': 'achha',
  'ठीक': 'theek',
  'घर': 'ghar',
  'ऑफिस': 'office',
  'कार्यालय': 'office',
  'बाज़ार': 'market',
  'बाजार': 'market',
  'स्कूल': 'school',
  'कॉलेज': 'college',
  'पानी': 'paani',
  'खाना': 'khana',
  'चाय': 'chai',
  'काम': 'kaam',
  'दोस्त': 'dost',
  'किताब': 'kitaab',
  'समय': 'samay',
  'पता': 'pata',
  'मदद': 'madad',
  'सवाल': 'sawaal',
  'जवाब': 'jawaab',
  '।': '.',
};

function romanizeDevanagariWord(word: string): string {
  if (HINDI_COMMON_WORD_OVERRIDES[word]) return HINDI_COMMON_WORD_OVERRIDES[word];
  if (!/[\u0900-\u097F]/.test(word)) return word;

  const chars = Array.from(word);
  let out = '';

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];

    if (ch === '।') {
      out += '.';
      continue;
    }

    if (DEVANAGARI_VOWELS[ch]) {
      out += DEVANAGARI_VOWELS[ch];
      continue;
    }

    if (DEVANAGARI_CONSONANTS[ch]) {
      // Handle nukta
      let base = DEVANAGARI_CONSONANTS[ch];
      let cursor = i;
      if (next === '़') {
        if (ch === 'ज') base = 'z';
        else if (ch === 'फ') base = 'f';
        else if (ch === 'क') base = 'q';
        cursor++;
      }
      const after = chars[cursor + 1];
      out += base;
      if (after && DEVANAGARI_MATRAS[after] !== undefined) {
        out += DEVANAGARI_MATRAS[after];
        i = cursor + 1;
      } else if (after && /[\u0900-\u097F]/.test(after) && after !== '।') {
        // Inherent schwa 'a' between consonants inside word
        out += 'a';
        i = cursor;
      } else {
        i = cursor;
      }
      continue;
    }

    if (DEVANAGARI_MATRAS[ch] !== undefined) {
      out += DEVANAGARI_MATRAS[ch];
      continue;
    }

    out += ch;
  }

  return out;
}

/**
 * Convert Devanagari Hindi text into readable Romanized Hinglish.
 */
export function devanagariToHinglish(hindiText: string): string {
  const tokens = hindiText
    .replace(/।/g, '.')
    .split(/(\s+|[,.?!]+)/)
    .filter(Boolean);

  const mapped = tokens
    .map((tok) => {
      if (/^\s+$/.test(tok) || /^[,.?!]+$/.test(tok)) return tok;
      return romanizeDevanagariWord(tok);
    })
    .join('');

  const trimmed = mapped.replace(/\s+/g, ' ').trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 3500,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Transliterates Romanized Hinglish -> Devanagari Hindi using Google Input Tools.
 */
async function transliterateHinglishToHindi(text: string): Promise<string | null> {
  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
      text,
    )}&itc=hi-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data[0] === 'SUCCESS' && Array.isArray(data[1])) {
      // Response format: ["SUCCESS", [[inputToken, [candidates...], ...], ...]]
      const rebuilt = data[1]
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((chunk: any) => {
          const orig = chunk?.[0] || '';
          const candidate = chunk?.[1]?.[0];
          return candidate || orig;
        })
        .join(' ')
        .trim();
      return rebuilt || null;
    }
    return null;
  } catch {
    return null;
  }
}

async function googleTranslateText(
  text: string,
  sl: string,
  tl: string,
): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(
      text,
    )}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const translated = data[0].map((seg: any) => seg?.[0] || '').join('').trim();
      return translated || null;
    }
    return null;
  } catch {
    return null;
  }
}

export async function enhanceHinglishToEnglishOnline(
  hinglishText: string,
): Promise<{ english: string; hindiForm?: string } | null> {
  if (!hinglishText.trim()) return null;

  // Step 1: Transliterate Roman Hinglish -> Hindi Devanagari
  const hindiForm = await transliterateHinglishToHindi(hinglishText);
  if (hindiForm && /[\u0900-\u097F]/.test(hindiForm)) {
    const english = await googleTranslateText(hindiForm, 'hi', 'en');
    if (english) {
      return { english, hindiForm };
    }
  }

  // Fallback: direct auto-detect translate
  const direct = await googleTranslateText(hinglishText, 'auto', 'en');
  if (direct && direct.toLowerCase() !== hinglishText.toLowerCase()) {
    return { english: direct };
  }
  return null;
}

export async function enhanceEnglishToHinglishOnline(
  englishText: string,
): Promise<{ hinglish: string; hindi: string } | null> {
  if (!englishText.trim()) return null;
  const hindi = await googleTranslateText(englishText, 'en', 'hi');
  if (!hindi) return null;
  return {
    hindi,
    hinglish: devanagariToHinglish(hindi),
  };
}

export async function checkEnglishWithLanguageTool(
  englishText: string,
): Promise<{ issues: GrammarIssue[]; corrected: string } | null> {
  if (!englishText.trim()) return null;
  try {
    const body = new URLSearchParams({
      text: englishText,
      language: 'en-US',
    });
    const res = await fetchWithTimeout(
      'https://api.languagetool.org/v2/check',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      },
      4000,
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data?.matches)) return null;

    let corrected = englishText;
    // Apply replacements from right to left so offsets stay valid
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sorted = [...data.matches].sort((a: any, b: any) => b.offset - a.offset);
    const issues: GrammarIssue[] = [];

    for (const m of sorted) {
      const topReplacement = m?.replacements?.[0]?.value;
      const wrongSegment = englishText.slice(m.offset, m.offset + m.length);
      if (topReplacement) {
        corrected =
          corrected.slice(0, m.offset) +
          topReplacement +
          corrected.slice(m.offset + m.length);
      }
      issues.push({
        id: `lt-${m.rule?.id || m.offset}`,
        rule: m.shortMessage || m.rule?.description || 'Grammar / Spelling suggestion',
        severity: m.rule?.issueType === 'misspelling' || m.rule?.category?.id === 'GRAMMAR' ? 'error' : 'warning',
        wrongSegment: wrongSegment || englishText,
        suggestion: topReplacement || '',
        hinglishExplanation: topReplacement
          ? `"${wrongSegment}" ki jagah "${topReplacement}" use karein. (${m.message})`
          : m.message,
        englishExplanation: m.message || '',
      });
    }

    return { issues: issues.reverse(), corrected };
  } catch {
    return null;
  }
}

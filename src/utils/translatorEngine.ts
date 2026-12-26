import {
  BILINGUAL_PHRASE_CORPUS,
  BilingualPhraseEntry,
  ENGLISH_TO_HINGLISH_WORDS,
  HINGLISH_NOUNS_AND_WORDS,
  VERB_LEXICON,
  VerbLexiconEntry,
} from '../data/translatorData';
import {
  CompareCheckResult,
  EnglishCheckResult,
  GrammarIssue,
  ToneVariants,
  TranslationResult,
  WordGlossaryItem,
} from '../types/translator.types';

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function capitalizeSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function ensureEndPunctuation(text: string, isQuestionHint = false): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (/[.?!]$/.test(trimmed)) return trimmed;
  if (
    isQuestionHint ||
    /^(what|where|when|why|who|whom|whose|which|how|do|does|did|is|am|are|was|were|will|would|can|could|should|may|might|have|has|had)\b/i.test(
      trimmed,
    )
  ) {
    return `${trimmed}?`;
  }
  return `${trimmed}.`;
}

function findPhraseMatch(
  input: string,
  direction: 'hinglish-to-en' | 'en-to-hinglish',
): BilingualPhraseEntry | null {
  const norm = normalizeForMatch(input);
  if (!norm) return null;

  for (const entry of BILINGUAL_PHRASE_CORPUS) {
    const candidates =
      direction === 'hinglish-to-en' ? entry.hinglishVariants : entry.englishVariants;
    for (const variant of candidates) {
      const normVar = normalizeForMatch(variant);
      if (norm === normVar) {
        return entry;
      }
    }
  }
  return null;
}

function detectEnglishTense(text: string): string {
  const lower = text.toLowerCase();
  if (/\b(will|shall)\s+have\b/.test(lower)) return 'Future Perfect';
  if (/\b(will|shall)\s+be\s+\w+ing\b/.test(lower)) return 'Future Continuous';
  if (/\b(will|shall|'ll)\b/.test(lower) || /\bgoing to\b/.test(lower)) return 'Future Simple';
  if (/\b(has|have)\s+(not\s+|n't\s+)?been\s+\w+ing\b/.test(lower))
    return 'Present Perfect Continuous';
  if (/\b(had)\s+(not\s+|n't\s+)?been\s+\w+ing\b/.test(lower)) return 'Past Perfect Continuous';
  if (/\b(has|have)\s+/.test(lower) && !/\bhave to\b/.test(lower)) return 'Present Perfect';
  if (/\b(had)\s+/.test(lower) && !/\bhad to\b/.test(lower)) return 'Past Perfect';
  if (/\b(was|were)\s+(?:not\s+|n't\s+)?(?:[a-z]+\s+)?\w+ing\b/.test(lower)) return 'Past Continuous';
  if (/\b(is|am|are|'m|'re|'s)\s+(?:not\s+)?(?:[a-z]+\s+)?\w+ing\b/.test(lower)) return 'Present Continuous';
  if (/\b(did|didn't)\b/.test(lower) || /\b(was|were)\b/.test(lower)) return 'Past Simple';
  if (/\b(can|could|should|must|might|may|would)\b/.test(lower)) return 'Modal Sentence';
  if (/\b(have to|has to|had to|need to)\b/.test(lower)) return 'Obligation (Have to)';
  return 'Present Simple';
}

interface GrammarRule {
  id: string;
  rule: string;
  severity: 'error' | 'warning' | 'style';
  pattern: RegExp;
  replace: string | ((...args: string[]) => string);
  hinglishExplanation: string;
  englishExplanation: string;
}

const V2_TO_V1: Record<string, string> = {
  went: 'go',
  came: 'come',
  ate: 'eat',
  drank: 'drink',
  saw: 'see',
  did: 'do',
  made: 'make',
  took: 'take',
  gave: 'give',
  spoke: 'speak',
  wrote: 'write',
  slept: 'sleep',
  bought: 'buy',
  met: 'meet',
  told: 'tell',
  knew: 'know',
  thought: 'think',
  ran: 'run',
  brought: 'bring',
  forgot: 'forget',
  left: 'leave',
  got: 'get',
  had: 'have',
  was: 'be',
  were: 'be',
};

const GRAMMAR_RULES: GrammarRule[] = [
  // Contractions & spelling basics
  {
    id: 'standalone-i',
    rule: 'Capitalize pronoun "I"',
    severity: 'warning',
    pattern: /\bi\b/g,
    replace: 'I',
    hinglishExplanation: 'English mein "I" (main) hamesha capital letter mein likha jaata hai.',
    englishExplanation: 'The pronoun "I" is always capitalized in English.',
  },
  {
    id: 'missing-apostrophe-neg',
    rule: 'Contraction apostrophe',
    severity: 'warning',
    pattern: /\b(dont|doesnt|didnt|cant|wont|isnt|arent|wasnt|werent|havent|hasnt|im)\b/gi,
    replace: (match: string) => {
      const map: Record<string, string> = {
        dont: "don't",
        doesnt: "doesn't",
        didnt: "didn't",
        cant: "can't",
        wont: "won't",
        isnt: "isn't",
        arent: "aren't",
        wasnt: "wasn't",
        werent: "weren't",
        havent: "haven't",
        hasnt: "hasn't",
        im: "I'm",
      };
      return map[match.toLowerCase()] || match;
    },
    hinglishExplanation: 'Short forms mein apostrophe (\') zaroori hota hai, jaise don\'t, didn\'t, I\'m.',
    englishExplanation: 'Use an apostrophe in contractions like "don\'t" or "I\'m".',
  },
  // Desi / Hinglish-to-English classic mistakes
  {
    id: 'myself-intro',
    rule: 'Self-introduction ("Myself" error)',
    severity: 'error',
    pattern: /^myself\s+([A-Z]?[a-z]+)/i,
    replace: (_m: string, name: string) => `I am ${name.charAt(0).toUpperCase() + name.slice(1)}`,
    hinglishExplanation: 'Apna naam batane ke liye "Myself ..." galat hai; "I am ..." ya "My name is ..." bolein.',
    englishExplanation: 'Avoid starting an introduction with "Myself"; use "I am" or "My name is".',
  },
  {
    id: 'having-a-doubt',
    rule: '"Having a doubt" → "Have a question"',
    severity: 'style',
    pattern: /\b(am|is|are)\s+having\s+a\s+doubt\b/gi,
    replace: (_m: string, aux: string) => (aux.toLowerCase() === 'is' ? 'has a question' : 'have a question'),
    hinglishExplanation: 'Sawaal poochhne ke liye "I am having a doubt" ki jagah "I have a question" zyada natural hai.',
    englishExplanation: 'Use "have a question" instead of "having a doubt" when asking for clarification.',
  },
  {
    id: 'revert-back',
    rule: 'Redundant "revert back" / "return back"',
    severity: 'warning',
    pattern: /\b(revert|return|reply|repeat)\s+(back|again)\b/gi,
    replace: (_m: string, verb: string) => (verb.toLowerCase() === 'revert' ? 'reply' : verb),
    hinglishExplanation: '"Revert / return / repeat" ke saath "back" ya "again" lagana galat hai kyunki uska matlab pehle se wapas/dobara hota hai.',
    englishExplanation: 'Words like "return", "revert", and "repeat" should not be followed by "back" or "again".',
  },
  {
    id: 'discuss-about',
    rule: 'Extra preposition after discuss/enter/order',
    severity: 'error',
    pattern: /\b(discuss|discussed|discussing)\s+about\b/gi,
    replace: (_m: string, verb: string) => verb,
    hinglishExplanation: '"Discuss" ke baad "about" nahi lagta — seedha "discussed the plan" bolein.',
    englishExplanation: 'Do not use "about" directly after "discuss".',
  },
  {
    id: 'enter-into',
    rule: 'Extra "into" after enter',
    severity: 'warning',
    pattern: /\b(enter|entered|entering)\s+into\s+(the\s+)?(room|class|office|house|building|hall)\b/gi,
    replace: (_m: string, verb: string, det = '', place: string) => `${verb} ${det}${place}`,
    hinglishExplanation: 'Kamre ya jagah mein jaane ke liye "enter into" nahi, sirf "enter" use karein.',
    englishExplanation: 'Use "enter" without "into" when referring to entering a physical place.',
  },
  {
    id: 'cousin-brother',
    rule: '"Cousin brother/sister" → "Cousin"',
    severity: 'style',
    pattern: /\bcousin\s+(brother|sister)\b/gi,
    replace: 'cousin',
    hinglishExplanation: '"Cousin" ke saath "brother" ya "sister" nahi lagate, sirf "cousin" kaafi hai.',
    englishExplanation: 'Simply use "cousin" without adding "brother" or "sister".',
  },
  {
    id: 'cope-up',
    rule: '"Cope up with" → "Cope with"',
    severity: 'warning',
    pattern: /\bcope\s+up\s+with\b/gi,
    replace: 'cope with',
    hinglishExplanation: 'Sahi phrase "cope with" hota hai, "cope up with" nahi.',
    englishExplanation: 'The correct idiom is "cope with", not "cope up with".',
  },
  {
    id: 'yesterday-night',
    rule: '"Yesterday night" → "Last night"',
    severity: 'style',
    pattern: /\byesterday\s+night\b/gi,
    replace: 'last night',
    hinglishExplanation: '"Kal raat" ke liye "yesterday night" ki jagah "last night" bola jaata hai.',
    englishExplanation: 'Use "last night" instead of "yesterday night".',
  },
  {
    id: 'today-morning',
    rule: '"Today morning" → "This morning"',
    severity: 'style',
    pattern: /\btoday\s+(morning|afternoon|evening)\b/gi,
    replace: (_m: string, part: string) => `this ${part.toLowerCase()}`,
    hinglishExplanation: '"Aaj subah/shaam" ke liye "today morning" ki jagah "this morning" bolein.',
    englishExplanation: 'Use "this morning/afternoon/evening" instead of "today morning".',
  },
  {
    id: 'going-to-home',
    rule: 'No "to" before "home"',
    severity: 'error',
    pattern: /\b(go|goes|going|went|gone|come|came|coming|reach|reached|arrive|arrived)\s+to\s+home\b/gi,
    replace: (_m: string, verb: string) => `${verb} home`,
    hinglishExplanation: '"Home" se pehle "to" nahi lagta — "going to home" galat hai, "going home" sahi hai.',
    englishExplanation: 'Do not use "to" before "home" with verbs of motion like go or come.',
  },
  {
    id: 'listen-me',
    rule: 'Missing "to" after listen / explain',
    severity: 'error',
    pattern: /\b(listen|listened|listening)\s+(me|him|her|them|us|this|that)\b/gi,
    replace: (_m: string, verb: string, obj: string) => `${verb} to ${obj}`,
    hinglishExplanation: '"Listen" ke baad object aane par "to" lagana zaroori hai: "listen to me".',
    englishExplanation: '"Listen" requires "to" before its object ("listen to me").',
  },
  {
    id: 'married-with',
    rule: '"Married with" → "Married to"',
    severity: 'error',
    pattern: /\bmarried\s+with\b/gi,
    replace: 'married to',
    hinglishExplanation: 'English mein "married with" nahi, "married to" use hota hai.',
    englishExplanation: 'Use "married to" instead of "married with".',
  },
  {
    id: 'good-in',
    rule: '"Good in" → "Good at"',
    severity: 'warning',
    pattern: /\b(good|bad|weak|strong)\s+in\s+(english|math|maths|coding|cricket|cooking|speaking|writing|singing|dancing)\b/gi,
    replace: (_m: string, adj: string, skill: string) => `${adj} at ${skill}`,
    hinglishExplanation: 'Kisi skill ya subject mein achha hone ke liye "good in" nahi "good at" lagta hai.',
    englishExplanation: 'Use "good/bad at" when talking about skills or subjects.',
  },
  // Tense & Auxiliary errors
  {
    id: 'did-with-past',
    rule: '"did" + V1 rule (Past Simple)',
    severity: 'error',
    pattern: /\b(did|didn't|did not)\s+(went|came|ate|drank|saw|did|made|took|gave|spoke|wrote|read|slept|bought|met|told|knew|thought|ran|brought|forgot|left|got|had|was|were)\b/gi,
    replace: (_m: string, aux: string, pastVerb: string) =>
      `${aux} ${V2_TO_V1[pastVerb.toLowerCase()] || pastVerb}`,
    hinglishExplanation: '"did" ya "did not" ke baad hamesha verb ki 1st form (V1) aati hai — V2 kabhi nahi lagti.',
    englishExplanation: 'Always use the base form (V1) of the verb after "did" or "did not".',
  },
  {
    id: 'have-has-with-v2',
    rule: 'Use V3 after "have / has / had"',
    severity: 'error',
    pattern: /\b(have|has|had|'ve|'s)\s+(went|came|ate|drank|saw|did|spoke|wrote|forgot|broke|took|gave|knew)\b/gi,
    replace: (_m: string, aux: string, v2: string) => {
      const v2ToV3: Record<string, string> = {
        went: 'gone',
        came: 'come',
        ate: 'eaten',
        drank: 'drunk',
        saw: 'seen',
        did: 'done',
        spoke: 'spoken',
        wrote: 'written',
        forgot: 'forgotten',
        broke: 'broken',
        took: 'taken',
        gave: 'given',
        knew: 'known',
      };
      return `${aux} ${v2ToV3[v2.toLowerCase()] || v2}`;
    },
    hinglishExplanation: '"Have / Has / Had" ke baad verb ki 3rd form (V3) lagti hai, jaise "have gone" (not "have went").',
    englishExplanation: 'Perfect tenses require the past participle (V3) after "have", "has", or "had".',
  },
  {
    id: 'subject-verb-he-dont',
    rule: 'He / She / It takes "doesn\'t"',
    severity: 'error',
    pattern: /\b(he|she|it)\s+(don't|do not|do)\b/gi,
    replace: (_m: string, subj: string, aux: string) => {
      if (aux.toLowerCase() === 'do') return `${subj} does`;
      if (aux.toLowerCase() === 'do not') return `${subj} does not`;
      return `${subj} doesn't`;
    },
    hinglishExplanation: '"He / She / It" (singular) ke saath "don\'t" nahi, "doesn\'t" (ya "does") lagta hai.',
    englishExplanation: 'Third-person singular subjects (he, she, it) take "does" or "doesn\'t".',
  },
  {
    id: 'subject-verb-i-is',
    rule: '"I" takes "am" / "was"',
    severity: 'error',
    pattern: /\bI\s+(is|are|has)\b/g,
    replace: (_m: string, verb: string) => (verb.toLowerCase() === 'has' ? 'I have' : 'I am'),
    hinglishExplanation: '"I" ke saath hamesha "am" aur "have" lagta hai, "is/are/has" nahi.',
    englishExplanation: 'The pronoun "I" pairs with "am" and "have".',
  },
  {
    id: 'subject-verb-they-was',
    rule: '"You / We / They" take "are / were"',
    severity: 'error',
    pattern: /\b(you|we|they)\s+(is|was|has)\b/gi,
    replace: (_m: string, subj: string, verb: string) => {
      const v = verb.toLowerCase();
      if (v === 'is') return `${subj} are`;
      if (v === 'was') return `${subj} were`;
      return `${subj} have`;
    },
    hinglishExplanation: '"You / We / They" ke saath "are", "were" aur "have" lagta hai, "is/was/has" nahi.',
    englishExplanation: 'Plural subjects and "you" use "are", "were", and "have".',
  },
  {
    id: 'subject-verb-he-are',
    rule: '"He / She / It" takes "is / was / has"',
    severity: 'error',
    pattern: /\b(he|she|it)\s+(are|were|have)\b/gi,
    replace: (_m: string, subj: string, verb: string) => {
      const v = verb.toLowerCase();
      if (v === 'are') return `${subj} is`;
      if (v === 'were') return `${subj} was`;
      return `${subj} has`;
    },
    hinglishExplanation: '"He / She / It" ke saath "is", "was" aur "has" use hota hai.',
    englishExplanation: 'Singular third-person subjects use "is", "was", and "has".',
  },
  {
    id: 'missing-be-going',
    rule: 'Missing "am / is / are" before V-ing',
    severity: 'error',
    pattern: /\b(I|you|we|they|he|she)\s+(going|coming|doing|working|eating|sleeping|studying|trying|waiting|watching|reading|playing|talking|speaking)\b/gi,
    replace: (_m: string, subj: string, ving: string) => {
      const s = subj.toLowerCase();
      const aux = s === 'i' ? 'am' : s === 'he' || s === 'she' ? 'is' : 'are';
      return `${subj} ${aux} ${ving}`;
    },
    hinglishExplanation: 'Continuous tense mein "-ing" verb se pehle "am / is / are" lagana zaroori hai (jaise "I am going").',
    englishExplanation: 'Present continuous verbs require an auxiliary ("am", "is", or "are").',
  },
  {
    id: 'be-with-v1',
    rule: 'Use V-ing after "am/is/are" for active action',
    severity: 'error',
    pattern: /\b(am|is|are)\s+(go|come|eat|drink|work|play|sleep|study|read|write|talk|speak|watch)\b/gi,
    replace: (_m: string, aux: string, v1: string) => {
      const v = VERB_LEXICON.find((item) => item.base === v1.toLowerCase());
      return `${aux} ${v ? v.ing : `${v1}ing`}`;
    },
    hinglishExplanation: '"am / is / are" ke saath chal raha kaam dikhane ke liye verb mein "-ing" lagta hai (jaise "am going", "am go" nahi).',
    englishExplanation: 'Use the "-ing" form after "am/is/are" for ongoing actions.',
  },
  {
    id: 'to-infinitive-v1',
    rule: 'Use V1 after "to" (Infinitive)',
    severity: 'error',
    pattern: /\bto\s+(went|came|ate|drank|saw|did|made|took|gave|spoke|wrote|slept|bought|met|told|knew|thought|ran|brought|forgot|left|got|had)\b/gi,
    replace: (_m: string, pastVerb: string) =>
      `to ${V2_TO_V1[pastVerb.toLowerCase()] || pastVerb}`,
    hinglishExplanation: '"to" ke baad hamesha verb ki 1st form (V1) aati hai — jaise "have to go" ("have to went" galat hai).',
    englishExplanation: 'Always use the base form (V1) of a verb after "to".',
  },
  {
    id: 'missing-to-place',
    rule: 'Missing "to" before destination',
    severity: 'warning',
    pattern: /\b(go|goes|going|went|gone)\s+(office|market|school|college|hospital|station|airport|temple)\b/gi,
    replace: (_m: string, verb: string, place: string) =>
      ['school', 'college'].includes(place.toLowerCase())
        ? `${verb} to ${place}`
        : `${verb} to the ${place}`,
    hinglishExplanation: 'Kisi jagah jaane ke liye "go to the office / market" bole — beech mein "to" lagana zaroori hai (sirf "home" ke saath "to" nahi lagta).',
    englishExplanation: 'Use "to" (and usually "the") before destinations like office or market.',
  },
  {
    id: 'modal-to-v1',
    rule: 'No "to" after modals (can, should, must, will)',
    severity: 'error',
    pattern: /\b(can|could|should|must|will|would|may|might)\s+to\s+([a-z]+)/gi,
    replace: (_m: string, modal: string, verb: string) => `${modal} ${verb}`,
    hinglishExplanation: 'Can, should, must, will jaise modal verbs ke baad seedha V1 lagta hai, "to" nahi lagta.',
    englishExplanation: 'Do not place "to" between a modal verb and the base verb.',
  },
  {
    id: 'double-negative',
    rule: 'Avoid double negatives ("don\'t ... nothing")',
    severity: 'error',
    pattern: /\b(don't|do not|doesn't|does not|didn't|did not|can't|cannot|won't|will not|never)\s+([a-z]+)\s+(nothing|nobody|nowhere|no one)\b/gi,
    replace: (_m: string, neg: string, verb: string, negWord: string) => {
      const map: Record<string, string> = {
        nothing: 'anything',
        nobody: 'anybody',
        nowhere: 'anywhere',
        'no one': 'anyone',
      };
      return `${neg} ${verb} ${map[negWord.toLowerCase()] || 'anything'}`;
    },
    hinglishExplanation: 'Ek hi sentence mein do negative words ("don\'t" aur "nothing") nahi lagte — "anything" use karein.',
    englishExplanation: 'Avoid double negatives; use "anything/anybody" after a negative verb.',
  },
  {
    id: 'question-word-order',
    rule: 'Question word order (Aux before Subject)',
    severity: 'error',
    pattern: /\b(what|where|when|why|how)\s+(you|he|she|they|we|I)\s+(are|is|am|were|was|will|can|should|have|has)\b/gi,
    replace: (_m: string, wh: string, subj: string, aux: string) =>
      `${wh} ${aux.toLowerCase()} ${subj === 'I' ? 'I' : subj.toLowerCase()}`,
    hinglishExplanation: 'Sawaal poochhte samay helping verb ("are/is/will/can") subject se pehle aata hai: "Why are you..." ("Why you are..." galat hai).',
    englishExplanation: 'In questions, invert the auxiliary verb before the subject.',
  },
  {
    id: 'question-missing-do',
    rule: 'Missing "do/does" in WH-question',
    severity: 'error',
    pattern: /^(what|where|when|why|how)\s+(you|we|they|he|she)\s+(want|need|like|think|know|live|work|mean|say)\b/i,
    replace: (_m: string, wh: string, subj: string, verb: string) => {
      const aux = /^(he|she)$/i.test(subj) ? 'does' : 'do';
      return `${wh} ${aux} ${subj.toLowerCase()} ${verb.toLowerCase()}`;
    },
    hinglishExplanation: 'Simple Present sawaal mein WH-word ke baad "do/does" lagana zaroori hai (jaise "What do you want?").',
    englishExplanation: 'Add "do" or "does" after the question word in simple present questions.',
  },
  {
    id: 'uncountable-plurals',
    rule: 'Uncountable nouns have no plural "-s"',
    severity: 'error',
    pattern: /\b(informations|advices|furnitures|luggages|peoples|childrens|works|knowledges)\b/gi,
    replace: (word: string) => {
      const map: Record<string, string> = {
        informations: 'information',
        advices: 'advice',
        furnitures: 'furniture',
        luggages: 'luggage',
        peoples: 'people',
        childrens: 'children',
        works: 'work',
        knowledges: 'knowledge',
      };
      return map[word.toLowerCase()] || word;
    },
    hinglishExplanation: '"Information, advice, furniture, luggage, children, people" mein extra "-s" nahi lagta.',
    englishExplanation: 'Uncountable nouns and irregular plurals (like people, children) do not take "-s".',
  },
  {
    id: 'double-comparative',
    rule: 'Avoid "more better" / "most best"',
    severity: 'error',
    pattern: /\b(more\s+better|more\s+faster|more\s+easier|most\s+best)\b/gi,
    replace: (match: string) => match.split(/\s+/)[1],
    hinglishExplanation: '"Better" aur "best" ke saath "more/most" nahi lagta — sirf "better" ya "best" kaafi hai.',
    englishExplanation: 'Do not combine "more/most" with comparative/superlative forms like "better" or "best".',
  },
  {
    id: 'article-a-vowel',
    rule: 'Use "an" before vowel sounds',
    severity: 'warning',
    pattern: /\ba\s+(apple|orange|umbrella|hour|honest|egg|idea|exam|interview|office|answer)\b/gi,
    replace: (_m: string, noun: string) => `an ${noun}`,
    hinglishExplanation: 'Vowel sound (a, e, i, o, u ki aawaz) se pehle "a" nahi "an" lagta hai.',
    englishExplanation: 'Use the article "an" before words beginning with a vowel sound.',
  },
  {
    id: 'want-to-v1',
    rule: 'Use "to" between "want/need" and another verb',
    severity: 'error',
    pattern: /\b(want|wants|wanted|need|needs)\s+(learn|improve|go|come|eat|drink|buy|speak|talk|see|meet|work|sleep|know)\b/gi,
    replace: (_m: string, v1: string, v2: string) => `${v1} to ${v2}`,
    hinglishExplanation: '"Want" ya "need" ke baad dusri verb lagane ke liye beech mein "to" aata hai ("want to learn").',
    englishExplanation: 'Place "to" between "want/need" and a following verb.',
  },
];

function buildNaturalUpgrade(corrected: string): string {
  let natural = corrected
    .replace(/\bI am fine\b/gi, "I'm doing well")
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bdid not\b/gi, "didn't")
    .replace(/\bdoes not\b/gi, "doesn't")
    .replace(/\bcannot\b/gi, "can't")
    .replace(/\bI am\b/g, "I'm")
    .replace(/\bvery good\b/gi, 'really great')
    .replace(/\bvery tired\b/gi, 'exhausted')
    .replace(/\bvery hungry\b/gi, 'starving');
  return natural;
}

export function translateEnglishToHinglishText(englishSentence: string): string {
  const phraseMatch = findPhraseMatch(englishSentence, 'en-to-hinglish');
  if (phraseMatch) return phraseMatch.naturalHinglish;

  const clean = englishSentence
    .trim()
    .replace(/[.?!]+$/, '')
    .toLowerCase();
  if (!clean) return '';

  const isQuestion =
    /\?$/.test(englishSentence.trim()) ||
    /^(what|where|when|why|who|how|do|does|did|is|am|are|can|could|will|should)\b/.test(clean);

  // Common structured English patterns -> Natural Hinglish
  const patterns: Array<{ regex: RegExp; render: (...m: string[]) => string }> = [
    {
      regex: /^i(?:'m| am)\s+going\s+(?:to\s+)?(.+)$/,
      render: (_m, place) => `Main ${translatePlace(place)} ja raha hoon`,
    },
    {
      regex: /^(he|she)\s+is\s+going\s+(?:to\s+)?(.+)$/,
      render: (_m, _subj, place) => `Woh ${translatePlace(place)} ja raha/rahi hai`,
    },
    {
      regex: /^(we|they)\s+are\s+going\s+(?:to\s+)?(.+)$/,
      render: (_m, subj, place) =>
        `${subj === 'we' ? 'Hum' : 'Woh log'} ${translatePlace(place)} ja rahe hain`,
    },
    {
      regex: /^i\s+(?:did not|didn't)\s+go\s+(?:to\s+)?(.+)$/,
      render: (_m, place) => `Main ${translatePlace(place)} nahi gaya`,
    },
    {
      regex: /^i\s+have\s+to\s+([a-z]+)(?:\s+(.+))?$/,
      render: (_m, verb, rest = '') => {
        const v = VERB_LEXICON.find((item) => item.base === verb);
        const hVerb = v ? v.hinglishInfinitive : verb;
        const hRest = rest ? `${translateChunkWords(rest)} ` : '';
        return `Mujhe ${hRest}${hVerb} hai`;
      },
    },
    {
      regex: /^i\s+want\s+to\s+([a-z]+)(?:\s+(.+))?$/,
      render: (_m, verb, rest = '') => {
        const v = VERB_LEXICON.find((item) => item.base === verb);
        const hVerb = v ? v.hinglishInfinitive : verb;
        const hRest = rest ? `${translateChunkWords(rest)} ` : '';
        return `Main ${hRest}${hVerb} chahta hoon`;
      },
    },
    {
      regex: /^(?:i|my name)\s+(?:am|is)\s+([a-z]+)(?:\s+and\s+(.+))?$/,
      render: (_m, name, extra = '') => {
        const capName = name.charAt(0).toUpperCase() + name.slice(1);
        if (!extra) return `Mera naam ${capName} hai`;
        return `Mera naam ${capName} hai aur ${translateChunkWords(extra)}`;
      },
    },
    {
      regex: /^why\s+are\s+you\s+going\s+(?:to\s+)?(.+)$/,
      render: (_m, place) => `Tum ${translatePlace(place)} kyun ja rahe ho?`,
    },
    {
      regex: /^what\s+(?:do\s+you|are\s+you)\s+([a-z]+)(?:\s+(.+))?$/,
      render: (_m, verb, rest = '') => {
        const v = VERB_LEXICON.find((item) => item.base === verb || item.ing === verb);
        if (verb === 'doing') return 'Tum kya kar rahe ho?';
        const hVerb = v ? v.hinglishRoot : verb;
        return `Tum ${rest ? `${translateChunkWords(rest)} ` : ''}kya ${hVerb} rahe/chahte ho?`;
      },
    },
    {
      regex: /^(he|she)\s+(?:doesn't|does not)\s+know\s+(.+)$/,
      render: (_m, _subj, rest) => `Usse ${translateChunkWords(rest)} ke baare mein kuch nahi pata`,
    },
  ];

  for (const p of patterns) {
    const match = clean.match(p.regex);
    if (match) {
      return ensureEndPunctuation(p.render(...match), isQuestion);
    }
  }

  // Fallback compositional English -> Hinglish translation
  const translated = translateChunkWords(clean);
  return ensureEndPunctuation(capitalizeSentence(translated), isQuestion);
}

function translatePlace(place: string): string {
  const cleaned = place.replace(/\b(the|a|an)\b/g, '').trim();
  const tokens = cleaned.split(/\s+/);
  return tokens
    .map((t) => ENGLISH_TO_HINGLISH_WORDS[t] || t)
    .join(' ')
    .trim();
}

function translateChunkWords(chunk: string): string {
  const clean = chunk
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'s\b/g, ' is')
    .replace(/n't\b/g, ' not')
    .replace(/[.?!,]+/g, '');

  const tokens = clean.split(/\s+/).filter(Boolean);
  const mapped: string[] = [];

  for (const tok of tokens) {
    if (tok === 'the' || tok === 'a' || tok === 'an') continue;
    if (tok === 'not') {
      mapped.push('nahi');
      continue;
    }
    if (tok === 'do' || tok === 'does' || tok === 'did') continue;
    if (tok === 'am' || tok === 'is' || tok === 'are') {
      continue;
    }
    if (tok === 'have' && tokens.includes('question')) {
      mapped.push('ke paas');
      continue;
    }
    const verb = VERB_LEXICON.find(
      (v) => v.base === tok || v.past === tok || v.participle === tok || v.ing === tok || v.third === tok,
    );
    if (verb) {
      mapped.push(verb.hinglishInfinitive);
      continue;
    }
    if (ENGLISH_TO_HINGLISH_WORDS[tok]) {
      mapped.push(ENGLISH_TO_HINGLISH_WORDS[tok]);
      continue;
    }
    if (tok === 'nothing') {
      mapped.push('kuch nahi');
      continue;
    }
    if (tok === 'anything') {
      mapped.push('kuch bhi');
      continue;
    }
    if (tok === 'about') {
      mapped.push('ke baare mein');
      continue;
    }
    if (tok === 'question' || tok === 'doubt') {
      mapped.push('sawaal');
      continue;
    }
    mapped.push(tok);
  }

  return mapped.join(' ').replace(/\s+/g, ' ').trim();
}

export function checkEnglishSentence(input: string): EnglishCheckResult {
  const original = input.trim();
  if (!original) {
    return {
      original: '',
      corrected: '',
      naturalUpgrade: '',
      isCorrect: true,
      score: 100,
      verdictLabel: 'Perfect English!',
      verdictHinglish: 'Apna English sentence type karein aur check karein.',
      detectedTense: '—',
      issues: [],
      hinglishMeaning: '',
    };
  }

  let working = original;
  const issues: GrammarIssue[] = [];

  for (const rule of GRAMMAR_RULES) {
    if (rule.pattern.test(working)) {
      // Reset regex state if global
      rule.pattern.lastIndex = 0;
      const before = working;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      working = working.replace(rule.pattern, rule.replace as any);
      if (working !== before) {
        const matchSample = before.match(rule.pattern)?.[0] || before;
        rule.pattern.lastIndex = 0;
        const suggestedSample = working.slice(0, Math.min(working.length, 60));
        issues.push({
          id: rule.id,
          rule: rule.rule,
          severity: rule.severity,
          wrongSegment: matchSample,
          suggestion: suggestedSample,
          hinglishExplanation: rule.hinglishExplanation,
          englishExplanation: rule.englishExplanation,
        });
      }
    }
  }

  // Capitalize first letter & add ending punctuation
  const startsLower = /^[a-z]/.test(working);
  if (startsLower) {
    working = capitalizeSentence(working);
    issues.push({
      id: 'start-cap',
      rule: 'Start sentence with a capital letter',
      severity: 'warning',
      wrongSegment: original.slice(0, 1),
      suggestion: working.slice(0, 1),
      hinglishExplanation: 'Har sentence ka pehla letter capital (Bada) hona chahiye.',
      englishExplanation: 'Always capitalize the first letter of a sentence.',
    });
  }

  const corrected = ensureEndPunctuation(working);
  const naturalUpgrade = ensureEndPunctuation(buildNaturalUpgrade(corrected));

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning' || i.severity === 'style').length;
  const rawScore = Math.max(25, 100 - errorCount * 20 - warningCount * 8);
  const score = issues.length === 0 ? 100 : rawScore;

  let verdictLabel: EnglishCheckResult['verdictLabel'] = 'Perfect English!';
  let verdictHinglish =
    'Shabaash! Aapka English sentence grammatically bilkul sahi hai.';

  if (errorCount > 0) {
    verdictLabel = 'Needs Grammar Fix';
    verdictHinglish = `Is sentence mein ${errorCount} zaroori grammar galti${errorCount > 1 ? 'yan' : ''} mili — neeche sahi version dekhein.`;
  } else if (warningCount > 0) {
    verdictLabel = 'Almost Correct (Minor Polish)';
    verdictHinglish =
      'Meaning sahi hai! Bas chhota sa polish karke sentence aur natural ban jayega.';
  }

  const hinglishMeaning = translateEnglishToHinglishText(corrected);

  return {
    original,
    corrected,
    naturalUpgrade,
    isCorrect: errorCount === 0,
    score,
    verdictLabel,
    verdictHinglish,
    detectedTense: detectEnglishTense(corrected),
    issues,
    hinglishMeaning,
  };
}

const HINGLISH_CHAT_SHORTCUTS: Record<string, string> = {
  nhi: 'nahi',
  nhin: 'nahi',
  ni: 'nahi',
  nai: 'nahi',
  h: 'hai',
  hn: 'hoon',
  hu: 'hoon',
  hun: 'hoon',
  rha: 'raha',
  rhi: 'rahi',
  rhe: 'rahe',
  gya: 'gaya',
  gyi: 'gayi',
  gye: 'gaye',
  aya: 'aaya',
  ayi: 'aayi',
  aye: 'aaye',
  kr: 'kar',
  krna: 'karna',
  krta: 'karta',
  krti: 'karti',
  krte: 'karte',
  kruga: 'karunga',
  krunga: 'karunga',
  krungi: 'karungi',
  krege: 'karenge',
  krega: 'karega',
  kregi: 'karegi',
  m: 'main',
  mjhe: 'mujhe',
  mujko: 'mujhko',
  tm: 'tum',
  tmhe: 'tumhe',
  hm: 'hum',
  hume: 'hamein',
  ap: 'aap',
  wo: 'woh',
  vo: 'woh',
  yh: 'yeh',
  aj: 'aaj',
  kl: 'kal',
  abi: 'abhi',
  kyu: 'kyun',
  kyon: 'kyun',
  q: 'kyun',
  kb: 'kab',
  kese: 'kaise',
  kse: 'kaise',
  kon: 'kaun',
  kyuki: 'kyunki',
  qk: 'kyunki',
  lkn: 'lekin',
  pta: 'pata',
  smjh: 'samajh',
  bta: 'bata',
  thk: 'theek',
  bht: 'bahut',
  bhut: 'bahut',
  ofc: 'office',
  clg: 'college',
  schl: 'school',
  tym: 'time',
  msg: 'message',
  wrk: 'work',
  jauga: 'jaunga',
  jaugi: 'jaungi',
  jaaunga: 'jaunga',
  aauga: 'aaunga',
  aajuga: 'aaunga',
  aajungi: 'aaungi',
  aaoga: 'aaunga',
  aaoonga: 'aaunga',
};

const FUTURE_SUFFIX_REGEX =
  /(juga|jugi|junga|jungi|oonga|oongi|unga|ungi|uga|ugi|onga|ongi|yega|yegi|yenge|ega|egi|enge)$/;

function normalizeHinglishTokens(tokens: string[]): string[] {
  return tokens.map((t) => HINGLISH_CHAT_SHORTCUTS[t] || t);
}

function stemHinglishVerbToken(tok: string): string {
  const normalized = HINGLISH_CHAT_SHORTCUTS[tok] || tok;
  const stripped = normalized
    .replace(FUTURE_SUFFIX_REGEX, '')
    .replace(/(ta|ti|te|na|ne|ni|ya|yi|ye|o)$/, '');
  return stripped || normalized;
}

function findHinglishVerb(tokens: string[]): {
  verb: VerbLexiconEntry | null;
  matchedIndex: number;
  matchedToken: string;
} {
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const twoWord = i + 1 < tokens.length ? `${tok} ${tokens[i + 1]}` : '';
    for (const entry of VERB_LEXICON) {
      if (twoWord && entry.hinglishMeanings.includes(twoWord)) {
        return { verb: entry, matchedIndex: i, matchedToken: twoWord };
      }
      if (entry.hinglishMeanings.includes(tok)) {
        return { verb: entry, matchedIndex: i, matchedToken: tok };
      }
    }
  }

  // Stemmed / phonetic fallback for conjugated Hinglish verbs (e.g. aajuga, padhuga, dekhega)
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (['main', 'hum', 'tum', 'aap', 'woh', 'yeh', 'aaj', 'kal', 'abhi', 'nahi', 'kya', 'kyun', 'kaise', 'kahan', 'kab'].includes(tok)) {
      continue;
    }
    const stem = stemHinglishVerbToken(tok);
    if (stem.length < 2) continue;
    for (const entry of VERB_LEXICON) {
      if (
        entry.hinglishRoot === stem ||
        entry.hinglishMeanings.includes(stem) ||
        (stem.length >= 3 && entry.hinglishRoot.replace(/a/g, '') === stem.replace(/a/g, ''))
      ) {
        return { verb: entry, matchedIndex: i, matchedToken: tok };
      }
    }
  }

  return { verb: null, matchedIndex: -1, matchedToken: '' };
}

function translateSingleHinglishClause(clause: string): {
  standard: string;
  casual: string;
  polite: string;
  tense: string;
  formula: string;
  glossary: WordGlossaryItem[];
} {
  const norm = normalizeForMatch(clause);
  const rawTokens = norm.split(' ').filter(Boolean);
  const tokens = normalizeHinglishTokens(rawTokens);
  const normalizedJoined = ` ${tokens.join(' ')} `;
  const glossary: WordGlossaryItem[] = [];

  // Detect Subject
  let subject = 'I';
  let subjectType: '1s' | '1p' | '2' | '3s' | '3p' = '1s';

  if (tokens.some((t) => ['main', 'mai', 'me', 'mujhe', 'mujhko', 'mera', 'meri', 'mere'].includes(t))) {
    subject = 'I';
    subjectType = '1s';
  } else if (tokens.some((t) => ['hum', 'ham', 'hamein', 'humko', 'hamara'].includes(t))) {
    subject = 'We';
    subjectType = '1p';
  } else if (tokens.some((t) => ['tum', 'tu', 'aap', 'tumhe', 'aapko', 'tumhara', 'aapka'].includes(t))) {
    subject = 'You';
    subjectType = '2';
  } else if (tokens.some((t) => ['woh', 'wo', 'vo', 'usne', 'usse', 'usko'].includes(t))) {
    if (tokens.includes('log')) {
      subject = 'They';
      subjectType = '3p';
    } else {
      subject = tokens.some((t) =>
        ['rahi', 'karti', 'gayi', 'aayi', 'thi', 'sakti'].includes(t) || /(egi|ti)$/.test(t),
      )
        ? 'She'
        : 'He';
      subjectType = '3s';
    }
  } else if (tokens.some((t) => ['yeh', 'ye'].includes(t))) {
    subject = 'It';
    subjectType = '3s';
  } else if (tokens.some((t) => /(ega|egi)$/.test(t))) {
    subject = tokens.some((t) => /egi$/.test(t)) ? 'She' : 'He';
    subjectType = '3s';
  } else if (tokens.some((t) => /enge$/.test(t))) {
    subject = 'We';
    subjectType = '1p';
  }

  // Detect question word & polarity
  const isNegative = tokens.some((t) => ['nahi', 'nahin', 'na', 'mat'].includes(t));
  const isQuestion =
    /\?$/.test(clause.trim()) ||
    tokens.some((t) => ['kya', 'kyun', 'kyon', 'kahan', 'kaha', 'kab', 'kaise', 'kaun', 'kitna', 'kitne'].includes(t));

  let whWord = '';
  if (tokens.includes('kyun') || tokens.includes('kyon')) whWord = 'Why';
  else if (tokens.includes('kahan') || tokens.includes('kaha')) whWord = 'Where';
  else if (tokens.includes('kab')) whWord = 'When';
  else if (tokens.includes('kaise')) whWord = 'How';
  else if (tokens.includes('kaun')) whWord = 'Who';
  else if (tokens.includes('kitna') || tokens.includes('kitne')) whWord = 'How much';
  else if (tokens.includes('kya') && tokens[0] !== 'kya') whWord = 'What';

  // Detect Tense / Aspect / Modal from normalized Hinglish endings
  const joined = normalizedJoined;
  let tense = 'Present Simple';
  const isContinuous = /\b(raha|rahi|rahe)\b/.test(joined);
  const isPast = /\b(tha|thi|the|gaya|gayi|gaye|aaya|aayi|kiya|liya|diya|khaya|piya|dekha|bola|padha|likha)\b/.test(joined);
  const isFuture = tokens.some((t) => FUTURE_SUFFIX_REGEX.test(t));
  const isPresentHabit = /\b(ta|ti|te)\s+(hoon|hu|ho|hai|hain)\b/.test(joined) ||
    (tokens.some((t) => /(ta|ti|te)$/.test(t)) && /\b(hoon|hai|hain|ho)\b/.test(joined));
  const isPresentPerfect = /\b(chuka|chuki|chuke)\b/.test(joined) ||
    (/\b(hua|liya|diya|kiya|gaya|aaya|khatam)\b/.test(joined) && /\b(hai|hoon|hain)\b/.test(joined));
  const isModalCan = /\b(sakta|sakti|sakte)\b/.test(joined);
  const isModalShould = /\b(chahiye)\b/.test(joined);
  const isObligation = /\b(jana hai|jaana hai|aana hai|karna hai|padta|padega|lena hai|dena hai|seekhna hai|bolna hai|milna hai|khana hai)\b/.test(joined) ||
    (/\b(mujhe|tumhe|aapko|hamein|usko|usse)\b/.test(joined) && /\b(hai|tha)\b/.test(joined) && tokens.some((t) => /(na|ne)$/.test(t)));

  // Find verb
  const { verb, matchedToken } = findHinglishVerb(tokens);

  // Special state sentences like "mujhe bukhar hai" / "main khush hoon"
  const hasFever = tokens.includes('bukhar') || tokens.includes('fever');
  if (hasFever && !verb) {
    glossary.push({ source: 'mujhe', target: 'I have' }, { source: 'bukhar', target: 'a fever' });
    return {
      standard: 'I have a fever.',
      casual: "I'm down with a fever.",
      polite: 'I am unwell with a fever.',
      tense: 'Present Simple (State)',
      formula: 'Subject + have/has + Noun',
      glossary,
    };
  }

  // Collect object / place / time tokens
  const stopWords = new Set([
    'main', 'mai', 'me', 'mujhe', 'mujhko', 'hum', 'ham', 'tum', 'tu', 'aap', 'woh', 'wo', 'vo', 'yeh', 'ye',
    'hoon', 'hu', 'hai', 'hain', 'ho', 'tha', 'thi', 'the', 'raha', 'rahi', 'rahe', 'gaya', 'gayi', 'gaye',
    'nahi', 'nahin', 'na', 'mat', 'kya', 'kyun', 'kyon', 'kahan', 'kaha', 'kab', 'kaise', 'kaun',
    'sakta', 'sakti', 'sakte', 'chuka', 'chuki', 'chuke', 'mein', 'me', 'par', 'pe', 'ko', 'se', 'ke', 'ki', 'ka',
    'abhi', 'aaj', 'kal', 'roz', 'hamesha', 'chahiye',
  ]);

  const timeParts: string[] = [];
  if (tokens.includes('aaj')) {
    timeParts.push('today');
    glossary.push({ source: 'aaj', target: 'today' });
  }
  if (tokens.includes('kal')) {
    const kalEn = isPast ? 'yesterday' : 'tomorrow';
    timeParts.push(kalEn);
    glossary.push({ source: 'kal', target: kalEn, note: isPast ? 'Past context' : 'Future context' });
  }
  if (tokens.includes('abhi')) {
    timeParts.push('right now');
    glossary.push({ source: 'abhi', target: 'right now' });
  }
  if (tokens.includes('roz')) {
    timeParts.push('every day');
    glossary.push({ source: 'roz', target: 'every day' });
  }

  const placeWords: string[] = [];
  const otherWords: string[] = [];

  for (const tok of tokens) {
    if (stopWords.has(tok)) continue;
    if (matchedToken && (matchedToken === tok || matchedToken.split(' ').includes(tok))) continue;
    if (verb && verb.hinglishMeanings.includes(tok)) continue;
    if (HINGLISH_NOUNS_AND_WORDS[tok]) {
      const en = HINGLISH_NOUNS_AND_WORDS[tok];
      glossary.push({ source: tok, target: en });
      if (['office', 'daftar', 'ghar', 'school', 'college', 'market', 'bazaar', 'hospital', 'station', 'airport', 'hotel', 'restaurant', 'delhi', 'mumbai', 'india'].includes(tok)) {
        placeWords.push(en);
      } else {
        otherWords.push(en);
      }
    } else if (/^[a-z]{2,}$/.test(tok) && !FUTURE_SUFFIX_REGEX.test(tok) && !/(ta|ti|te)$/.test(tok)) {
      otherWords.push(tok);
    }
  }

  const prepPart =
    placeWords.length > 0
      ? placeWords[0] === 'home'
        ? 'home'
        : `${verb?.defaultPreposition || 'to'} ${placeWords.join(' ')}`
      : '';

  const objPhrase = [otherWords.join(' '), prepPart].filter(Boolean).join(' ').trim();
  const timePhrase = timeParts.join(' ');

  if (verb) {
    glossary.unshift({ source: verb.hinglishInfinitive, target: verb.base });
  }
  glossary.unshift({ source: tokens[0] || subject.toLowerCase(), target: subject });

  const vBase = verb?.base || 'do';
  const vThird = verb?.third || 'does';
  const vPast = verb?.past || 'did';
  const vPart = verb?.participle || 'done';
  const vIng = verb?.ing || 'doing';

  let sentence = '';
  let casual = '';
  let polite = '';
  let formula = '';

  const bePresent = subjectType === '1s' ? 'am' : subjectType === '3s' ? 'is' : 'are';
  const bePast = subjectType === '1s' || subjectType === '3s' ? 'was' : 'were';
  const doAux = subjectType === '3s' ? 'does' : 'do';
  const haveAux = subjectType === '3s' ? 'has' : 'have';

  if (isModalCan) {
    tense = 'Modal (Can)';
    const aux = isNegative ? "can't" : 'can';
    sentence = isQuestion
      ? `${whWord ? `${whWord} ` : ''}can ${subject.toLowerCase()} ${isNegative ? 'not ' : ''}${vBase} ${objPhrase} ${timePhrase}`
      : `${subject} ${aux} ${vBase} ${objPhrase} ${timePhrase}`;
    casual = sentence;
    polite = isQuestion
      ? `Could ${subject.toLowerCase() === 'i' ? 'I' : subject.toLowerCase()} please ${vBase} ${objPhrase} ${timePhrase}`
      : `${subject} ${isNegative ? 'cannot' : 'can'} ${vBase} ${objPhrase} ${timePhrase}`;
    formula = 'Subject + can + V1 + Object';
  } else if (isObligation) {
    tense = 'Obligation (Have to)';
    const haveTo = subjectType === '3s' ? (isNegative ? "doesn't have to" : 'has to') : isNegative ? "don't have to" : 'have to';
    sentence = `${subject} ${haveTo} ${vBase} ${objPhrase} ${timePhrase}`;
    casual = `${subject} ${isNegative ? "don't gotta" : 'gotta'} ${vBase} ${objPhrase} ${timePhrase}`;
    polite = `${subject} ${isNegative ? 'do not need to' : 'need to'} ${vBase} ${objPhrase} ${timePhrase}`;
    formula = 'Subject + have/has to + V1';
  } else if (isModalShould && !verb) {
    tense = 'Need / Request';
    sentence = `${subject} ${isNegative ? "don't need" : 'need'} ${objPhrase} ${timePhrase}`;
    casual = `I'd love ${objPhrase} ${timePhrase}`;
    polite = `Could I please have ${objPhrase} ${timePhrase}`;
    formula = 'Subject + need + Noun';
  } else if (isModalShould && verb) {
    tense = 'Modal (Should)';
    sentence = `${subject} ${isNegative ? "shouldn't" : 'should'} ${vBase} ${objPhrase} ${timePhrase}`;
    casual = sentence;
    polite = `${subject} ${isNegative ? 'should not' : 'ought to'} ${vBase} ${objPhrase} ${timePhrase}`;
    formula = 'Subject + should + V1';
  } else if (isFuture) {
    tense = 'Future Simple';
    const aux = isNegative ? "won't" : 'will';
    sentence = isQuestion
      ? `${whWord ? `${whWord} ` : ''}will ${subject === 'I' ? 'I' : subject.toLowerCase()} ${vBase} ${objPhrase} ${timePhrase}`
      : `${subject} ${aux} ${vBase} ${objPhrase} ${timePhrase}`;
    casual = isNegative ? `${subject} won't ${vBase} ${objPhrase} ${timePhrase}` : `${subject}'ll ${vBase} ${objPhrase} ${timePhrase}`;
    polite = `${subject} ${isNegative ? 'will not' : 'will'} ${vBase} ${objPhrase} ${timePhrase}`;
    formula = 'Subject + will + (not) + V1';
  } else if (isContinuous && !isPast) {
    tense = 'Present Continuous';
    if (isQuestion) {
      const subjOut = subject === 'I' ? 'I' : subject.toLowerCase();
      sentence = `${whWord ? `${whWord} ` : ''}${bePresent} ${subjOut} ${isNegative ? 'not ' : ''}${vIng} ${objPhrase} ${timePhrase}`;
    } else {
      sentence = `${subject} ${bePresent}${isNegative ? ' not' : ''} ${vIng} ${objPhrase} ${timePhrase}`;
    }
    casual = sentence.replace(/\bI am\b/, "I'm").replace(/\bYou are\b/, "You're");
    polite = sentence;
    formula = 'Subject + am/is/are + V-ing';
  } else if (isContinuous && isPast) {
    tense = 'Past Continuous';
    sentence = isQuestion
      ? `${whWord ? `${whWord} ` : ''}${bePast} ${subject.toLowerCase()} ${vIng} ${objPhrase} ${timePhrase}`
      : `${subject} ${bePast}${isNegative ? ' not' : ''} ${vIng} ${objPhrase} ${timePhrase}`;
    casual = sentence;
    polite = sentence;
    formula = 'Subject + was/were + V-ing';
  } else if (isPresentPerfect) {
    tense = 'Present Perfect';
    sentence = isQuestion
      ? `${whWord ? `${whWord} ` : ''}${haveAux} ${subject.toLowerCase()} ${vPart} ${objPhrase} ${timePhrase}`
      : `${subject} ${haveAux}${isNegative ? "n't" : ''} ${vPart} ${objPhrase} ${timePhrase}`;
    casual = sentence;
    polite = `${subject} ${haveAux}${isNegative ? ' not' : ''} ${vPart} ${objPhrase} ${timePhrase}`;
    formula = 'Subject + have/has + V3';
  } else if (isPast) {
    tense = 'Past Simple';
    if (isQuestion) {
      sentence = `${whWord ? `${whWord} ` : ''}did ${subject === 'I' ? 'I' : subject.toLowerCase()} ${isNegative ? 'not ' : ''}${vBase} ${objPhrase} ${timePhrase}`;
    } else if (isNegative) {
      sentence = `${subject} didn't ${vBase} ${objPhrase} ${timePhrase}`;
    } else {
      sentence = `${subject} ${vPast} ${objPhrase} ${timePhrase}`;
    }
    casual = sentence;
    polite = sentence.replace("didn't", 'did not');
    formula = isNegative ? 'Subject + did not + V1' : 'Subject + V2';
  } else if (isPresentHabit || verb) {
    tense = 'Present Simple';
    if (isQuestion) {
      sentence = `${whWord ? `${whWord} ` : ''}${doAux} ${subject === 'I' ? 'I' : subject.toLowerCase()} ${isNegative ? 'not ' : ''}${vBase} ${objPhrase} ${timePhrase}`;
    } else if (isNegative) {
      const negAux = subjectType === '3s' ? "doesn't" : "don't";
      sentence = `${subject} ${negAux} ${vBase} ${objPhrase} ${timePhrase}`;
    } else {
      const mainVerb = subjectType === '3s' ? vThird : vBase;
      sentence = `${subject} ${mainVerb} ${objPhrase} ${timePhrase}`;
    }
    casual = sentence;
    polite = sentence.replace("don't", 'do not').replace("doesn't", 'does not');
    formula = isNegative ? 'Subject + do/does + not + V1' : 'Subject + V1 / V1+s';
  } else {
    tense = 'Present Simple';
    sentence = `${subject} ${bePresent}${isNegative ? ' not' : ''} ${objPhrase || 'fine'} ${timePhrase}`;
    casual = sentence;
    polite = sentence;
    formula = 'Subject + am/is/are + Complement';
  }

  const cleanOut = (s: string) =>
    ensureEndPunctuation(capitalizeSentence(s.replace(/\s+/g, ' ').trim()), isQuestion);

  return {
    standard: cleanOut(sentence),
    casual: cleanOut(casual),
    polite: cleanOut(polite),
    tense,
    formula,
    glossary,
  };
}

export function translateHinglishToEnglish(input: string): TranslationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      direction: 'hinglish-to-en',
      input: '',
      primaryOutput: '',
      grammarTipHinglish: 'Hinglish mein apna sentence likhein, jaise: "Main kal office nahi jaunga".',
      wordBreakdown: [],
      sourceMethod: 'grammar-engine',
    };
  }

  const phraseMatch = findPhraseMatch(trimmed, 'hinglish-to-en');
  if (phraseMatch) {
    const check = checkEnglishSentence(phraseMatch.standardEnglish);
    return {
      direction: 'hinglish-to-en',
      input: trimmed,
      primaryOutput: phraseMatch.standardEnglish,
      secondaryOutput: phraseMatch.naturalHinglish,
      tones: phraseMatch.tones,
      detectedTense: phraseMatch.tense,
      grammarFormula: phraseMatch.formula,
      grammarTipHinglish: phraseMatch.tipHinglish,
      wordBreakdown: [],
      englishCheck: check,
      sourceMethod: 'phrase-match',
    };
  }

  // Multi-clause support: split on kyunki / lekin / par / aur / isliye (after normalizing shortcuts)
  const connectorRegex = /\b(kyunki|kyonki|kyuki|qk|lekin|lkn|magar|aur|isliye)\b/i;
  const parts = trimmed.split(connectorRegex).map((p) => p.trim()).filter(Boolean);

  const connectorMap: Record<string, string> = {
    kyunki: 'because',
    kyonki: 'because',
    kyuki: 'because',
    qk: 'because',
    lekin: 'but',
    lkn: 'but',
    magar: 'but',
    aur: 'and',
    isliye: 'so',
  };

  if (parts.length > 1) {
    const stdChunks: string[] = [];
    const casChunks: string[] = [];
    const polChunks: string[] = [];
    const allGlossary: WordGlossaryItem[] = [];
    let primaryTense = 'Compound Sentence';
    let primaryFormula = '';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const lower = part.toLowerCase();
      if (connectorMap[lower]) {
        const enConn = connectorMap[lower];
        stdChunks.push(enConn);
        casChunks.push(enConn);
        polChunks.push(enConn);
        allGlossary.push({ source: lower, target: enConn });
      } else {
        const res = translateSingleHinglishClause(part);
        const stripEnd = (s: string) => s.replace(/[.?!]+$/, '');
        stdChunks.push(i === 0 ? stripEnd(res.standard) : stripEnd(res.standard).replace(/^I\b/, 'I').replace(/^(We|You|He|She|They|It)\b/, (m) => m.toLowerCase()));
        casChunks.push(i === 0 ? stripEnd(res.casual) : stripEnd(res.casual).replace(/^(We|You|He|She|They|It)\b/, (m) => m.toLowerCase()));
        polChunks.push(i === 0 ? stripEnd(res.polite) : stripEnd(res.polite).replace(/^(We|You|He|She|They|It)\b/, (m) => m.toLowerCase()));
        allGlossary.push(...res.glossary);
        if (i === 0) {
          primaryTense = res.tense;
          primaryFormula = res.formula;
        }
      }
    }

    const isQ = /\?$/.test(trimmed);
    const standard = ensureEndPunctuation(stdChunks.join(' '), isQ);
    const casual = ensureEndPunctuation(casChunks.join(' '), isQ);
    const polite = ensureEndPunctuation(polChunks.join(' '), isQ);

    return {
      direction: 'hinglish-to-en',
      input: trimmed,
      primaryOutput: standard,
      tones: { standard, casual, polite },
      detectedTense: `${primaryTense} (Multi-clause)`,
      grammarFormula: primaryFormula,
      grammarTipHinglish:
        'Aapne 2 clauses ko connector ("because / but / and / so") se joda hai — har clause mein sahi tense use kiya gaya hai.',
      wordBreakdown: allGlossary,
      englishCheck: checkEnglishSentence(standard),
      sourceMethod: 'grammar-engine',
    };
  }

  const single = translateSingleHinglishClause(trimmed);
  const tones: ToneVariants = {
    standard: single.standard,
    casual: single.casual,
    polite: single.polite,
  };

  return {
    direction: 'hinglish-to-en',
    input: trimmed,
    primaryOutput: single.standard,
    tones,
    detectedTense: single.tense,
    grammarFormula: single.formula,
    grammarTipHinglish: `Is sentence mein "${single.tense}" tense ka use hua hai. Formula: ${single.formula}`,
    wordBreakdown: single.glossary,
    englishCheck: checkEnglishSentence(single.standard),
    sourceMethod: 'grammar-engine',
  };
}

export function translateEnglishToHinglish(input: string): TranslationResult {
  const trimmed = input.trim();
  const check = checkEnglishSentence(trimmed);

  if (!trimmed) {
    return {
      direction: 'en-to-hinglish',
      input: '',
      primaryOutput: '',
      grammarTipHinglish: 'Apna English sentence type karein — hum uski grammar check karke Hinglish meaning batayenge.',
      wordBreakdown: [],
      sourceMethod: 'grammar-engine',
    };
  }

  const phraseMatch = findPhraseMatch(check.corrected, 'en-to-hinglish');
  const tokens = check.corrected
    .replace(/[.?!,]+/g, '')
    .split(/\s+/)
    .filter(Boolean);

  const breakdown: WordGlossaryItem[] = tokens.map((tok) => {
    const low = tok.toLowerCase();
    if (low === 'not') return { source: tok, target: 'nahi' };
    if (low === 'did') return { source: tok, target: '(past)' };
    if (low === 'do' || low === 'does') return { source: tok, target: '(present)' };
    if (low === 'to') return { source: tok, target: 'ko / ki taraf' };
    const verb = VERB_LEXICON.find(
      (v) => v.base === low || v.past === low || v.participle === low || v.ing === low || v.third === low,
    );
    if (verb) {
      return { source: tok, target: verb.hinglishInfinitive };
    }
    return {
      source: tok,
      target: ENGLISH_TO_HINGLISH_WORDS[low] || tok,
    };
  });

  return {
    direction: 'en-to-hinglish',
    input: trimmed,
    primaryOutput: check.hinglishMeaning,
    secondaryOutput: check.corrected,
    detectedTense: check.detectedTense,
    grammarFormula: phraseMatch?.formula,
    grammarTipHinglish: phraseMatch?.tipHinglish || check.verdictHinglish,
    wordBreakdown: breakdown,
    englishCheck: check,
    sourceMethod: phraseMatch ? 'phrase-match' : 'grammar-engine',
  };
}

export function compareHinglishAndEnglish(
  hinglishIntent: string,
  userEnglish: string,
): CompareCheckResult {
  const expected = translateHinglishToEnglish(hinglishIntent);
  const englishCheck = checkEnglishSentence(userEnglish);

  const expectedWords = new Set(
    normalizeForMatch(expected.primaryOutput)
      .split(' ')
      .filter((w) => w.length > 2 && !['the', 'and', 'for', 'are', 'you'].includes(w)),
  );
  const userWords = new Set(
    normalizeForMatch(englishCheck.corrected)
      .split(' ')
      .filter((w) => w.length > 2 && !['the', 'and', 'for', 'are', 'you'].includes(w)),
  );

  let overlap = 0;
  for (const w of expectedWords) {
    if (userWords.has(w)) overlap++;
  }

  const denom = Math.max(1, expectedWords.size);
  const meaningMatchPercent = Math.min(100, Math.round((overlap / denom) * 100));

  let meaningVerdict: CompareCheckResult['meaningVerdict'] = 'Meaning Mismatch';
  let meaningFeedbackHinglish =
    'Aapke English sentence ka meaning aapke Hinglish thought se thoda alag lag raha hai. Suggested English se compare karein.';

  if (meaningMatchPercent >= 70 && englishCheck.isCorrect) {
    meaningVerdict = 'Exact Match!';
    meaningFeedbackHinglish =
      'Bahut badhiya! Aapki English grammatically sahi hai aur bilkul wahi matlab de rahi hai jo aap Hinglish mein kehna chahte the.';
  } else if (meaningMatchPercent >= 45) {
    meaningVerdict = 'Close Match';
    meaningFeedbackHinglish = englishCheck.isCorrect
      ? 'Meaning kaafi kareeb hai! Neeche diye natural version se aapki line aur crisp ho jayegi.'
      : 'Meaning kareeb hai, bas grammar ki galtiyan fix kar lein toh sentence perfect ho jayega.';
  }

  return {
    hinglishIntent: hinglishIntent.trim(),
    userEnglish: userEnglish.trim(),
    expectedEnglish: expected.primaryOutput,
    tones: expected.tones || {
      standard: expected.primaryOutput,
      casual: expected.primaryOutput,
      polite: expected.primaryOutput,
    },
    englishCheck,
    meaningMatchPercent,
    meaningVerdict,
    meaningFeedbackHinglish,
  };
}

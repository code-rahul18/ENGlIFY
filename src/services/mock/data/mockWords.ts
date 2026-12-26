import { WordItem } from '../../../types';

export const INITIAL_MOCK_WORDS: WordItem[] = [
  {
    id: 'w-1',
    word: 'Persistence',
    phoneticIpa: '/pərˈsɪs.təns/',
    partOfSpeech: 'noun',
    cefrLevel: 'B2',
    hindiMeaning: 'Determination, continuous effort',
    hindiPronunciation: 'Persistence',
    englishDefinition: 'The fact of continuing in an opinion or course of action in spite of difficulty or opposition.',
    examples: [
      {
        english: 'Her persistence in practicing English every day led to complete fluency.',
        hindi: 'Her daily dedication led to complete fluency.'
      },
      {
        english: 'Success requires both natural talent and relentless persistence.',
        hindi: 'Success requires talent and dedication.'
      }
    ],
    synonyms: ['determination', 'perseverance', 'tenacity', 'grit'],
    antonyms: ['hesitation', 'apathy', 'quitting'],
    tags: ['character', 'success', 'academic'],
    status: 'today_target',
    isSaved: true,
    isDifficult: false,
    isMastered: false,
  },
  {
    id: 'w-2',
    word: 'Eloquent',
    phoneticIpa: '/ˈel.ə.kwənt/',
    partOfSpeech: 'adjective',
    cefrLevel: 'C1',
    hindiMeaning: 'Articulate, persuasive speaker',
    hindiPronunciation: 'Eloquent',
    englishDefinition: 'Fluent or persuasive in speaking or writing clearly.',
    examples: [
      {
        english: 'He gave an eloquent speech that moved the entire audience.',
        hindi: 'He gave an articulate speech.'
      },
      {
        english: 'Her writing style is clear, precise, and remarkably eloquent.',
        hindi: 'Her writing is remarkably eloquent.'
      }
    ],
    synonyms: ['articulate', 'expressive', 'persuasive', 'fluent'],
    antonyms: ['inarticulate', 'hesitant', 'unclear'],
    tags: ['speaking', 'writing', 'professional'],
    status: 'today_target',
    isSaved: false,
    isDifficult: true,
    isMastered: false,
  },
  {
    id: 'w-3',
    word: 'Empathy',
    phoneticIpa: '/ˈem.pə.θi/',
    partOfSpeech: 'noun',
    cefrLevel: 'B1',
    hindiMeaning: 'Compassion, understanding others',
    hindiPronunciation: 'Empathy',
    englishDefinition: 'The ability to understand and share the feelings of another.',
    examples: [
      {
        english: 'Great leaders listen with deep empathy and patience.',
        hindi: 'Great leaders listen with deep empathy.'
      },
      {
        english: 'Showing empathy can immediately defuse a tense conversation.',
        hindi: 'Empathy can defuse a tense talk.'
      }
    ],
    synonyms: ['compassion', 'understanding', 'sensitivity'],
    antonyms: ['indifference', 'callousness', 'cruelty'],
    tags: ['emotions', 'daily-use', 'leadership'],
    status: 'today_target',
    isSaved: true,
    isDifficult: false,
    isMastered: true,
  },
  {
    id: 'w-4',
    word: 'Pragmatic',
    phoneticIpa: '/præɡˈmæt.ɪk/',
    partOfSpeech: 'adjective',
    cefrLevel: 'B2',
    hindiMeaning: 'Practical, realistic approach',
    hindiPronunciation: 'Pragmatic',
    englishDefinition: 'Dealing with things sensibly and realistically based on practical considerations.',
    examples: [
      {
        english: 'We need to take a pragmatic approach to solving this project issue.',
        hindi: 'A realistic approach is required.'
      },
      {
        english: 'A pragmatic decision is usually better than an idealistic wish.',
        hindi: 'Pragmatic decisions bring results.'
      }
    ],
    synonyms: ['practical', 'realistic', 'sensible', 'matter-of-fact'],
    antonyms: ['impractical', 'idealistic', 'unrealistic'],
    tags: ['business', 'decision-making'],
    status: 'today_target',
    isSaved: false,
    isDifficult: true,
    isMastered: false,
  },
  {
    id: 'w-5',
    word: 'Resilient',
    phoneticIpa: '/rɪˈzɪl.jənt/',
    partOfSpeech: 'adjective',
    cefrLevel: 'B2',
    hindiMeaning: 'Adaptable, quick to recover',
    hindiPronunciation: 'Resilient',
    englishDefinition: 'Able to withstand or recover quickly from difficult conditions.',
    examples: [
      {
        english: 'Children are often remarkably resilient when faced with changes.',
        hindi: 'They adapt quickly to change.'
      },
      {
        english: 'The company proved resilient despite economic challenges.',
        hindi: 'The company proved resilient.'
      }
    ],
    synonyms: ['tough', 'adaptable', 'buoyant', 'strong'],
    antonyms: ['fragile', 'vulnerable', 'weak'],
    tags: ['mindset', 'growth', 'personality'],
    status: 'today_target',
    isSaved: true,
    isDifficult: false,
    isMastered: false,
  },
  {
    id: 'w-6',
    word: 'Lucid',
    phoneticIpa: '/ˈluː.sɪd/',
    partOfSpeech: 'adjective',
    cefrLevel: 'C1',
    hindiMeaning: 'Clear, easily understood',
    hindiPronunciation: 'Lucid',
    englishDefinition: 'Expressed clearly; easy to understand without confusion.',
    examples: [
      {
        english: 'The teacher gave a lucid explanation of the complex theorem.',
        hindi: 'The explanation was remarkably clear.'
      }
    ],
    synonyms: ['clear', 'coherent', 'intelligible', 'transparent'],
    antonyms: ['confusing', 'vague', 'obscure'],
    tags: ['academic', 'communication'],
    status: 'today_target',
    isSaved: false,
    isDifficult: false,
    isMastered: false,
  },
  {
    id: 'w-7',
    word: 'Meticulous',
    phoneticIpa: '/məˈtɪk.jə.ləs/',
    partOfSpeech: 'adjective',
    cefrLevel: 'C1',
    hindiMeaning: 'Thorough, attentive to detail',
    hindiPronunciation: 'Meticulous',
    englishDefinition: 'Showing great attention to detail; very careful and precise.',
    examples: [
      {
        english: 'He was meticulous in his preparation for the job interview.',
        hindi: 'He was very thorough.'
      }
    ],
    synonyms: ['thorough', 'diligent', 'precise', 'scrupulous'],
    antonyms: ['careless', 'sloppy', 'negligent'],
    tags: ['work', 'quality', 'professional'],
    status: 'today_target',
    isSaved: true,
    isDifficult: true,
    isMastered: false,
  },
  {
    id: 'w-8',
    word: 'Candid',
    phoneticIpa: '/ˈkæn.dɪd/',
    partOfSpeech: 'adjective',
    cefrLevel: 'B2',
    hindiMeaning: 'Frank, outspoken, honest',
    hindiPronunciation: 'Candid',
    englishDefinition: 'Truthful and straightforward; frank in expressing thoughts.',
    examples: [
      {
        english: 'I appreciate your candid feedback on my presentation.',
        hindi: 'I appreciate your frank feedback.'
      }
    ],
    synonyms: ['frank', 'honest', 'forthright', 'sincere'],
    antonyms: ['deceitful', 'guarded', 'insincere'],
    tags: ['conversation', 'honesty', 'business'],
    status: 'today_target',
    isSaved: false,
    isDifficult: false,
    isMastered: false,
  },
  {
    id: 'w-9',
    word: 'Ambitious',
    phoneticIpa: '/æmˈbɪʃ.əs/',
    partOfSpeech: 'adjective',
    cefrLevel: 'B1',
    hindiMeaning: 'Determined to succeed',
    hindiPronunciation: 'Ambitious',
    englishDefinition: 'Having or showing a strong desire and determination to succeed.',
    examples: [
      {
        english: 'She is an ambitious professional who strives for leadership roles.',
        hindi: 'She is determined to lead.'
      }
    ],
    synonyms: ['aspiring', 'determined', 'driven', 'enterprising'],
    antonyms: ['unambitious', 'lazy', 'contented'],
    tags: ['goals', 'personality', 'motivation'],
    status: 'today_target',
    isSaved: true,
    isDifficult: false,
    isMastered: true,
  },
  {
    id: 'w-10',
    word: 'Versatile',
    phoneticIpa: '/ˈvɜː.sə.taɪl/',
    partOfSpeech: 'adjective',
    cefrLevel: 'B2',
    hindiMeaning: 'Adaptable to many tasks',
    hindiPronunciation: 'Versatile',
    englishDefinition: 'Able to adapt or be adapted to many different functions or activities.',
    examples: [
      {
        english: 'English is a versatile language used across international business.',
        hindi: 'English is adaptable globally.'
      }
    ],
    synonyms: ['adaptable', 'flexible', 'multitalented', 'all-around'],
    antonyms: ['inflexible', 'limited'],
    tags: ['career', 'skills', 'adjective'],
    status: 'today_target',
    isSaved: false,
    isDifficult: false,
    isMastered: false,
  }
];

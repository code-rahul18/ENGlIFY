import { GrammarTopic } from '../../../types';

export const INITIAL_MOCK_GRAMMAR: GrammarTopic[] = [
  {
    id: 'grammar-tenses-1',
    title: 'Present Continuous vs. Simple Present',
    hindiTitle: 'Present Continuous vs. Simple Present',
    category: 'tenses',
    cefrLevel: 'A2',
    overview: 'Learn when to talk about ongoing actions (happening right now) versus permanent truths or daily habits.',
    hindiOverview: 'Differentiate between ongoing activities and daily habits or timeless facts.',
    formula: {
      structure: 'Simple: [Subject] + [V1 / V1+s/es] | Continuous: [Subject] + [is/am/are] + [V-ing]',
      hindiStructure: 'Subject + Base Verb vs. Subject + Auxiliary + Verb-ing',
      usageNote: 'Never use continuous tense with stative verbs like "agree", "know", "love", or "understand".'
    },
    examples: [
      {
        english: 'I read the news every morning. (Daily Habit)',
        hindi: 'Recurring daily habit using Simple Present.',
        highlightedKeywords: ['read', 'habit']
      },
      {
        english: 'I am reading an interesting article right now. (Ongoing Action)',
        hindi: 'Action occurring right now using Present Continuous.',
        highlightedKeywords: ['am reading', 'right now']
      }
    ],
    commonMistakes: [
      {
        incorrect: 'I am having two brothers. ❌',
        correct: 'I have two brothers. ✔️',
        whyExplanation: '"Have" expressing possession or relationships is a stative verb and cannot be used in continuous form.',
        hindiExplanation: 'Expressing possession uses simple form "I have", not "I am having".'
      },
      {
        incorrect: 'I am agreeing with your point. ❌',
        correct: 'I agree with your point. ✔️',
        whyExplanation: '"Agree" is an opinion and mental state, not an action in progress.',
        hindiExplanation: '"Agree" is a state of mind, so say "I agree".'
      }
    ],
    exercises: [
      {
        id: 'ex-1',
        prompt: 'Look! The train _____ into the station right now.',
        options: ['is coming', 'comes', 'came', 'will come'],
        correctAnswer: 'is coming',
        explanation: '"Right now" indicates an action happening at the exact moment of speaking, requiring Present Continuous.',
        hindiExplanation: 'Ongoing action requires Present Continuous.'
      },
      {
        id: 'ex-2',
        prompt: 'Sunita _____ fresh coffee every single morning.',
        options: ['is making', 'makes', 'make', 'made'],
        correctAnswer: 'makes',
        explanation: 'Daily routines and recurring habits use the Simple Present tense with 3rd-person singular "-s".',
        hindiExplanation: 'Daily habits take Simple Present third-person -s form.'
      }
    ]
  },
  {
    id: 'grammar-modals-1',
    title: 'Modals of Politeness: Could vs. Can vs. Would',
    hindiTitle: 'Polite Modals: Could vs. Can vs. Would',
    category: 'modals',
    cefrLevel: 'B1',
    overview: 'Master polite requests and professional workplace etiquette.',
    hindiOverview: 'Learn how to form courteous, respectful requests in formal and informal situations.',
    formula: {
      structure: '[Modal] + [Subject] + [Base Verb (V1)] + [Object] ?',
      hindiStructure: 'Modal + Subject + Base Verb + Object ?',
      usageNote: '"Could you" and "Would you" sound far more polite and professional than direct commands.'
    },
    examples: [
      {
        english: 'Could you please share the report with me?',
        hindi: 'Courteous workplace request.',
        highlightedKeywords: ['Could you please', 'share']
      },
      {
        english: 'Would you mind turning down the volume slightly?',
        hindi: 'Polite inquiry asking for a favor.',
        highlightedKeywords: ['Would you mind', 'turning down']
      }
    ],
    commonMistakes: [
      {
        incorrect: 'Give me that file now. ❌',
        correct: 'Could you please pass me that file? ✔️',
        whyExplanation: 'Direct commands sound harsh in English conversations. Always soften requests with modals like "Could you".',
        hindiExplanation: 'Soften commands using polite modals.'
      }
    ],
    exercises: [
      {
        id: 'ex-m1',
        prompt: '_____ you please assist me with this presentation?',
        options: ['Could', 'Must', 'Shall', 'Should'],
        correctAnswer: 'Could',
        explanation: '"Could" is the universally accepted polite modal auxiliary for making requests.',
        hindiExplanation: 'Could is the preferred polite request auxiliary.'
      }
    ]
  },
  {
    id: 'grammar-prepositions-1',
    title: 'Prepositions of Time & Place: At, On, In',
    hindiTitle: 'Prepositions of Time & Place: At, On, In',
    category: 'prepositions',
    cefrLevel: 'A2',
    overview: 'The golden rule: from general/large (In) to specific/smaller (On) to precise point (At).',
    hindiOverview: 'Apply the pyramid rule for time and location precision.',
    formula: {
      structure: 'In: Months, Years, Cities | On: Days, Dates, Streets | At: Exact times, Addresses',
      hindiStructure: 'In: General | On: Specific days | At: Exact clock time',
      usageNote: 'Remember: At 5 PM, On Monday, In October, In London.'
    },
    examples: [
      {
        english: 'The train arrives at 9:30 AM on Tuesday.',
        hindi: 'Specific time and day.',
        highlightedKeywords: ['at 9:30 AM', 'on Tuesday']
      }
    ],
    commonMistakes: [
      {
        incorrect: 'I will meet you in Monday. ❌',
        correct: 'I will meet you on Monday. ✔️',
        whyExplanation: 'Days of the week always take the preposition "on", never "in".',
        hindiExplanation: 'Days of the week always take "on".'
      }
    ],
    exercises: [
      {
        id: 'ex-p1',
        prompt: 'Our company was founded _____ 2018.',
        options: ['in', 'on', 'at', 'by'],
        correctAnswer: 'in',
        explanation: 'Years and centuries always take the preposition "in".',
        hindiExplanation: 'Years take the preposition in.'
      }
    ]
  }
];

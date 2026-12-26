// ============================================================
// ENGLIFY – Complete 12 Tenses Learning Data
// Self-contained pedagogical content layer
// Designed for Indian learners (English with Hindi explanations)
// ============================================================

export type TenseCategory = 'present' | 'past' | 'future';
export type SentenceType = 'positive' | 'negative' | 'interrogative' | 'wh';

export interface SentenceExample {
  english: string;
  hindi: string;
  helpingVerb: string;
  mainVerb: string;
  explanation: string;
  whyStructure?: string;
  level: 'beginner' | 'intermediate' | 'advanced';
}

export interface TenseMistake {
  incorrect: string;
  correct: string;
  hindi: string;
  reason: string;
}

export interface ConversationLine {
  speaker: string;
  english: string;
  hindi: string;
}

export interface Conversation {
  context: string;
  contextHindi: string;
  lines: ConversationLine[];
}

export interface Exercise {
  id: string;
  type: 'fill_blank' | 'identify_tense' | 'correct_mistake' | 'translate' | 'convert' | 'sentence_builder';
  question: string;
  hindiQuestion?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  hindiExplanation: string;
  hint?: string;
  wordsPool?: string[]; // for sentence_builder
}

export interface TenseData {
  id: string;
  name: string;
  hindiName: string;
  category: TenseCategory;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  color: string;         // tailwind color prefix: 'brand' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
  colorHex: string;
  definition: string;
  hindiDefinition: string;
  whenToUse: string[];
  hindiWhenToUse: string[];
  formula: {
    positive: string;
    negative: string;
    interrogative: string;
    wh: string;
  };
  helpingVerbs: { verb: string; usage: string }[];
  verbForms: {
    v1: string; v1Example: string;
    v2: string; v2Example: string;
    v3: string; v3Example: string;
    ving: string; vingExample: string;
  };
  positives: SentenceExample[];
  negatives: SentenceExample[];
  interrogatives: SentenceExample[];
  whQuestions: SentenceExample[];
  commonMistakes: TenseMistake[];
  realLifeExamples: { situation: string; english: string; hindi: string }[];
  conversations: Conversation[];
  exercises: Exercise[];
  speakingPractice: { english: string; hindi: string }[];
  keySignalWords: string[];
  hindiKeySignalWords: string[];
}

// ─────────────────────────────────────────────
// 1. PRESENT SIMPLE
// ─────────────────────────────────────────────
const presentSimple: TenseData = {
  id: 'present-simple',
  name: 'Present Simple',
  hindiName: 'सामान्य वर्तमान काल (ता है, ती है, ते हैं)',
  category: 'present',
  cefrLevel: 'A1',
  color: 'brand',
  colorHex: '#4F46E5',
  definition: 'We use the Present Simple to talk about habits, regular routines, scientific facts, and permanent situations.',
  hindiDefinition: 'Present Simple का उपयोग हम आदतों (habits), रोज़ाना की दिनचर्या (routines), सार्वभौमिक सत्यों (universal facts) और स्थायी स्थितियों के बारे में बात करने के लिए करते हैं। हिंदी में इसके अंत में "ता है, ती है, ते हैं, ता हूँ" आता है।',
  whenToUse: [
    'Daily habits and routines (e.g., I drink coffee every morning.)',
    'Universal truths and scientific facts (e.g., The sun rises in the east.)',
    'Permanent or long-term situations (e.g., She works at a bank.)',
    'Timetables and fixed schedules (e.g., The train leaves at 9:00 PM.)',
    'Expressing likes, dislikes, thoughts, and feelings (e.g., I like Indian food.)'
  ],
  hindiWhenToUse: [
    'दैनिक आदतें और नियमित दिनचर्या (जैसे: मैं हर सुबह कॉफ़ी पीता हूँ।)',
    'सार्वभौमिक सत्य और वैज्ञानिक नियम (जैसे: सूरज पूर्व से निकलता है।)',
    'स्थायी या लंबे समय की स्थितियाँ (जैसे: वह बैंक में काम करती है।)',
    'समय सारिणी और निश्चित कार्यक्रम (जैसे: ट्रेन रात 9 बजे निकलती है।)',
    'पसंद, नापसंद, विचार और भावनाएँ व्यक्त करने के लिए (जैसे: मुझे भारतीय खाना पसंद है।)'
  ],
  formula: {
    positive: 'Subject + V1 (s/es for He/She/It/Singular) + Object',
    negative: 'Subject + do not / does not + V1 + Object',
    interrogative: 'Do / Does + Subject + V1 + Object ?',
    wh: 'WH Word + do / does + Subject + V1 + Object ?'
  },
  helpingVerbs: [
    { verb: 'Do', usage: 'Used with plural subjects and I/You: I, We, You, They, Plural Nouns' },
    { verb: 'Does', usage: 'Used with 3rd-person singular subjects: He, She, It, Singular Names (Rohan, Priya)' }
  ],
  verbForms: {
    v1: 'Base Form (play, work, go)',
    v1Example: 'play / plays',
    v2: 'Past (played, worked, went)',
    v2Example: 'played',
    v3: 'Past Participle (played, worked, gone)',
    v3Example: 'played',
    ving: 'Continuous (playing, working, going)',
    vingExample: 'playing'
  },
  positives: [
    {
      english: 'I wake up at 6 AM every day.',
      hindi: 'मैं रोज़ाना सुबह 6 बजे उठता हूँ।',
      helpingVerb: '',
      mainVerb: 'wake',
      explanation: 'With "I", use the base form V1 ("wake") without s/es.',
      whyStructure: '"I" is first-person singular, so the base verb V1 is used without any -s or -es suffix.',
      level: 'beginner'
    },
    {
      english: 'She manages customer relations for our Mumbai office.',
      hindi: 'वह हमारे मुंबई कार्यालय के लिए ग्राहक संबंध संभालती है।',
      helpingVerb: '',
      mainVerb: 'manages',
      explanation: '"She" is 3rd person singular, so "-s" is added: manage → manages.',
      whyStructure: 'Third-person singular subjects (He, She, It, Singular Noun) strictly require the verb to take -s or -es in affirmative statements.',
      level: 'intermediate'
    },
    {
      english: 'Our software automatically synchronizes database records across multiple cloud regions.',
      hindi: 'हमारा सॉफ़्टवेयर स्वचालित रूप से कई क्लाउड क्षेत्रों में डेटाबेस रिकॉर्ड को सिंक करता है।',
      helpingVerb: '',
      mainVerb: 'synchronizes',
      explanation: '"Our software" is a singular non-count noun subject; the verb takes "-s".',
      whyStructure: 'Abstract/uncountable technical singular subject demands V1+s to describe an ongoing automated capability.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'They do not drink tea in the evening.',
      hindi: 'वे शाम को चाय नहीं पीते हैं।',
      helpingVerb: 'do not',
      mainVerb: 'drink',
      explanation: '"They" is plural, so use "do not" (don\'t) followed by base verb "drink".',
      whyStructure: 'Plural subject "They" pairs with auxiliary "do not", followed strictly by base form V1.',
      level: 'beginner'
    },
    {
      english: 'He does not attend client meetings on Fridays.',
      hindi: 'वह शुक्रवार को क्लाइंट मीटिंग में उपस्थित नहीं होता है।',
      helpingVerb: 'does not',
      mainVerb: 'attend',
      explanation: 'With "He", use "does not" (doesn\'t). Note: "attend" does NOT take -s because "does" already has -es.',
      whyStructure: 'The auxiliary "does" carries the third-person inflection, so the main verb "attend" remains in base form V1.',
      level: 'intermediate'
    },
    {
      english: 'Senior management does not approve budget revisions without documented justification.',
      hindi: 'वरिष्ठ प्रबंधन बिना दस्तावेजी औचित्य के बजट संशोधनों को मंजूरी नहीं देता है।',
      helpingVerb: 'does not',
      mainVerb: 'approve',
      explanation: '"Senior management" acts as a collective singular entity taking "does not approve".',
      whyStructure: 'Formal organizational singular subject requires "does not + V1" for institutional policies.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Do you work from home on Mondays?',
      hindi: 'क्या आप सोमवार को घर से काम करते हैं?',
      helpingVerb: 'Do',
      mainVerb: 'work',
      explanation: 'Use "Do" at the beginning for questions with subject "you".',
      whyStructure: 'Subject-auxiliary inversion places "Do" before the subject "you" to formulate a yes/no question.',
      level: 'beginner'
    },
    {
      english: 'Does your manager review code before every deployment?',
      hindi: 'क्या आपका मैनेजर हर परिनियोजन (deployment) से पहले कोड की समीक्षा करता है?',
      helpingVerb: 'Does',
      mainVerb: 'review',
      explanation: '"Your manager" is 3rd person singular (He/She), so the question starts with "Does". Main verb stays "review".',
      whyStructure: '"Does" is inverted before singular subject "your manager", leaving the main verb in base form V1.',
      level: 'intermediate'
    },
    {
      english: 'Does this architecture meet the regulatory compliance standards of the banking sector?',
      hindi: 'क्या यह आर्किटेक्चर बैंकिंग क्षेत्र के विनियामक अनुपालन मानकों को पूरा करता है?',
      helpingVerb: 'Does',
      mainVerb: 'meet',
      explanation: '"This architecture" is a singular technical subject paired with "Does + meet".',
      whyStructure: 'Singular technical subject demands "Does" inversion for standard-testing questions.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'Where do you live in Delhi?',
      hindi: 'आप दिल्ली में कहाँ रहते हैं?',
      helpingVerb: 'do',
      mainVerb: 'live',
      explanation: 'Structure: WH word (Where) + do + subject (you) + base verb (live)?',
      whyStructure: 'WH question formula: Question Word + Auxiliary Verb (do) + Subject (you) + Base Verb (live).',
      level: 'beginner'
    },
    {
      english: 'Why does she want to switch her career path?',
      hindi: 'वह अपना करियर मार्ग क्यों बदलना चाहती है?',
      helpingVerb: 'does',
      mainVerb: 'want',
      explanation: 'WH word "Why" + does + "she" + base verb "want".',
      whyStructure: 'Third-person singular "she" takes auxiliary "does" placed directly after the interrogative pronoun "Why".',
      level: 'intermediate'
    },
    {
      english: 'How often does the engineering team conduct stress testing on the core microservices?',
      hindi: 'इंजीनियरिंग टीम कोर माइक्रोसर्विसेज पर कितनी बार स्ट्रेस टेस्टिंग करती है?',
      helpingVerb: 'does',
      mainVerb: 'conduct',
      explanation: '"How often" asks for frequency; "the engineering team" is singular taking "does conduct".',
      whyStructure: 'Compound frequency interrogative "How often" followed by singular auxiliary "does" and base verb "conduct".',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'He go to office by metro every morning.',
      correct: 'He goes to office by metro every morning.',
      hindi: 'He/She/It के साथ verb में s/es लगाना अनिवार्य है: go → goes।',
      reason: '3rd person singular subjects (He, She, It, Rohan) always take verb + -s/es in positive Present Simple sentences.'
    },
    {
      incorrect: 'She does not knows the password.',
      correct: 'She does not know the password.',
      hindi: 'जब "does" आ जाता है, तो मुख्य क्रिया से "s" हट जाता है: knows → know।',
      reason: 'Once the auxiliary "does" is used, the main verb must remain in its pure base form (V1).'
    },
    {
      incorrect: 'I am agree with your proposal.',
      correct: 'I agree with your proposal.',
      hindi: '"Agree" एक verb (क्रिया) है, adjective नहीं। इसलिए "I agree" बोलें, "I am agree" नहीं।',
      reason: '"Agree" is a main verb, not an adjective. Never use "am/is/are" with standard action or mental verbs in simple present.'
    },
    {
      incorrect: 'Where you work right now?',
      correct: 'Where do you work?',
      hindi: 'WH-सवाल बनाते समय subject से पहले helping verb "do" लगाना अनिवार्य है।',
      reason: 'In English questions, the auxiliary verb (do/does) must come immediately before the subject.'
    }
  ],
  realLifeExamples: [
    { situation: 'Daily Routine', english: 'I take the metro to work at 8:30 AM every morning.', hindi: 'मैं रोज़ सुबह 8:30 बजे काम के लिए मेट्रो लेता हूँ।' },
    { situation: 'Office Communication', english: 'Our team delivers progress reports every Friday afternoon.', hindi: 'हमारी टीम हर शुक्रवार दोपहर को प्रगति रिपोर्ट देती है।' },
    { situation: 'Client Meeting', english: 'Our platform processes payments in over 30 global currencies.', hindi: 'हमारा प्लेटफ़ॉर्म 30 से अधिक वैश्विक मुद्राओं में भुगतान संसाधित करता है।' },
    { situation: 'Talking with Friends', english: 'Rohan loves playing badminton on weekends.', hindi: 'रोहन को सप्ताहांत पर बैडमिंटन खेलना बहुत पसंद है।' }
  ],
  conversations: [
    {
      context: 'Office Standup / Daily Work Discussion',
      contextHindi: 'दैनिक कार्यालय बैठक (Daily Standup Meeting)',
      lines: [
        { speaker: 'Pooja', english: 'Good morning, Rahul! What time do you usually start your shift?', hindi: 'शुभ प्रभात, राहुल! आप आम तौर पर किस समय अपनी शिफ्ट शुरू करते हैं?' },
        { speaker: 'Rahul', english: 'I usually log in at 9:30 AM and check high-priority client emails first.', hindi: 'मैं आमतौर पर सुबह 9:30 बजे लॉग इन करता हूँ और सबसे पहले हाई-प्रायोरिटी क्लाइंट ईमेल देखता हूँ।' },
        { speaker: 'Pooja', english: 'Does your team leader assign tasks daily, or do you manage your own backlog?', hindi: 'क्या आपका टीम लीडर रोज़ाना काम सौंपता है, या आप अपना बैकलॉग खुद प्रबंधित करते हैं?' },
        { speaker: 'Rahul', english: 'We prioritize our own tickets, but he reviews our blockers during the morning sync.', hindi: 'हम अपने टिकटों को खुद प्राथमिकता देते हैं, लेकिन वह सुबह की बैठक में हमारी समस्याओं की समीक्षा करते हैं।' }
      ]
    },
    {
      context: 'Casual Chat Between College Friends',
      contextHindi: 'कॉलेज के दोस्तों के बीच सामान्य बातचीत',
      lines: [
        { speaker: 'Amit', english: 'Hey Varun! Do you still go to the gym before classes?', hindi: 'अरे वरुण! क्या तुम अभी भी क्लास से पहले जिम जाते हो?' },
        { speaker: 'Varun', english: 'Yes, I wake up at 5:30 AM every day. It keeps me active throughout the afternoon.', hindi: 'हाँ, मैं रोज़ सुबह 5:30 बजे उठता हूँ। इससे मैं दोपहर भर तरोताज़ा रहता हूँ।' },
        { speaker: 'Amit', english: 'That sounds great! I never wake up before 8:00 AM on weekdays.', hindi: 'यह बहुत बढ़िया है! मैं तो हफ़्ते के दिनों में सुबह 8:00 बजे से पहले कभी नहीं उठता।' },
        { speaker: 'Varun', english: 'You should try it! A regular routine really improves focus.', hindi: 'तुम्हें यह आज़माना चाहिए! एक नियमित दिनचर्या वास्तव में ध्यान केंद्रित करने में मदद करती है।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'ps-e1',
      type: 'fill_blank',
      question: 'She _____ (teach) computer science at Delhi University.',
      hindiQuestion: 'वह दिल्ली विश्वविद्यालय में कंप्यूटर विज्ञान पढ़ाती है।',
      options: ['teach', 'teaches', 'is teach', 'teaching'],
      correctAnswer: 'teaches',
      explanation: '"She" is a 3rd-person singular subject. For verbs ending in -ch, add "-es" (teach → teaches).',
      hindiExplanation: '"She" एकवचन है और verb "teach" -ch पर समाप्त होती है, इसलिए इसमें "-es" जोड़ा जाता है: teaches।'
    },
    {
      id: 'ps-e2',
      type: 'translate',
      question: 'वे हर शुक्रवार को अपनी टीम के साथ बैठक करते हैं।',
      hindiQuestion: 'वे हर शुक्रवार को अपनी टीम के साथ बैठक करते हैं।',
      options: [
        'They meets with their team every Friday.',
        'They meet with their team every Friday.',
        'They are meeting with their team every Friday.',
        'They met with their team every Friday.'
      ],
      correctAnswer: 'They meet with their team every Friday.',
      explanation: 'Subject "They" takes base verb "meet" (no -s). Regular habit ("every Friday") requires Present Simple.',
      hindiExplanation: '"They" बहुवचन है, इसलिए base verb "meet" आएगा। नियमित आदत के लिए Present Simple सही है।'
    },
    {
      id: 'ps-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "He don\'t understands the company policy."',
      hindiQuestion: 'गलती पहचानें: "He don\'t understands the company policy."',
      options: [
        "He doesn't understands the company policy.",
        "He doesn't understand the company policy.",
        "He don't understand the company policy.",
        "He isn't understand the company policy."
      ],
      correctAnswer: "He doesn't understand the company policy.",
      explanation: 'Subject "He" requires the auxiliary "does not" (doesn\'t). After "does not", the verb reverts to base form "understand" (no -s).',
      hindiExplanation: '"He" के साथ "doesn\'t" आता है, और इसके बाद मुख्य क्रिया हमेशा base form ("understand") में रहती है।'
    },
    {
      id: 'ps-e4',
      type: 'identify_tense',
      question: 'Which tense is used in this sentence: "Water freezes at zero degrees Celsius."',
      hindiQuestion: 'इस वाक्य में कौन सा काल है: "Water freezes at zero degrees Celsius."',
      options: ['Present Continuous', 'Present Simple', 'Past Simple', 'Future Simple'],
      correctAnswer: 'Present Simple',
      explanation: 'Universal scientific facts are permanently expressed in the Present Simple tense using V1+s/es.',
      hindiExplanation: 'सार्वभौमिक वैज्ञानिक सत्य हमेशा Present Simple में V1+s/es के साथ लिखे जाते हैं।'
    },
    {
      id: 'ps-e5',
      type: 'sentence_builder',
      question: 'Arrange the words to form a correct sentence: "Rohan goes to the gym every morning."',
      hindiQuestion: 'शब्दों को सही क्रम में लगाएं: रोहन हर सुबह जिम जाता है।',
      wordsPool: ['Rohan', 'goes', 'to the gym', 'every morning', 'go', 'went', 'is going'],
      correctAnswer: 'Rohan goes to the gym every morning.',
      explanation: 'Subject (Rohan) + V1+s (goes) + Prepositional phrase (to the gym) + Time marker (every morning).',
      hindiExplanation: 'Subject (Rohan) + Verb+es (goes) + Object + Time expression (every morning).'
    },
    {
      id: 'ps-e6',
      type: 'convert',
      question: 'Convert this positive sentence into a negative sentence: "She likes spicy food."',
      hindiQuestion: 'इस सकारात्मक वाक्य को नकारात्मक में बदलें: "She likes spicy food."',
      options: [
        "She doesn't likes spicy food.",
        "She doesn't like spicy food.",
        "She don't like spicy food.",
        "She isn't like spicy food."
      ],
      correctAnswer: "She doesn't like spicy food.",
      explanation: 'To negate a Present Simple sentence with subject "She", use "does not" + base verb "like" (drop the -s).',
      hindiExplanation: '"She" के नकारात्मक वाक्य में "doesn\'t" लगता है और verb से "s" हटकर base form "like" बन जाती है।'
    }
  ],
  speakingPractice: [
    { english: 'What time do you usually start work in the morning?', hindi: 'आप सुबह आम तौर पर किस समय काम शुरू करते हैं?' },
    { english: 'She speaks three languages with complete fluency.', hindi: 'वह पूरी धाराप्रवाहता के साथ तीन भाषाएँ बोलती है।' },
    { english: 'Our engineering team holds standup meetings every day.', hindi: 'हमारी इंजीनियरिंग टीम हर रोज़ स्टैंडअप मीटिंग करती है।' },
    { english: 'Do you prefer working from an office or remotely?', hindi: 'क्या आप ऑफिस से काम करना पसंद करते हैं या रिमोटली?' },
    { english: 'The train to Bangalore departs promptly at 6:00 AM.', hindi: 'बैंगलोर जाने वाली ट्रेन ठीक सुबह 6:00 बजे रवाना होती है।' }
  ],
  keySignalWords: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'every day', 'every week', 'on Mondays', 'normally', 'regularly'],
  hindiKeySignalWords: ['हमेशा', 'आमतौर पर', 'अक्सर', 'कभी-कभी', 'शायद ही कभी', 'कभी नहीं', 'हर रोज़', 'हर हफ्ते', 'सोमवार को', 'नियमित रूप से']
};

// ─────────────────────────────────────────────
// 2. PRESENT CONTINUOUS
// ─────────────────────────────────────────────
const presentContinuous: TenseData = {
  id: 'present-continuous',
  name: 'Present Continuous',
  hindiName: 'अपूर्ण वर्तमान काल (रहा है, रही है, रहे हैं)',
  category: 'present',
  cefrLevel: 'A1',
  color: 'emerald',
  colorHex: '#059669',
  definition: 'We use the Present Continuous to talk about actions happening right now at the time of speaking, temporary situations, or confirmed future arrangements.',
  hindiDefinition: 'Present Continuous का उपयोग उन कार्यों के लिए किया जाता है जो बोलते समय अभी जारी हैं, अस्थायी स्थितियों (temporary situations) के लिए, या भविष्य की निश्चित योजनाओं के लिए। हिंदी में इसके अंत में "रहा है, रही है, रहे हैं, रहा हूँ" आता है।',
  whenToUse: [
    'Actions happening right now at this exact moment (e.g., I am writing an email.)',
    'Temporary situations in progress around now (e.g., He is staying with his cousin this month.)',
    'Gradual changes and developing trends (e.g., The climate is getting warmer.)',
    'Fixed, confirmed arrangements in the near future (e.g., We are meeting the client tomorrow at 11 AM.)',
    'Repeated habits that cause annoyance (with "always") (e.g., You are always interrupting me!)'
  ],
  hindiWhenToUse: [
    'बोलते समय ठीक उसी पल हो रहे काम (जैसे: मैं ईमेल लिख रहा हूँ।)',
    'आजकल चल रही अस्थायी स्थितियाँ (जैसे: वह इस महीने अपने चचेरे भाई के साथ रह रहा है।)',
    'धीमी प्रगति या बदलते रुझान (जैसे: मौसम गर्म होता जा रहा है।)',
    'निकट भविष्य के तयशुदा कार्यक्रम (जैसे: हम कल सुबह 11 बजे क्लाइंट से मिल रहे हैं।)',
    'झुंझलाहट पैदा करने वाली बार-बार की आदतें (जैसे: तुम हमेशा बीच में टोकते रहते हो!)'
  ],
  formula: {
    positive: 'Subject + is / am / are + V-ing + Object',
    negative: 'Subject + is / am / are + not + V-ing + Object',
    interrogative: 'Is / Am / Are + Subject + V-ing + Object ?',
    wh: 'WH Word + is / am / are + Subject + V-ing + Object ?'
  },
  helpingVerbs: [
    { verb: 'Am', usage: 'Used strictly with subject "I" (I am working)' },
    { verb: 'Is', usage: 'Used with 3rd-person singular: He, She, It, Rohan, The server' },
    { verb: 'Are', usage: 'Used with plural subjects and You: You, We, They, The developers' }
  ],
  verbForms: {
    v1: 'Base Form (work, study, write)',
    v1Example: 'work',
    v2: 'Past (worked, studied, wrote)',
    v2Example: 'worked',
    v3: 'Past Participle (worked, studied, written)',
    v3Example: 'worked',
    ving: 'Continuous (-ing form: working, studying, writing)',
    vingExample: 'working'
  },
  positives: [
    {
      english: 'I am preparing a presentation for the quarterly review.',
      hindi: 'मैं त्रैमासिक समीक्षा के लिए एक प्रस्तुति तैयार कर रहा हूँ।',
      helpingVerb: 'am',
      mainVerb: 'preparing',
      explanation: 'Subject "I" pairs with auxiliary "am" and the -ing verb form "preparing" (prepare drops final -e).',
      whyStructure: 'First-person singular "I" takes "am" to denote an action actively in progress at the current hour.',
      level: 'beginner'
    },
    {
      english: 'She is leading the digital transformation initiative across five departments.',
      hindi: 'वह पांच विभागों में डिजिटल ट्रांसफॉर्मेशन पहल का नेतृत्व कर रही है।',
      helpingVerb: 'is',
      mainVerb: 'leading',
      explanation: '"She" takes "is" followed by "leading" (lead + ing).',
      whyStructure: 'Third-person singular "She" + "is" + V-ing signifies an ongoing project leadership role.',
      level: 'intermediate'
    },
    {
      english: 'The infrastructure team is migrating mission-critical workloads to serverless containers.',
      hindi: 'इन्फ्रास्ट्रक्चर टीम मिशन-महत्वपूर्ण वर्कलोड को सर्वरलेस कंटेनरों में माइग्रेट कर रही है।',
      helpingVerb: 'is',
      mainVerb: 'migrating',
      explanation: 'Collective technical subject "The infrastructure team" takes singular auxiliary "is migrating".',
      whyStructure: 'Singular collective team entity + is + V-ing denotes an active engineering rollout.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'We are not attending the optional workshop today.',
      hindi: 'हम आज वैकल्पिक कार्यशाला में भाग नहीं ले रहे हैं।',
      helpingVerb: 'are not',
      mainVerb: 'attending',
      explanation: '"We" takes "are not" (aren\'t) + -ing form "attending".',
      whyStructure: 'Plural subject "We" combines with "are not" + V-ing to express negative current arrangement.',
      level: 'beginner'
    },
    {
      english: 'He is not cooperating with the internal compliance audit.',
      hindi: 'वह आंतरिक अनुपालन ऑडिट में सहयोग नहीं कर रहा है।',
      helpingVerb: 'is not',
      mainVerb: 'cooperating',
      explanation: '"He" takes "is not" (isn\'t) + V-ing "cooperating".',
      whyStructure: 'Singular subject "He" + "is not" indicates current negative stance during an ongoing investigation.',
      level: 'intermediate'
    },
    {
      english: 'The production servers are not accepting unauthenticated API requests.',
      hindi: 'प्रोडक्शन सर्वर बिना प्रमाणित एपीआई अनुरोधों को स्वीकार नहीं कर रहे हैं।',
      helpingVerb: 'are not',
      mainVerb: 'accepting',
      explanation: 'Plural technical noun "servers" requires "are not accepting".',
      whyStructure: 'Plural technical subject requires "are not + V-ing" to express active operational restriction.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Are you listening to the manager instructions?',
      hindi: 'क्या आप प्रबंधक के निर्देशों को सुन रहे हैं?',
      helpingVerb: 'Are',
      mainVerb: 'listening',
      explanation: 'Invert "Are" before subject "you" to form a present continuous yes/no question.',
      whyStructure: 'Inverted auxiliary "Are" before "you" checks current sensory attention in real time.',
      level: 'beginner'
    },
    {
      english: 'Is she working from the Pune branch this week?',
      hindi: 'क्या वह इस सप्ताह पुणे शाखा से काम कर रही है?',
      helpingVerb: 'Is',
      mainVerb: 'working',
      explanation: '"Is" inverted before "she" + V-ing "working" for a temporary situation.',
      whyStructure: 'Inverted "Is" asks about a temporary weekly arrangement rather than a permanent habit.',
      level: 'intermediate'
    },
    {
      english: 'Are the security analysts monitoring the network traffic for anomaly spikes?',
      hindi: 'क्या सुरक्षा विश्लेषक विसंगति स्पाइक्स के लिए नेटवर्क ट्रैफ़िक की निगरानी कर रहे हैं?',
      helpingVerb: 'Are',
      mainVerb: 'monitoring',
      explanation: 'Plural subject "the security analysts" takes inverted auxiliary "Are".',
      whyStructure: 'Inverted plural auxiliary "Are" introduces an inquiry regarding active surveillance operations.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'What are you doing right now?',
      hindi: 'आप अभी क्या कर रहे हैं?',
      helpingVerb: 'are',
      mainVerb: 'doing',
      explanation: 'WH word (What) + are + subject (you) + doing (V-ing)?',
      whyStructure: 'WH question structure: Question Word + Auxiliary (are) + Subject (you) + Continuous Verb (doing).',
      level: 'beginner'
    },
    {
      english: 'Why is the client requesting an immediate contract review?',
      hindi: 'क्लाइंट तत्काल अनुबंध समीक्षा का अनुरोध क्यों कर रहा है?',
      helpingVerb: 'is',
      mainVerb: 'requesting',
      explanation: 'WH word "Why" + is + "the client" + V-ing "requesting".',
      whyStructure: 'Reason-seeking WH question inverts singular auxiliary "is" before subject "the client".',
      level: 'intermediate'
    },
    {
      english: 'Which payment gateway are they integrating into the checkout pipeline?',
      hindi: 'वे चेकआउट पाइपलाइन में कौन सा पेमेंट गेटवे एकीकृत कर रहे हैं?',
      helpingVerb: 'are',
      mainVerb: 'integrating',
      explanation: 'Interrogative phrase "Which payment gateway" + are + they + integrating (V-ing).',
      whyStructure: 'Direct object interrogative phrase followed by inverted auxiliary "are" + subject + V-ing.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'I am knowing the answer very well.',
      correct: 'I know the answer very well.',
      hindi: '"Know" एक stative verb (मानसिक अवस्था) है, इसमें -ing नहीं लगाया जाता।',
      reason: 'Stative verbs expressing mental states, emotions, or possession (know, understand, believe, love, own) are NOT used in continuous tenses.'
    },
    {
      incorrect: 'Look! The bus come.',
      correct: 'Look! The bus is coming.',
      hindi: 'जब "Look!" या "Listen!" जैसा संकेत शब्द आए, तो काम अभी हो रहा है: is coming।',
      reason: 'Signal words like "Look!" or "Listen!" draw attention to an action currently unfolding in front of you, demanding Present Continuous.'
    },
    {
      incorrect: 'She is having a car.',
      correct: 'She has a car.',
      hindi: 'स्वामित्व (possession) दर्शाने के लिए "have" में -ing नहीं लगता; केवल खाने/पीने के लिए (having lunch) लग सकता है।',
      reason: '"Have" expressing ownership is a stative verb. Only use "having" when it means consuming (having lunch) or experiencing (having fun).'
    },
    {
      incorrect: 'They working on the project.',
      correct: 'They are working on the project.',
      hindi: 'Continuous tense में helping verb (is/am/are) कभी न छोड़ें।',
      reason: 'A bare V-ing participle cannot form a grammatical sentence without its corresponding auxiliary verb (am/is/are).'
    }
  ],
  realLifeExamples: [
    { situation: 'Phone Call / Instant Status', english: 'I am driving right now, so I will call you back in twenty minutes.', hindi: 'मैं अभी गाड़ी चला रहा हूँ, इसलिए मैं आपको बीस मिनट में वापस कॉल करूँगा।' },
    { situation: 'Office Collaboration', english: 'Priya is updating the client presentation while Amit is analyzing user metrics.', hindi: 'प्रिया क्लाइंट प्रेजेंटेशन अपडेट कर रही है जबकि अमित यूज़र मेट्रिक्स का विश्लेषण कर रहा है।' },
    { situation: 'Client Meeting / Demonstration', english: 'We are currently displaying the live prototype on the shared screen.', hindi: 'हम वर्तमान में शेयर्ड स्क्रीन पर लाइव प्रोटोटाइप प्रदर्शित कर रहे हैं।' },
    { situation: 'Talking with Friends', english: 'Are you watching the cricket final, or are you studying for tomorrow\'s test?', hindi: 'क्या आप क्रिकेट फाइनल देख रहे हैं, या कल के टेस्ट के लिए पढ़ रहे हैं?' }
  ],
  conversations: [
    {
      context: 'Workplace Desk Discussion / Urgent Task',
      contextHindi: 'कार्यालय में ज़रूरी काम पर दो सहयोगियों की चर्चा',
      lines: [
        { speaker: 'Neha', english: 'Hi Deepak, are you working on the quarterly sales figures right now?', hindi: 'नमस्ते दीपक, क्या आप अभी त्रैमासिक बिक्री आंकड़ों पर काम कर रहे हैं?' },
        { speaker: 'Deepak', english: 'Yes, I am verifying the regional numbers because our director is reviewing them at 3 PM.', hindi: 'हाँ, मैं क्षेत्रीय आंकड़ों का सत्यापन कर रहा हूँ क्योंकि हमारे निदेशक दोपहर 3 बजे उनकी समीक्षा कर रहे हैं।' },
        { speaker: 'Neha', english: 'Is the finance team assisting you with the tax deductions column?', hindi: 'क्या वित्त टीम टैक्स कटौती कॉलम में आपकी सहायता कर रही है?' },
        { speaker: 'Deepak', english: 'Yes, Ananya is compiling the tax sheets right beside me.', hindi: 'हाँ, अनन्या ठीक मेरे पास बैठकर टैक्स शीट तैयार कर रही है।' }
      ]
    },
    {
      context: 'Friends Planning an Evening Out',
      contextHindi: 'शाम की योजना बनाते दो दोस्त',
      lines: [
        { speaker: 'Karan', english: 'Hey Simran! What are you doing this evening? Are you free after 6 PM?', hindi: 'अरे सिमरन! आज शाम तुम क्या कर रही हो? क्या तुम शाम 6 बजे के बाद फ्री हो?' },
        { speaker: 'Simran', english: 'I am shopping for my sister\'s birthday gift with my mother right now, but I am finishing soon.', hindi: 'मैं अभी अपनी माँ के साथ बहन के जन्मदिन के तोहफे की खरीदारी कर रही हूँ, लेकिन जल्द ही खत्म कर रही हूँ।' },
        { speaker: 'Karan', english: 'Great! We are grabbing coffee at Cyber Hub around 7:00 PM. Join us!', hindi: 'बहुत बढ़िया! हम शाम 7 बजे साइबर हब में कॉफ़ी पी रहे हैं। हमारे साथ शामिल हो जाओ!' },
        { speaker: 'Simran', english: 'Sounds wonderful! I am booking an Uber right away.', hindi: 'बहुत खूब! मैं अभी उबर बुक कर रही हूँ।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'pc-e1',
      type: 'fill_blank',
      question: 'Listen! The CEO _____ (address) the entire workforce in the main auditorium.',
      hindiQuestion: 'सुनो! सीईओ मुख्य सभागार में पूरे कर्मचारियों को संबोधित कर रहे हैं।',
      options: ['addresses', 'is addressing', 'addressed', 'addressing'],
      correctAnswer: 'is addressing',
      explanation: '"Listen!" signals an action occurring at the current moment; singular CEO requires "is addressing".',
      hindiExplanation: '"Listen!" वर्तमान में हो रही क्रिया का संकेत देता है; एकवचन CEO के साथ "is addressing" आएगा।'
    },
    {
      id: 'pc-e2',
      type: 'translate',
      question: 'हमारी तकनीकी टीम नए सुरक्षा फ़ीचर का परीक्षण कर रही है।',
      hindiQuestion: 'हमारी तकनीकी टीम नए सुरक्षा फ़ीचर का परीक्षण कर रही है।',
      options: [
        'Our technical team tests the new security feature.',
        'Our technical team is testing the new security feature.',
        'Our technical team has test the new security feature.',
        'Our technical team will test the new security feature.'
      ],
      correctAnswer: 'Our technical team is testing the new security feature.',
      explanation: '"परीक्षण कर रही है" indicates ongoing present activity; singular collective team takes "is testing".',
      hindiExplanation: '"परीक्षण कर रही है" वर्तमान में जारी काम है → is testing।'
    },
    {
      id: 'pc-e3',
      type: 'correct_mistake',
      question: 'Identify the grammatically correct sentence:',
      hindiQuestion: 'व्याकरण की दृष्टि से सही वाक्य चुनें:',
      options: [
        'I am understanding the complex architecture now.',
        'I understand the complex architecture now.',
        'I understands the complex architecture now.',
        'I am understand the complex architecture now.'
      ],
      correctAnswer: 'I understand the complex architecture now.',
      explanation: '"Understand" is a stative perception verb and cannot be used with -ing. Use Present Simple "I understand".',
      hindiExplanation: '"Understand" मानसिक अवस्था की क्रिया (stative verb) है, इसलिए "I understand" सही है, "I am understanding" अशुद्ध है।'
    },
    {
      id: 'pc-e4',
      type: 'identify_tense',
      question: 'Identify the tense and intent: "We are launching the beta version next Monday."',
      hindiQuestion: 'काल और आशय पहचानें: "We are launching the beta version next Monday."',
      options: [
        'Past Simple expressing completed past work',
        'Present Continuous expressing a planned future event',
        'Present Simple expressing a timeless scientific rule',
        'Future Perfect expressing completion before a deadline'
      ],
      correctAnswer: 'Present Continuous expressing a planned future event',
      explanation: 'Present Continuous (are launching) is frequently used for pre-scheduled, confirmed future arrangements.',
      hindiExplanation: 'Present Continuous का उपयोग निकट भविष्य की पूर्व-निश्चित योजनाओं (fixed future plans) को व्यक्त करने के लिए भी होता है।'
    },
    {
      id: 'pc-e5',
      type: 'sentence_builder',
      question: 'Build the sentence: "They are developing an AI powered chatbot."',
      hindiQuestion: 'वाक्य बनाएं: वे एक एआई-संचालित चैटबॉट विकसित कर रहे हैं।',
      wordsPool: ['They', 'are', 'developing', 'an AI powered', 'chatbot', 'is', 'develops', 'developed'],
      correctAnswer: 'They are developing an AI powered chatbot.',
      explanation: 'Subject (They) + Auxiliary (are) + V-ing (developing) + Object phrase (an AI powered chatbot).',
      hindiExplanation: 'Subject (They) + are + V-ing (developing) + Object।'
    },
    {
      id: 'pc-e6',
      type: 'convert',
      question: 'Convert this positive sentence into a question: "The engineer is debugging the server crash."',
      hindiQuestion: 'इस वाक्य को प्रश्नवाचक में बदलें: "The engineer is debugging the server crash."',
      options: [
        'Does the engineer debugging the server crash?',
        'Is the engineer debugging the server crash?',
        'Has the engineer debugged the server crash?',
        'Was the engineer debugging the server crash?'
      ],
      correctAnswer: 'Is the engineer debugging the server crash?',
      explanation: 'Move the auxiliary "Is" to the front of the subject "the engineer" to formulate the question.',
      hindiExplanation: 'Subject से पहले auxiliary "Is" लाकर प्रश्नवाचक वाक्य बनाया जाता है।'
    }
  ],
  speakingPractice: [
    { english: 'What exciting project are you currently working on?', hindi: 'आप वर्तमान में किस रोमांचक प्रोजेक्ट पर काम कर रहे हैं?' },
    { english: 'She is presenting the product roadmap to the executive board.', hindi: 'वह कार्यकारी बोर्ड को उत्पाद रोडमैप प्रस्तुत कर रही है।' },
    { english: 'Our cloud servers are operating at maximum capacity today.', hindi: 'हमारे क्लाउड सर्वर आज अधिकतम क्षमता पर काम कर रहे हैं।' },
    { english: 'Are you joining us for lunch at the cafeteria right now?', hindi: 'क्या आप अभी कैफेटेरिया में दोपहर के भोजन के लिए हमारे साथ आ रहे हैं?' },
    { english: 'The digital marketing team is testing several promotional campaigns.', hindi: 'डिजिटल मार्केटिंग टीम कई प्रचार अभियानों का परीक्षण कर रही है।' }
  ],
  keySignalWords: ['now', 'right now', 'at the moment', 'currently', 'these days', 'nowadays', 'Look!', 'Listen!', 'tonight', 'this week'],
  hindiKeySignalWords: ['अभी', 'इस समय', 'फिलहाल', 'वर्तमान में', 'इन दिनों', 'आजकल', 'देखो!', 'सुनो!', 'आज रात', 'इस हफ्ते']
};

// ─────────────────────────────────────────────
// 3. PRESENT PERFECT
// ─────────────────────────────────────────────
const presentPerfect: TenseData = {
  id: 'present-perfect',
  name: 'Present Perfect',
  hindiName: 'पूर्ण वर्तमान काल (चुका है, ली है, गया है)',
  category: 'present',
  cefrLevel: 'A2',
  color: 'amber',
  colorHex: '#D97706',
  definition: 'We use the Present Perfect to connect the past with the present. It describes completed actions that have strong relevance, impact, or results right now.',
  hindiDefinition: 'Present Perfect का उपयोग अतीत को वर्तमान से जोड़ने के लिए किया जाता है। यह ऐसे पूरे हो चुके कार्यों को दर्शाता है जिनका प्रभाव, परिणाम या महत्व वर्तमान में बना हुआ है। हिंदी में अंत में "चुका है, चुकी है, चुके हैं, लिया है, दिया है, गया है" आता है।',
  whenToUse: [
    'Past completed actions with visible results in the present (e.g., I have lost my keys; I cannot enter.)',
    'Life experiences up to now, without mentioning a specific time (e.g., She has visited Japan twice.)',
    'Actions completed very recently (with "just") (e.g., We have just finished our lunch.)',
    'Unfinished time periods (with "today", "this month") (e.g., I have drunk three cups of coffee today.)',
    'Continuing actions from the past up to now with stative verbs (e.g., I have known him for ten years.)'
  ],
  hindiWhenToUse: [
    'भूतकाल में पूरा हुआ काम जिसका असर वर्तमान में मौजूद है (जैसे: मैंने चाबियां खो दी हैं; मैं अंदर नहीं जा सकता।)',
    'जीवन के अनुभव, बिना किसी निश्चित समय का उल्लेख किए (जैसे: वह दो बार जापान जा चुकी है।)',
    'अभी-अभी पूरा हुआ कार्य ("just" के साथ) (जैसे: हमने अभी-अभी दोपहर का भोजन किया है।)',
    'अपूर्ण समय अवधि (जैसे: मैंने आज तीन कप कॉफ़ी पी है - दिन अभी बाकी है।)',
    'भूतकाल से शुरू होकर वर्तमान तक जारी स्थिति (जैसे: मैं उसे दस साल से जानता हूँ।)'
  ],
  formula: {
    positive: 'Subject + have / has + V3 (Past Participle) + Object',
    negative: 'Subject + have / has + not + V3 + Object',
    interrogative: 'Have / Has + Subject + V3 + Object ?',
    wh: 'WH Word + have / has + Subject + V3 + Object ?'
  },
  helpingVerbs: [
    { verb: 'Have', usage: 'Used with plural subjects and I/You: I, We, You, They, The clients' },
    { verb: 'Has', usage: 'Used with 3rd-person singular: He, She, It, Rohan, The company' }
  ],
  verbForms: {
    v1: 'Base Form (see, finish, write)',
    v1Example: 'see',
    v2: 'Past (saw, finished, wrote)',
    v2Example: 'saw',
    v3: 'Past Participle (seen, finished, written)',
    v3Example: 'seen',
    ving: 'Continuous (seeing, finishing, writing)',
    vingExample: 'seeing'
  },
  positives: [
    {
      english: 'I have submitted the quarterly compliance report.',
      hindi: 'मैंने त्रैमासिक अनुपालन रिपोर्ट जमा कर दी है।',
      helpingVerb: 'have',
      mainVerb: 'submitted',
      explanation: 'Subject "I" pairs with auxiliary "have" + V3 "submitted". The report is now with the auditor.',
      whyStructure: 'First-person singular "I" takes "have" followed by past participle V3 to indicate an officially delivered submission.',
      level: 'beginner'
    },
    {
      english: 'She has negotiated a significant price discount with the cloud provider.',
      hindi: 'उसने क्लाउड प्रदाता के साथ एक महत्वपूर्ण मूल्य छूट पर बातचीत कर ली है।',
      helpingVerb: 'has',
      mainVerb: 'negotiated',
      explanation: '"She" is 3rd-person singular taking "has" + V3 "negotiated". The discount is active right now.',
      whyStructure: 'Third-person singular "She" + "has" + V3 links the finished negotiation directly to current cost savings.',
      level: 'intermediate'
    },
    {
      english: 'Our organization has successfully migrated all distributed data pipelines to the unified lakehouse.',
      hindi: 'हमारे संगठन ने सभी वितरित डेटा पाइपलाइनों को एकीकृत लेकहाउस में सफलतापूर्वक माइग्रेट कर लिया है।',
      helpingVerb: 'has',
      mainVerb: 'migrated',
      explanation: 'Singular institutional subject "Our organization" takes "has migrated" with adverb "successfully" intervening.',
      whyStructure: 'Institutional singular noun + has + V3 showcases a milestone whose technical benefits are operative today.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'We have not received the signed agreement yet.',
      hindi: 'हमें अभी तक हस्ताक्षरित समझौता प्राप्त नहीं हुआ है।',
      helpingVerb: 'have not',
      mainVerb: 'received',
      explanation: 'Plural subject "We" takes "have not" (haven\'t) + V3 "received" paired with signal word "yet".',
      whyStructure: '"We" + "have not" + V3 expresses an expected action that remains incomplete up to this moment.',
      level: 'beginner'
    },
    {
      english: 'The development team has not resolved the critical authentication vulnerability.',
      hindi: 'डेवलपमेंट टीम ने गंभीर प्रमाणीकरण भेद्यता (vulnerability) का समाधान नहीं किया है।',
      helpingVerb: 'has not',
      mainVerb: 'resolved',
      explanation: 'Singular collective subject "The development team" takes "has not resolved". The bug is still open.',
      whyStructure: 'Singular collective noun + has not + V3 emphasizes an unresolved bug posing an ongoing threat.',
      level: 'intermediate'
    },
    {
      english: 'Regulatory authorities have not released explicit compliance directives regarding decentralized identity protocols.',
      hindi: 'नियामक प्राधिकरणों ने विकेंद्रीकृत पहचान प्रोटोकॉल के संबंध में स्पष्ट अनुपालन निर्देश जारी नहीं किए हैं।',
      helpingVerb: 'have not',
      mainVerb: 'released',
      explanation: 'Plural institutional subject "authorities" takes "have not released".',
      whyStructure: 'Plural authority noun + have not + V3 highlights an ongoing vacuum in regulatory clarity.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Have you verified the account balance in the portal?',
      hindi: 'क्या आपने पोर्टल में खाता शेष (balance) सत्यापित कर लिया है?',
      helpingVerb: 'Have',
      mainVerb: 'verified',
      explanation: 'Invert "Have" before "you" + V3 "verified" to ask if a required check is completed.',
      whyStructure: 'Inverted auxiliary "Have" before "you" requests confirmation of a past verification task.',
      level: 'beginner'
    },
    {
      english: 'Has the lead architect finalized the database schema for the new module?',
      hindi: 'क्या मुख्य वास्तुकार (lead architect) ने नए मॉड्यूल के लिए डेटाबेस स्कीमा को अंतिम रूप दे दिया है?',
      helpingVerb: 'Has',
      mainVerb: 'finalized',
      explanation: '"The lead architect" is singular, so question inverts "Has" + V3 "finalized".',
      whyStructure: 'Singular subject demands inverted "Has" + V3 to assess milestone readiness.',
      level: 'intermediate'
    },
    {
      english: 'Have the external security auditors identified any high-severity CVEs in the codebase?',
      hindi: 'क्या बाहरी सुरक्षा लेखा परीक्षकों ने कोडबेस में किसी उच्च-गंभीरता वाले CVEs की पहचान की है?',
      helpingVerb: 'Have',
      mainVerb: 'identified',
      explanation: 'Plural subject "auditors" takes inverted auxiliary "Have" + V3 "identified".',
      whyStructure: 'Inverted plural auxiliary "Have" investigates audit findings relevant to current production risk.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'Where have you parked your motorcycle?',
      hindi: 'आपने अपनी मोटरसाइकिल कहाँ खड़ी की है?',
      helpingVerb: 'have',
      mainVerb: 'parked',
      explanation: 'WH word (Where) + have + subject (you) + parked (V3)?',
      whyStructure: 'Spatial WH query inverts auxiliary "have" before subject "you" to locate an object parked in the past.',
      level: 'beginner'
    },
    {
      english: 'Why has she rejected the initial counteroffer from the vendor?',
      hindi: 'उसने विक्रेता से मिले शुरुआती जवाबी प्रस्ताव को क्यों अस्वीकार कर दिया है?',
      helpingVerb: 'has',
      mainVerb: 'rejected',
      explanation: 'WH word "Why" + has + singular "she" + V3 "rejected".',
      whyStructure: 'Causal WH question requires singular auxiliary "has" directly preceding subject "she".',
      level: 'intermediate'
    },
    {
      english: 'How many microservices have the engineers refactored during this sprint?',
      hindi: 'इंजीनियरों ने इस स्प्रिंट के दौरान कितने माइक्रोसर्विसेज को रीफैक्टर किया है?',
      helpingVerb: 'have',
      mainVerb: 'refactored',
      explanation: 'Quantifier phrase "How many microservices" + have + plural "engineers" + V3 "refactored".',
      whyStructure: 'Quantitative WH phrase acts as object followed by inverted "have" + plural subject + V3.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'I have seen him yesterday.',
      correct: 'I saw him yesterday.',
      hindi: 'जब निश्चित बीता हुआ समय (yesterday, last week, in 2020) दिया हो, तो Past Simple (V2) लगाते हैं, Present Perfect नहीं।',
      reason: 'Specific past time markers (yesterday, ago, last month, in 2018) require the Past Simple. Never use Present Perfect with definite past time expressions.'
    },
    {
      incorrect: 'She has wrote three letters.',
      correct: 'She has written three letters.',
      hindi: 'Have/has के बाद हमेशा क्रिया का तीसरा रूप (V3 - written) आता है, V2 (wrote) नहीं।',
      reason: 'The auxiliary have/has must always be followed by the past participle (V3), never the simple past form (V2).'
    },
    {
      incorrect: 'I have worked here since five years.',
      correct: 'I have worked here for five years.',
      hindi: 'समय की अवधि (duration: 5 years, 3 hours) के लिए "for" आता है; निश्चित शुरुआती बिंदु (2019, Monday) के लिए "since" आता है।',
      reason: 'Use "for" with periods/durations of time (5 years, 10 days). Use "since" only with starting points (since 2018, since Monday).'
    },
    {
      incorrect: 'Did you have ever been to London?',
      correct: 'Have you ever been to London?',
      hindi: 'जीवन के अनुभवों के बारे में पूछने के लिए "Have you ever + V3" का उपयोग करते हैं।',
      reason: 'Inquiries about lifetime experiences are formulated with "Have you ever + V3", not with "Did".'
    }
  ],
  realLifeExamples: [
    { situation: 'Office Status Update', english: 'We have already closed the customer support ticket.', hindi: 'हमने ग्राहक सहायता टिकट पहले ही बंद कर दिया है।' },
    { situation: 'Job Interview / Experience', english: 'I have managed agile development teams for more than seven years.', hindi: 'मैंने सात से अधिक वर्षों तक एजाइल डेवलपमेंट टीमों का प्रबंधन किया है।' },
    { situation: 'Travel / Life Experience', english: 'She has visited several European corporate headquarters.', hindi: 'वह कई यूरोपीय कॉर्पोरेट मुख्यालयों का दौरा कर चुकी है।' },
    { situation: 'Everyday Household', english: 'I have just ordered groceries through the instant delivery app.', hindi: 'मैंने अभी-अभी त्वरित डिलीवरी ऐप के माध्यम से किराने का सामान मंगवाया है।' }
  ],
  conversations: [
    {
      context: 'Project Management / Milestone Check',
      contextHindi: 'प्रोजेक्ट मैनेजर और तकनीकी लीड के बीच कार्य समीक्षा',
      lines: [
        { speaker: 'Manish', english: 'Good afternoon, Sanya! Have you finalized the database backup strategy yet?', hindi: 'शुभ दोपहर, सान्या! क्या आपने अभी तक डेटाबेस बैकअप रणनीति को अंतिम रूप दे दिया है?' },
        { speaker: 'Sanya', english: 'Yes, Manish. I have already verified the automated snapshot policies with our cloud architect.', hindi: 'हाँ, मनीष। मैंने हमारे क्लाउड आर्किटेक्ट के साथ स्वचालित स्नैपशॉट नीतियों का पहले ही सत्यापन कर लिया है।' },
        { speaker: 'Manish', english: 'Excellent! Has the security team approved the encryption keys?', hindi: 'शानदार! क्या सुरक्षा टीम ने एन्क्रिप्शन कुंजियों को मंज़ूरी दे दी है?' },
        { speaker: 'Sanya', english: 'They have just sent their sign-off via email five minutes ago.', hindi: 'उन्होंने अभी-अभी पांच मिनट पहले ईमेल के माध्यम से अपनी मंज़ूरी भेज दी है।' }
      ]
    },
    {
      context: 'Two Friends Discussing a Trip',
      contextHindi: 'छुट्टियों की यात्रा पर दो दोस्तों की बातचीत',
      lines: [
        { speaker: 'Rohit', english: 'Have you ever visited Goa during the monsoon season, Aman?', hindi: 'अमन, क्या तुम कभी मानसून के मौसम में गोवा गए हो?' },
        { speaker: 'Aman', english: 'No, I have never experienced Goa in the rain, but my cousins have recommended it many times.', hindi: 'नहीं, मैंने बारिश में कभी गोवा का अनुभव नहीं किया है, लेकिन मेरे कज़िन्स ने कई बार इसकी सिफारिश की है।' },
        { speaker: 'Rohit', english: 'I have already booked train tickets for next weekend! You should join us.', hindi: 'मैंने अगले सप्ताहांत के लिए पहले ही ट्रेन के टिकट बुक कर लिए हैं! तुम्हें हमारे साथ चलना चाहिए।' },
        { speaker: 'Aman', english: 'That sounds thrilling! I have just checked my leave balance, and I have two spare days available.', hindi: 'यह बहुत रोमांचक लग रहा है! मैंने अभी-अभी अपनी छुट्टी का बैलेंस चेक किया है, और मेरे पास दो दिन बचे हैं।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'pp-e1',
      type: 'fill_blank',
      question: 'Our engineering lead _____ (already/merge) the pull request into the main branch.',
      hindiQuestion: 'हमारे इंजीनियरिंग लीड ने पुल रिक्वेस्ट को मुख्य शाखा में पहले ही मर्ज कर दिया है।',
      options: ['has already merged', 'have already merged', 'already merged', 'is already merging'],
      correctAnswer: 'has already merged',
      explanation: '"Our engineering lead" is 3rd-person singular, so use "has + already + V3 (merged)".',
      hindiExplanation: '"Our engineering lead" एकवचन है, इसलिए "has already merged" का उपयोग होगा।'
    },
    {
      id: 'pp-e2',
      type: 'translate',
      question: 'क्या आपने कभी किसी अंतरराष्ट्रीय सम्मेलन में भाषण दिया है?',
      hindiQuestion: 'क्या आपने कभी किसी अंतरराष्ट्रीय सम्मेलन में भाषण दिया है?',
      options: [
        'Did you ever deliver a speech at an international conference?',
        'Have you ever delivered a speech at an international conference?',
        'Were you ever delivering a speech at an international conference?',
        'Had you ever delivered a speech at an international conference?'
      ],
      correctAnswer: 'Have you ever delivered a speech at an international conference?',
      explanation: 'Inquiring about life experience without a specific past timestamp requires "Have you ever + V3".',
      hindiExplanation: 'जीवन के अनुभवों के लिए "Have you ever + V3 (delivered)" सही संरचना है।'
    },
    {
      id: 'pp-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "The finance team has not sent the invoice yesterday."',
      hindiQuestion: 'सही वाक्य पहचानें: "The finance team has not sent the invoice yesterday."',
      options: [
        'The finance team did not send the invoice yesterday.',
        'The finance team has not send the invoice yesterday.',
        'The finance team does not sent the invoice yesterday.',
        'The finance team have not sent the invoice yesterday.'
      ],
      correctAnswer: 'The finance team did not send the invoice yesterday.',
      explanation: 'The specific past time indicator "yesterday" demands Past Simple ("did not send"), not Present Perfect.',
      hindiExplanation: '"Yesterday" बीता हुआ निश्चित समय है, इसलिए Past Simple "did not send" लगेगा, has not sent नहीं।'
    },
    {
      id: 'pp-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "She has lived in Bengaluru since 2018."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "She has lived in Bengaluru since 2018."',
      options: ['Past Simple', 'Present Perfect', 'Past Continuous', 'Present Continuous'],
      correctAnswer: 'Present Perfect',
      explanation: '"has + V3 (lived)" with starting point "since 2018" exemplifies the Present Perfect tense for a state lasting into the present.',
      hindiExplanation: '"has + V3 (lived)" और "since 2018" मिलकर Present Perfect tense बनाते हैं।'
    },
    {
      id: 'pp-e5',
      type: 'sentence_builder',
      question: 'Construct the sentence: "We have just released the security update."',
      hindiQuestion: 'वाक्य बनाएं: हमने अभी-अभी सुरक्षा अपडेट जारी किया है।',
      wordsPool: ['We', 'have', 'just', 'released', 'the security update', 'has', 'releasing', 'release'],
      correctAnswer: 'We have just released the security update.',
      explanation: 'Subject (We) + have + just + V3 (released) + Object (the security update).',
      hindiExplanation: 'We + have + just + V3 (released) + Object।'
    },
    {
      id: 'pp-e6',
      type: 'convert',
      question: 'Convert this positive sentence into a negative sentence with "yet": "I have received the OTP on my phone."',
      hindiQuestion: 'इस वाक्य को नकारात्मक रूप ("yet" के साथ) में बदलें: "I have received the OTP on my phone."',
      options: [
        'I have not received the OTP on my phone yet.',
        'I did not received the OTP on my phone yet.',
        'I has not received the OTP on my phone yet.',
        'I am not receiving the OTP on my phone yet.'
      ],
      correctAnswer: 'I have not received the OTP on my phone yet.',
      explanation: 'Negate by placing "not" after "have", keeping V3 "received", and placing "yet" at the clause end.',
      hindiExplanation: '"have" के बाद "not" लगाएं और वाक्य के अंत में "yet" (अभी तक) जोड़ें।'
    }
  ],
  speakingPractice: [
    { english: 'Have you completed the code review for the authentication service?', hindi: 'क्या आपने प्रमाणीकरण सेवा के लिए कोड समीक्षा पूरी कर ली है?' },
    { english: 'I have already forwarded the signed contract to the legal department.', hindi: 'मैंने हस्ताक्षरित अनुबंध पहले ही कानूनी विभाग को भेज दिया है।' },
    { english: 'She has gained extensive experience in cloud architecture.', hindi: 'उसने क्लाउड आर्किटेक्चर में व्यापक अनुभव प्राप्त किया है।' },
    { english: 'We have not encountered any major performance bottlenecks so far.', hindi: 'हमें अब तक किसी बड़ी प्रदर्शन बाधा का सामना नहीं करना पड़ा है।' },
    { english: 'The customer has just confirmed the delivery address via SMS.', hindi: 'ग्राहक ने अभी-अभी एसएमएस के माध्यम से डिलीवरी पते की पुष्टि की है।' }
  ],
  keySignalWords: ['already', 'just', 'yet', 'ever', 'never', 'so far', 'recently', 'lately', 'since', 'for', 'up to now'],
  hindiKeySignalWords: ['पहले ही', 'अभी-अभी', 'अभी तक (yet)', 'कभी (ever)', 'कभी नहीं (never)', 'अब तक', 'हाल ही में', 'शुरुआती समय से (since)', 'समय अवधि (for)']
};

// ─────────────────────────────────────────────
// 4. PRESENT PERFECT CONTINUOUS
// ─────────────────────────────────────────────
const presentPerfectContinuous: TenseData = {
  id: 'present-perfect-continuous',
  name: 'Present Perfect Continuous',
  hindiName: 'पूर्णापूर्ण वर्तमान काल (से ... रहा है/रही है/रहे हैं)',
  category: 'present',
  cefrLevel: 'B1',
  color: 'violet',
  colorHex: '#7C3AED',
  definition: 'We use the Present Perfect Continuous to emphasize the duration of an activity that started in the past and is still ongoing right now, or recently stopped with noticeable current results.',
  hindiDefinition: 'Present Perfect Continuous का उपयोग यह दर्शाने के लिए किया जाता है कि कोई काम भूतकाल में किसी निश्चित समय या अवधि से शुरू हुआ और वर्तमान में भी लगातार चल रहा है। इसमें हमेशा समय का संदर्भ (Since/For के साथ) दिया जाता है। हिंदी में: "से ... रहा है/रही है/रहे हैं"।',
  whenToUse: [
    'Actions that started in the past and are still continuing right now (e.g., She has been studying since 8 AM.)',
    'Emphasizing the duration or effort of an ongoing activity (with "for hours", "all day") (e.g., I have been working on this bug all morning.)',
    'Actions that recently finished but whose physical/observable consequences are visible now (e.g., You look exhausted; have you been running?)',
    'Temporary ongoing habits (e.g., I have been drinking green tea lately.)'
  ],
  hindiWhenToUse: [
    'अतीत में शुरू होकर वर्तमान में भी लगातार जारी कार्य (जैसे: वह सुबह 8 बजे से पढ़ाई कर रही है।)',
    'समय की लंबाई या मेहनत पर ज़ोर देना ("for" या "all day" के साथ) (जैसे: मैं सुबह से इस बग पर काम कर रहा हूँ।)',
    'हाल ही में समाप्त हुआ कार्य जिसके स्पष्ट परिणाम अभी दिख रहे हैं (जैसे: तुम थके हुए दिख रहे हो; क्या तुम दौड़ रहे थे?)',
    'हाल के दिनों में अपनाई गई अस्थायी आदतें (जैसे: मैं आजकल ग्रीन टी पी रहा हूँ।)'
  ],
  formula: {
    positive: 'Subject + have / has + been + V-ing + Object + since / for + Time',
    negative: 'Subject + have / has + not + been + V-ing + Object + since / for + Time',
    interrogative: 'Have / Has + Subject + been + V-ing + Object + since / for + Time ?',
    wh: 'WH Word + have / has + Subject + been + V-ing + since / for + Time ?'
  },
  helpingVerbs: [
    { verb: 'Have been', usage: 'Used with plural subjects and I/You: I, We, You, They, The developers' },
    { verb: 'Has been', usage: 'Used with 3rd-person singular: He, She, It, Rohan, The server' }
  ],
  verbForms: {
    v1: 'Base Form (study, run, wait)',
    v1Example: 'study',
    v2: 'Past (studied, ran, waited)',
    v2Example: 'studied',
    v3: 'Past Participle (studied, run, waited)',
    v3Example: 'studied',
    ving: 'Continuous (studying, running, waiting)',
    vingExample: 'studying'
  },
  positives: [
    {
      english: 'I have been learning full-stack development for six months.',
      hindi: 'मैं छह महीने से फुल-स्टैक डेवलपमेंट सीख रहा हूँ।',
      helpingVerb: 'have been',
      mainVerb: 'learning',
      explanation: '"I" pairs with "have been" + V-ing "learning" + "for six months" (duration).',
      whyStructure: 'First-person singular "I" + "have been" + V-ing links past commencement to current ongoing mastery over a 6-month duration.',
      level: 'beginner'
    },
    {
      english: 'She has been debugging the distributed tracing pipeline since 9:00 AM.',
      hindi: 'वह सुबह 9:00 बजे से डिस्ट्रीब्यूटेड ट्रेसिंग पाइपलाइन को डीबग कर रही है।',
      helpingVerb: 'has been',
      mainVerb: 'debugging',
      explanation: '"She" is 3rd-person singular taking "has been" + V-ing "debugging" + point in time "since 9:00 AM".',
      whyStructure: 'Third-person singular "She" + "has been" + V-ing emphasizes continuous troubleshooting from a fixed morning time marker.',
      level: 'intermediate'
    },
    {
      english: 'The data science team has been fine-tuning the open-weights language model for three consecutive weeks.',
      hindi: 'डेटा साइंस टीम लगातार तीन हफ़्तों से ओपन-वेट्स लैंग्वेज मॉडल को फाइन-ट्यून कर रही है।',
      helpingVerb: 'has been',
      mainVerb: 'fine-tuning',
      explanation: 'Singular collective team noun takes "has been fine-tuning" with duration "for three consecutive weeks".',
      whyStructure: 'Collective singular technical noun + has been + V-ing showcases persistent computational optimization over consecutive weeks.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'He has not been sleeping well for the past few days.',
      hindi: 'वह पिछले कुछ दिनों से ठीक से सो नहीं पा रहा है।',
      helpingVerb: 'has not been',
      mainVerb: 'sleeping',
      explanation: '"He" takes "has not been" (hasn\'t been) + V-ing "sleeping" + duration.',
      whyStructure: 'Singular subject "He" + "has not been" + V-ing indicates a continuing negative physiological condition.',
      level: 'beginner'
    },
    {
      english: 'We have not been receiving customer telemetry data since yesterday evening.',
      hindi: 'हमें कल शाम से ग्राहक टेलीमेट्री डेटा प्राप्त नहीं हो रहा है।',
      helpingVerb: 'have not been',
      mainVerb: 'receiving',
      explanation: '"We" takes "have not been" + V-ing "receiving" with starting point "since yesterday evening".',
      whyStructure: 'Plural subject "We" + "have not been" denotes an ongoing telemetry outage starting yesterday.',
      level: 'intermediate'
    },
    {
      english: 'The enterprise database cluster has not been replicating transactions accurately since the schema migration.',
      hindi: 'स्कीमा माइग्रेशन के बाद से एंटरप्राइज डेटाबेस क्लस्टर लेनदेन को सटीक रूप से दोहरा (replicate) नहीं कर रहा है।',
      helpingVerb: 'has not been',
      mainVerb: 'replicating',
      explanation: 'Singular noun "cluster" takes "has not been replicating" tied to a starting event "since the schema migration".',
      whyStructure: 'Singular technical subject + has not been + V-ing details an active data synchronization anomaly.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Have you been waiting here for a long time?',
      hindi: 'क्या आप यहाँ काफी देर से इंतज़ार कर रहे हैं?',
      helpingVerb: 'Have ... been',
      mainVerb: 'waiting',
      explanation: 'Invert "Have" before "you", followed by "been waiting" + duration "for a long time".',
      whyStructure: 'Inverted auxiliary "Have" checks the duration of the listener\'s ongoing wait.',
      level: 'beginner'
    },
    {
      english: 'Has she been managing client escalations all afternoon?',
      hindi: 'क्या वह पूरी दोपहर क्लाइंट शिकायतों (escalations) का प्रबंधन कर रही है?',
      helpingVerb: 'Has ... been',
      mainVerb: 'managing',
      explanation: '"Has" inverted before "she", followed by "been managing" + time span "all afternoon".',
      whyStructure: 'Singular inverted "Has" questions the sustained focus of a colleague throughout the afternoon.',
      level: 'intermediate'
    },
    {
      english: 'Have the site reliability engineers been monitoring latency thresholds since the traffic surge?',
      hindi: 'क्या साइट विश्वसनीयता इंजीनियर ट्रैफ़िक में वृद्धि के बाद से लेटेंसी थ्रेसहोल्ड की निगरानी कर रहे हैं?',
      helpingVerb: 'Have ... been',
      mainVerb: 'monitoring',
      explanation: 'Plural subject "engineers" takes inverted "Have ... been monitoring".',
      whyStructure: 'Plural inverted auxiliary "Have" queries sustained operational vigilance post-surge.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'How long have you been studying English?',
      hindi: 'आप कब से (कितने समय से) अंग्रेज़ी सीख रहे हैं?',
      helpingVerb: 'have ... been',
      mainVerb: 'studying',
      explanation: '"How long" is the standard question phrase for asking duration in Present Perfect Continuous.',
      whyStructure: 'Duration-seeking phrase "How long" triggers auxiliary inversion "have you been" + V-ing.',
      level: 'beginner'
    },
    {
      english: 'Why has the client been complaining about response times for two days?',
      hindi: 'क्लाइंट दो दिनों से रिस्पांस टाइम के बारे में शिकायत क्यों कर रहा है?',
      helpingVerb: 'has ... been',
      mainVerb: 'complaining',
      explanation: 'WH word "Why" + has + "the client" + been complaining + duration "for two days".',
      whyStructure: 'Reason-seeking WH question investigates an ongoing complaint stretching across two days.',
      level: 'intermediate'
    },
    {
      english: 'What architectural optimizations have the developers been testing since the latency report?',
      hindi: 'लेटेंसी रिपोर्ट के बाद से डेवलपर्स किन वास्तुशिल्प अनुकूलनों (architectural optimizations) का परीक्षण कर रहे हैं?',
      helpingVerb: 'have ... been',
      mainVerb: 'testing',
      explanation: 'Object interrogative phrase + have + "the developers" + been testing + "since...".',
      whyStructure: 'Compound WH object phrase followed by inverted plural auxiliary "have" + subject + been + V-ing.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'I am working here since three years.',
      correct: 'I have been working here for three years.',
      hindi: 'जब समय की अवधि (since/for) दी हो, तो Present Continuous (am working) नहीं, Present Perfect Continuous (have been working) लगाते हैं।',
      reason: 'In English, you cannot use the simple Present Continuous (am/is/are + -ing) with a time expression showing duration. You must use Present Perfect Continuous.'
    },
    {
      incorrect: 'She has been knowing him for ten years.',
      correct: 'She has known him for ten years.',
      hindi: '"Know" एक stative verb है; इसमें -ing नहीं लगता। इसलिए Present Perfect (has known) सही है।',
      reason: 'Stative verbs like know, believe, like, understand cannot take -ing. Use the standard Present Perfect (has/have + V3) instead.'
    },
    {
      incorrect: 'They have been playing since two hours.',
      correct: 'They have been playing for two hours.',
      hindi: 'गिनती वाले समय (2 hours, 5 days, 3 weeks) के लिए "for" आता है; निश्चित समय (2 PM, Monday) के लिए "since" आता है।',
      reason: 'A counted duration (two hours) requires the preposition "for", not "since".'
    },
    {
      incorrect: 'He has been worked on the project since morning.',
      correct: 'He has been working on the project since morning.',
      hindi: 'Been के बाद V3 नहीं, बल्कि V-ing (working) रूप आता है।',
      reason: 'In the active Present Perfect Continuous, the auxiliary "been" is followed by the -ing present participle, not V3.'
    }
  ],
  realLifeExamples: [
    { situation: 'Job Interview / Professional Journey', english: 'I have been working as a DevOps engineer for over four years.', hindi: 'मैं चार से अधिक वर्षों से DevOps इंजीनियर के रूप में काम कर रहा हूँ।' },
    { situation: 'Customer Support Escalation', english: 'The customer has been calling our helpline since 10:00 AM regarding transaction failures.', hindi: 'ग्राहक लेन-देन की विफलता को लेकर सुबह 10:00 बजे से हमारी हेल्पलाइन पर कॉल कर रहा है।' },
    { situation: 'Office Productivity Discussion', english: 'Our development team has been refactoring the codebase all morning.', hindi: 'हमारी डेवलपमेंट टीम पूरी सुबह से कोडबेस को रीफैक्टर कर रही है।' },
    { situation: 'Personal Wellness / Fitness', english: 'She has been practicing yoga every morning since January.', hindi: 'वह जनवरी से हर सुबह योग का अभ्यास कर रही है।' }
  ],
  conversations: [
    {
      context: 'Sprint Retrospective / Work Effort Check',
      contextHindi: 'स्प्रिंट समीक्षा में दो तकनीकी सहयोगियों की बातचीत',
      lines: [
        { speaker: 'Tarun', english: 'You look exhausted, Priya! Have you been working on the deployment all night?', hindi: 'तुम बहुत थकी हुई लग रही हो, प्रिया! क्या तुम पूरी रात डिप्लॉयमेंट पर काम कर रही थी?' },
        { speaker: 'Priya', english: 'Yes, Tarun. I have been resolving database indexing conflicts since 2:00 AM.', hindi: 'हाँ, तरुण। मैं रात 2:00 बजे से डेटाबेस इंडेक्सिंग विरोधों को सुलझा रही हूँ।' },
        { speaker: 'Tarun', english: 'Has the database team been assisting you with the query execution plans?', hindi: 'क्या डेटाबेस टीम क्वेरी एक्ज़ीक्यूशन योजनाओं में तुम्हारी सहायता कर रही है?' },
        { speaker: 'Priya', english: 'Yes, Rohan has been monitoring the disk I/O metrics alongside me for four hours.', hindi: 'हाँ, रोहन चार घंटे से मेरे साथ डिस्क I/O मेट्रिक्स की निगरानी कर रहा है।' }
      ]
    },
    {
      context: 'Catching Up After a Long Time',
      contextHindi: 'लंबे समय बाद मिलने पर दो पुराने दोस्तों की बातचीत',
      lines: [
        { speaker: 'Aditi', english: 'Anil! It has been ages! What have you been doing lately?', hindi: 'अनिल! बहुत अरसा हो गया! तुम आजकल क्या कर रहे हो?' },
        { speaker: 'Anil', english: 'Hey Aditi! I have been building an ed-tech startup with two college batchmates for the past eight months.', hindi: 'अरे अदिति! मैं पिछले आठ महीनों से कॉलेज के दो बैचमेट्स के साथ एक एड-टेक स्टार्टअप बना रहा हूँ।' },
        { speaker: 'Aditi', english: 'That is incredible! Have you been raising seed funding from angel investors?', hindi: 'यह वाकई अविश्वसनीय है! क्या तुम एंजेल निवेशकों से सीड फंडिंग जुटा रहे हो?' },
        { speaker: 'Anil', english: 'We have been pitching to venture funds since September, and discussions are advancing nicely.', hindi: 'हम सितंबर से वेंचर फंड्स को पिच कर रहे हैं, और बातचीत बहुत अच्छी तरह से आगे बढ़ रही है।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'ppc-e1',
      type: 'fill_blank',
      question: 'She _____ (study) for her chartered accountancy exams since 6:00 AM without taking a single break.',
      hindiQuestion: 'वह बिना कोई ब्रेक लिए सुबह 6:00 बजे से अपनी सीए परीक्षा के लिए पढ़ाई कर रही है।',
      options: ['is studying', 'has been studying', 'has studied', 'studied'],
      correctAnswer: 'has been studying',
      explanation: 'Starting point "since 6:00 AM" combined with an ongoing action requires Present Perfect Continuous: "has been studying".',
      hindiExplanation: '"since 6:00 AM" के साथ जारी काम दर्शाने के लिए "has been studying" का उपयोग होगा।'
    },
    {
      id: 'ppc-e2',
      type: 'translate',
      question: 'हम पिछले तीन घंटों से इस सॉफ़्टवेयर बग को ठीक करने का प्रयास कर रहे हैं।',
      hindiQuestion: 'हम पिछले तीन घंटों से इस सॉफ़्टवेयर बग को ठीक करने का प्रयास कर रहे हैं।',
      options: [
        'We are trying to fix this software bug for the past three hours.',
        'We have been trying to fix this software bug for the past three hours.',
        'We have tried to fix this software bug since three hours.',
        'We were trying to fix this software bug for the past three hours.'
      ],
      correctAnswer: 'We have been trying to fix this software bug for the past three hours.',
      explanation: 'Duration "for the past three hours" + ongoing activity requires "have been trying".',
      hindiExplanation: 'समय अवधि (for three hours) + जारी काम → have been trying।'
    },
    {
      id: 'ppc-e3',
      type: 'correct_mistake',
      question: 'Find the mistake and choose the correct sentence: "I am knowing him since five years."',
      hindiQuestion: 'गलती पहचानें: "I am knowing him since five years."',
      options: [
        'I have been knowing him for five years.',
        'I have known him for five years.',
        'I know him since five years.',
        'I was knowing him for five years.'
      ],
      correctAnswer: 'I have known him for five years.',
      explanation: '"Know" is a stative verb that cannot take -ing. Use Present Perfect "have known" with duration preposition "for".',
      hindiExplanation: '"Know" में -ing नहीं लगता, और पांच साल की अवधि के लिए "for" आता है → "I have known him for five years".'
    },
    {
      id: 'ppc-e4',
      type: 'identify_tense',
      question: 'Identify the tense: "The security engineers have been analyzing network traffic spikes all day."',
      hindiQuestion: 'काल पहचानें: "The security engineers have been analyzing network traffic spikes all day."',
      options: ['Present Continuous', 'Present Perfect', 'Present Perfect Continuous', 'Past Perfect Continuous'],
      correctAnswer: 'Present Perfect Continuous',
      explanation: 'Auxiliary "have been" + V-ing (analyzing) + duration phrase (all day) marks the Present Perfect Continuous tense.',
      hindiExplanation: '"have been" + V-ing (analyzing) + "all day" Present Perfect Continuous की पहचान है।'
    },
    {
      id: 'ppc-e5',
      type: 'sentence_builder',
      question: 'Assemble the sentence: "He has been coding for six hours."',
      hindiQuestion: 'वाक्य बनाएं: वह छह घंटे से कोडिंग कर रहा है।',
      wordsPool: ['He', 'has', 'been', 'coding', 'for', 'six hours', 'have', 'is', 'coded'],
      correctAnswer: 'He has been coding for six hours.',
      explanation: 'Subject (He) + has + been + V-ing (coding) + for + duration (six hours).',
      hindiExplanation: 'He + has been + coding + for six hours।'
    },
    {
      id: 'ppc-e6',
      type: 'convert',
      question: 'Convert this statement into a "How long" question: "She has been working at Microsoft for two years."',
      hindiQuestion: 'इस वाक्य को "How long" प्रश्न में बदलें: "She has been working at Microsoft for two years."',
      options: [
        'How long is she working at Microsoft?',
        'How long has she been working at Microsoft?',
        'How long does she work at Microsoft?',
        'How long has she worked at Microsoft?'
      ],
      correctAnswer: 'How long has she been working at Microsoft?',
      explanation: 'Invert "has" before "she": "How long has she been working at Microsoft?".',
      hindiExplanation: '"How long" के बाद auxiliary "has" + subject "she" + been working आता है।'
    }
  ],
  speakingPractice: [
    { english: 'How long have you been preparing for your competitive exams?', hindi: 'आप कब से अपनी प्रतियोगी परीक्षाओं की तैयारी कर रहे हैं?' },
    { english: 'She has been leading the frontend development team since last August.', hindi: 'वह पिछले अगस्त से फ्रंटएंड डेवलपमेंट टीम का नेतृत्व कर रही है।' },
    { english: 'We have been testing this payment gateway for over two hours.', hindi: 'हम दो घंटे से अधिक समय से इस पेमेंट गेटवे का परीक्षण कर रहे हैं।' },
    { english: 'Has the system administrator been investigating the server outage all morning?', hindi: 'क्या सिस्टम प्रशासक पूरी सुबह से सर्वर आउटेज की जांच कर रहा है?' },
    { english: 'I have been practicing spoken English on ENGLIFY every single day.', hindi: 'मैं हर रोज़ ENGLIFY पर स्पोकन इंग्लिश का अभ्यास कर रहा हूँ।' }
  ],
  keySignalWords: ['since (point in time)', 'for (duration of time)', 'all day', 'all morning', 'how long', 'lately', 'recently'],
  hindiKeySignalWords: ['निश्चित शुरुआती समय से (since 9 AM, since Monday)', 'कुल समय अवधि से (for 2 hours, for 5 days)', 'पूरे दिन से', 'पूरी सुबह से', 'कब से (how long)', 'हाल के दिनों में']
};

// ─────────────────────────────────────────────
// 5. PAST SIMPLE
// ─────────────────────────────────────────────
const pastSimple: TenseData = {
  id: 'past-simple',
  name: 'Past Simple',
  hindiName: 'सामान्य भूतकाल (किया, गया, देखा, आया)',
  category: 'past',
  cefrLevel: 'A1',
  color: 'amber',
  colorHex: '#D97706',
  definition: 'We use the Past Simple to talk about completed actions, events, or situations that happened at a specific time in the past and are completely finished.',
  hindiDefinition: 'Past Simple का उपयोग भूतकाल में किसी निश्चित समय पर पूरी हो चुकी घटनाओं, क्रियाओं या स्थितियों के बारे में बात करने के लिए किया जाता है। इसका वर्तमान से कोई सीधा संबंध नहीं होता। हिंदी में इसके अंत में "आया, गया, देखा, बोला, ता था, ती थी" जैसे शब्द आते हैं।',
  whenToUse: [
    'Completed actions at a definite past time (e.g., I graduated in 2021.)',
    'A sequence of past events in a story or narration (e.g., He entered the room, sat down, and opened his laptop.)',
    'Past habits or states that are no longer true (e.g., When I lived in Pune, I played football every evening.)',
    'Actions with definite past time markers (yesterday, last week, ago, in 2015)'
  ],
  hindiWhenToUse: [
    'भूतकाल में एक निश्चित समय पर पूरा हुआ कार्य (जैसे: मैंने 2021 में ग्रेजुएशन किया।)',
    'कहानी या घटनाक्रम में एक के बाद एक हुए काम (जैसे: वह कमरे में आया, बैठा और अपना लैपटॉप खोला।)',
    'पुरानी आदतें या स्थितियाँ जो अब समाप्त हो चुकी हैं (जैसे: जब मैं पुणे में रहता था, मैं रोज़ शाम को फ़ुटबॉल खेलता था।)',
    'बीते समय के स्पष्ट संकेत (कल, पिछले हफ्ते, दो साल पहले, 2015 में)'
  ],
  formula: {
    positive: 'Subject + V2 (Past Form) + Object',
    negative: 'Subject + did not + V1 (Base Form) + Object',
    interrogative: 'Did + Subject + V1 (Base Form) + Object ?',
    wh: 'WH Word + did + Subject + V1 (Base Form) + Object ?'
  },
  helpingVerbs: [
    { verb: 'Did', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) in negatives and questions. NEVER used in affirmative past simple statements.' }
  ],
  verbForms: {
    v1: 'Base Form (go, write, see)',
    v1Example: 'go',
    v2: 'Past (went, wrote, saw) – USED ONLY IN POSITIVE SENTENCES',
    v2Example: 'went',
    v3: 'Past Participle (gone, written, seen)',
    v3Example: 'gone',
    ving: 'Continuous (going, writing, seeing)',
    vingExample: 'going'
  },
  positives: [
    {
      english: 'I completed the technical assignment yesterday evening.',
      hindi: 'मैंने कल शाम तकनीकी असाइनमेंट पूरा किया।',
      helpingVerb: '',
      mainVerb: 'completed',
      explanation: 'Use the V2 past form "completed" (regular verb: complete + d). No helping verb in positive statements.',
      whyStructure: 'Positive Past Simple requires direct attachment of the V2 verb form ("completed") to the subject without auxiliaries.',
      level: 'beginner'
    },
    {
      english: 'She delivered an outstanding presentation to the prospective client last Thursday.',
      hindi: 'उसने पिछले गुरुवार को संभावित ग्राहक को एक उत्कृष्ट प्रस्तुति दी।',
      helpingVerb: '',
      mainVerb: 'delivered',
      explanation: '"delivered" is the V2 past form of deliver. "Last Thursday" establishes the specific past time.',
      whyStructure: 'Explicit past time anchor "last Thursday" demands the V2 affirmative form "delivered".',
      level: 'intermediate'
    },
    {
      english: 'The architecture team successfully migrated the legacy monolith to microservices during the scheduled downtime.',
      hindi: 'आर्किटेक्चर टीम ने निर्धारित डाउनटाइम के दौरान लीगेसी मोनोलिथ को माइक्रोसर्विसेज में सफलतापूर्वक माइग्रेट किया।',
      helpingVerb: '',
      mainVerb: 'migrated',
      explanation: 'V2 past form "migrated" modified by adverb "successfully" anchored to "the scheduled downtime".',
      whyStructure: 'Historic engineering execution during a closed temporal window demands affirmative V2.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'They did not attend the project kickoff meeting yesterday.',
      hindi: 'वे कल प्रोजेक्ट किकऑफ़ मीटिंग में शामिल नहीं हुए।',
      helpingVerb: 'did not',
      mainVerb: 'attend',
      explanation: 'Helping verb "did not" (didn\'t) takes base form V1 "attend" (NOT "attended").',
      whyStructure: 'The auxiliary "did" establishes past tense, requiring the main verb to stay in base form V1.',
      level: 'beginner'
    },
    {
      english: 'He did not disclose the financial discrepancies during the audit.',
      hindi: 'उसने ऑडिट के दौरान वित्तीय विसंगतियों का खुलासा नहीं किया।',
      helpingVerb: 'did not',
      mainVerb: 'disclose',
      explanation: '"did not" + base verb "disclose". Never use "disclosed" after "did".',
      whyStructure: '"did not" absorbs past tense inflection, demanding base verb V1 "disclose".',
      level: 'intermediate'
    },
    {
      english: 'The infrastructure did not experience any data degradation despite the sudden traffic spike.',
      hindi: 'अचानक ट्रैफ़िक में वृद्धि के बावजूद बुनियादी ढांचे ने किसी भी डेटा गिरावट का अनुभव नहीं किया।',
      helpingVerb: 'did not',
      mainVerb: 'experience',
      explanation: 'Singular subject "The infrastructure" + "did not" + base verb "experience".',
      whyStructure: 'Technical subject paired with "did not + V1" to confirm operational resilience.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Did you receive the courier package this morning?',
      hindi: 'क्या आपको आज सुबह कूरियर पैकेज मिला?',
      helpingVerb: 'Did',
      mainVerb: 'receive',
      explanation: 'Question starts with "Did" + subject (you) + base verb "receive" (V1).',
      whyStructure: 'Inverted auxiliary "Did" initiates the yes/no inquiry with base form V1 "receive".',
      level: 'beginner'
    },
    {
      english: 'Did she submit the expense receipts before the payroll deadline?',
      hindi: 'क्या उसने पेरोल की समय सीमा से पहले खर्च की रसीदें जमा की थीं?',
      helpingVerb: 'Did',
      mainVerb: 'submit',
      explanation: '"Did" + subject (she) + base form "submit". Never use "Did she submitted".',
      whyStructure: '"Did" takes past responsibility, leaving "submit" strictly in base form V1.',
      level: 'intermediate'
    },
    {
      english: 'Did the cybersecurity firm uncover any critical vulnerabilities in the penetration test?',
      hindi: 'क्या साइबर सुरक्षा फर्म ने पेनेट्रेशन टेस्ट में किसी गंभीर भेद्यता (vulnerability) का पता लगाया?',
      helpingVerb: 'Did',
      mainVerb: 'uncover',
      explanation: '"Did" + subject "the cybersecurity firm" + base verb "uncover".',
      whyStructure: 'Inverted "Did" pairs with technical subject and base verb "uncover".',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'When did you arrive in Hyderabad?',
      hindi: 'आप हैदराबाद कब पहुँचे?',
      helpingVerb: 'did',
      mainVerb: 'arrive',
      explanation: 'WH word (When) + did + subject (you) + base verb (arrive)?',
      whyStructure: 'Temporal WH word "When" followed by auxiliary "did" + subject + base verb V1.',
      level: 'beginner'
    },
    {
      english: 'Why did the client cancel the multi-year contract?',
      hindi: 'क्लाइंट ने बहु-वर्षीय अनुबंध को क्यों रद्द कर दिया?',
      helpingVerb: 'did',
      mainVerb: 'cancel',
      explanation: 'WH word "Why" + did + "the client" + base verb "cancel".',
      whyStructure: 'Causal WH question requires auxiliary "did" before the subject followed by base form V1.',
      level: 'intermediate'
    },
    {
      english: 'How did the engineering team resolve the distributed deadlock in production?',
      hindi: 'इंजीनियरिंग टीम ने प्रोडक्शन में डिस्ट्रीब्यूटेड डेडलॉक का समाधान कैसे किया?',
      helpingVerb: 'did',
      mainVerb: 'resolve',
      explanation: 'Method WH word "How" + did + subject + base verb "resolve".',
      whyStructure: 'Methodological inquiry "How" + did + subject + base verb V1.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'Did you went to the market yesterday?',
      correct: 'Did you go to the market yesterday?',
      hindi: 'Did के साथ हमेशा क्रिया का पहला रूप (V1 - go) आता है, V2 (went) कभी नहीं।',
      reason: 'The auxiliary "did" already marks the past tense. Putting the main verb in past tense too ("went") is an ungrammatical double-past error.'
    },
    {
      incorrect: 'She didn\'t called me last night.',
      correct: 'She didn\'t call me last night.',
      hindi: 'Didn\'t के बाद हमेशा base form (call) आती है, "called" नहीं।',
      reason: 'After negative auxiliary "didn\'t" (did not), the main verb must strictly revert to base form V1.'
    },
    {
      incorrect: 'I had visited Agra last year.',
      correct: 'I visited Agra last year.',
      hindi: 'किसी एक सामान्य बीते हुए काम के लिए Past Perfect (had visited) न लगाएं; साधारण Past Simple (visited) लगाएं।',
      reason: 'Do not use Past Perfect ("had visited") for standalone past events. Past Perfect is only used when two past events are compared.'
    },
    {
      incorrect: 'He was buy a new laptop.',
      correct: 'He bought a new laptop.',
      hindi: 'Active voice में Past Simple के साथ was/were नहीं लगता; सीधे V2 (bought) लगाया जाता है।',
      reason: 'Never place "was/were" before a base verb in the active past simple. Simply use the V2 form of the verb.'
    }
  ],
  realLifeExamples: [
    { situation: 'Job Interview Story', english: 'In my previous company, I spearheaded the frontend migration to React.', hindi: 'मेरी पिछली कंपनी में, मैंने रिएक्ट में फ्रंटएंड माइग्रेशन का नेतृत्व किया था।' },
    { situation: 'Office Incident Report', english: 'The third-party payment gateway failed at 3:15 PM and resumed normal operations forty minutes later.', hindi: 'थर्ड-पार्टी पेमेंट गेटवे दोपहर 3:15 बजे विफल हो गया और चालीस मिनट बाद सामान्य संचालन फिर से शुरू हुआ।' },
    { situation: 'Weekend Conversation', english: 'We drove to Lonavala on Saturday morning and returned late Sunday evening.', hindi: 'हम शनिवार सुबह लोनावाला गए और रविवार देर शाम वापस लौटे।' },
    { situation: 'Travel Experience', english: 'I lost my boarding pass at the security counter, but the airline staff assisted me promptly.', hindi: 'सुरक्षा काउंटर पर मेरा बोर्डिंग पास खो गया था, लेकिन एयरलाइन कर्मचारियों ने तुरंत मेरी मदद की।' }
  ],
  conversations: [
    {
      context: 'Post-Meeting Debrief with Senior Colleague',
      contextHindi: 'मीटिंग के बाद दो सहयोगियों की बातचीत',
      lines: [
        { speaker: 'Kavita', english: 'How did the quarterly client presentation go, Sameer?', hindi: 'समीर, त्रैमासिक क्लाइंट प्रेजेंटेशन कैसा रहा?' },
        { speaker: 'Sameer', english: 'It went exceptionally well! The stakeholders loved our performance metrics and approved the Q3 budget.', hindi: 'यह असाधारण रूप से अच्छा रहा! हितधारकों को हमारे प्रदर्शन मेट्रिक्स बहुत पसंद आए और उन्होंने तीसरी तिमाही के बजट को मंज़ूरी दे दी।' },
        { speaker: 'Kavita', english: 'Did they ask any tough questions about our deployment delay last month?', hindi: 'क्या उन्होंने पिछले महीने हमारे डिप्लॉयमेंट में हुई देरी के बारे में कोई कठिन सवाल पूछे?' },
        { speaker: 'Sameer', english: 'Yes, they inquired about root causes, but I explained our mitigation steps clearly, and they accepted our rationale.', hindi: 'हाँ, उन्होंने मूल कारणों के बारे में पूछा, लेकिन मैंने हमारे सुधारात्मक कदमों को स्पष्ट रूप से समझाया और उन्होंने हमारे तर्क को स्वीकार कर लिया।' }
      ]
    },
    {
      context: 'Catching Up After a Long Weekend',
      contextHindi: 'छुट्टियों के बाद दो दोस्तों की मुलाकात',
      lines: [
        { speaker: 'Rajat', english: 'Hey Vikas! Did you watch the World Cup semi-final on Sunday?', hindi: 'अरे विकास! क्या तुमने रविवार को विश्व कप का सेमीफाइनल देखा था?' },
        { speaker: 'Vikas', english: 'Yes, I watched the entire match with my family! Virat Kohli played an unbelievable innings.', hindi: 'हाँ, मैंने अपने परिवार के साथ पूरा मैच देखा! विराट कोहली ने अविश्वसनीय पारी खेली।' },
        { speaker: 'Rajat', english: 'We celebrated in our society clubhouse until midnight when India clinched the victory.', hindi: 'जब भारत ने जीत हासिल की तो हमने आधी रात तक अपने सोसाइटी क्लब हाउस में जश्न मनाया।' },
        { speaker: 'Vikas', english: 'It was truly an unforgettable evening for every cricket fan.', hindi: 'हर क्रिकेट प्रशंसक के लिए यह वाकई एक अविस्मरणीय शाम थी।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'past-e1',
      type: 'fill_blank',
      question: 'She _____ (not/attend) the board meeting yesterday because her flight was cancelled.',
      hindiQuestion: 'वह कल बोर्ड मीटिंग में शामिल नहीं हुई क्योंकि उसकी उड़ान रद्द हो गई थी।',
      options: ["didn't attend", "didn't attended", "wasn't attend", "doesn't attend"],
      correctAnswer: "didn't attend",
      explanation: 'In negative Past Simple, use "didn\'t" + base verb "attend" (V1). Never use "didn\'t attended".',
      hindiExplanation: 'Negative Past Simple में "didn\'t" + base verb V1 ("attend") आता है।'
    },
    {
      id: 'past-e2',
      type: 'translate',
      question: 'उन्होंने पिछले महीने दिल्ली में एक नया कार्यालय खोला।',
      hindiQuestion: 'उन्होंने पिछले महीने दिल्ली में एक नया कार्यालय खोला।',
      options: [
        'They opened a new office in Delhi last month.',
        'They have opened a new office in Delhi last month.',
        'They were opening a new office in Delhi last month.',
        'They did opened a new office in Delhi last month.'
      ],
      correctAnswer: 'They opened a new office in Delhi last month.',
      explanation: 'Specific past time "last month" requires Past Simple V2 "opened".',
      hindiExplanation: '"पिछले महीने" बीता हुआ समय है → V2 "opened" आएगा।'
    },
    {
      id: 'past-e3',
      type: 'correct_mistake',
      question: 'Find the mistake and choose the correct question: "Did she went to the hospital yesterday?"',
      hindiQuestion: 'गलती पहचानें: "Did she went to the hospital yesterday?"',
      options: [
        'Did she go to the hospital yesterday?',
        'Did she gone to the hospital yesterday?',
        'Did she goes to the hospital yesterday?',
        'Was she went to the hospital yesterday?'
      ],
      correctAnswer: 'Did she go to the hospital yesterday?',
      explanation: 'After "Did", the main verb must strictly revert to its base form (V1: "go").',
      hindiExplanation: '"Did" के बाद हमेशा मुख्य क्रिया base form ("go") में आती है।'
    },
    {
      id: 'past-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "Rohan graduated from IIT Delhi in 2019."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "Rohan graduated from IIT Delhi in 2019."',
      options: ['Present Perfect', 'Past Simple', 'Past Continuous', 'Past Perfect'],
      correctAnswer: 'Past Simple',
      explanation: 'Subject + V2 (graduated) + specific past calendar year (in 2019) is a hallmark of Past Simple.',
      hindiExplanation: 'V2 (graduated) और बीता हुआ साल (in 2019) Past Simple की पहचान है।'
    },
    {
      id: 'past-e5',
      type: 'sentence_builder',
      question: 'Arrange into a correct sentence: "I joined a new company last Monday."',
      hindiQuestion: 'वाक्य बनाएं: मैं पिछले सोमवार को एक नई कंपनी में शामिल हुआ।',
      wordsPool: ['I', 'joined', 'a new company', 'last Monday', 'join', 'have joined', 'joining'],
      correctAnswer: 'I joined a new company last Monday.',
      explanation: 'Subject (I) + V2 (joined) + Object (a new company) + Time marker (last Monday).',
      hindiExplanation: 'I + V2 (joined) + a new company + last Monday।'
    },
    {
      id: 'past-e6',
      type: 'convert',
      question: 'Convert this sentence into an interrogative (question): "He signed the partnership agreement."',
      hindiQuestion: 'इस वाक्य को प्रश्नवाचक में बदलें: "He signed the partnership agreement."',
      options: [
        'Did he sign the partnership agreement?',
        'Did he signed the partnership agreement?',
        'Has he signed the partnership agreement?',
        'Was he signed the partnership agreement?'
      ],
      correctAnswer: 'Did he sign the partnership agreement?',
      explanation: 'Start with "Did", follow with subject "he", and revert V2 "signed" to base verb "sign".',
      hindiExplanation: '"Did" से शुरुआत करें, और "signed" को base verb "sign" में बदलें।'
    }
  ],
  speakingPractice: [
    { english: 'Where did you complete your undergraduate education?', hindi: 'आपने अपनी स्नातक की पढ़ाई कहाँ से पूरी की?' },
    { english: 'I submitted the financial report before leaving the office yesterday.', hindi: 'मैंने कल कार्यालय छोड़ने से पहले वित्तीय रिपोर्ट जमा कर दी थी।' },
    { english: 'Did you attend the international technology summit in Bengaluru?', hindi: 'क्या आपने बेंगलुरु में अंतर्राष्ट्रीय प्रौद्योगिकी शिखर सम्मेलन में भाग लिया था?' },
    { english: 'She explained the entire workflow during our team sync.', hindi: 'उसने हमारी टीम सिंक के दौरान पूरे वर्कफ़्लो को समझाया।' },
    { english: 'Our engineering team resolved the critical bug within thirty minutes.', hindi: 'हमारी इंजीनियरिंग टीम ने तीस मिनट के भीतर गंभीर बग को ठीक कर दिया।' }
  ],
  keySignalWords: ['yesterday', 'last night', 'last week', 'last year', 'ago', 'in 2015', 'in July', 'that day', 'then', 'when I was young'],
  hindiKeySignalWords: ['कल (बीता हुआ)', 'कल रात', 'पिछले हफ्ते', 'पिछले साल', 'पहले (ago)', '2015 में', 'उस दिन', 'तब', 'जब मैं छोटा था']
};

// ─────────────────────────────────────────────
// 6. PAST CONTINUOUS
// ─────────────────────────────────────────────
const pastContinuous: TenseData = {
  id: 'past-continuous',
  name: 'Past Continuous',
  hindiName: 'अपूर्ण भूतकाल (रहा था, रही थी, रहे थे)',
  category: 'past',
  cefrLevel: 'A2',
  color: 'emerald',
  colorHex: '#059669',
  definition: 'We use the Past Continuous to talk about actions that were actively in progress at a specific moment in the past, or when an ongoing past action was interrupted by another event.',
  hindiDefinition: 'Past Continuous का उपयोग उन क्रियाओं के लिए किया जाता है जो भूतकाल में किसी निश्चित समय पर लगातार चल रही थीं, या जब कोई काम चल रहा था तभी बीच में कोई दूसरी घटना घट गई। हिंदी में अंत में: "रहा था, रही थी, रहे थे"।',
  whenToUse: [
    'Action in progress at a specific point in past time (e.g., At 8:00 PM yesterday, I was having dinner.)',
    'Ongoing past action interrupted by a shorter action (e.g., I was coding when the power went out.)',
    'Two simultaneous actions occurring at the same time in the past (e.g., While Rahul was speaking, Priya was taking notes.)',
    'Setting the background scene in a narrative or story (e.g., The rain was pouring and thunder was roaring as we arrived.)'
  ],
  hindiWhenToUse: [
    'भूतकाल में एक निश्चित समय पर जारी कार्य (जैसे: कल रात 8:00 बजे मैं खाना खा रहा था।)',
    'भूतकाल का जारी कार्य जिसमें अचानक कोई दूसरी घटना हुई (जैसे: जब बिजली चली गई, तब मैं कोडिंग कर रहा था।)',
    'भूतकाल में एक ही समय पर एक साथ हो रहे दो काम (जैसे: जब राहुल बोल रहा था, तब प्रिया नोट्स ले रही थी।)',
    'कहानी की पृष्ठभूमि या माहौल का वर्णन करने के लिए (जैसे: मूसलाधार बारिश हो रही थी और बादल गरज रहे थे।)'
  ],
  formula: {
    positive: 'Subject + was / were + V-ing + Object',
    negative: 'Subject + was / were + not + V-ing + Object',
    interrogative: 'Was / Were + Subject + V-ing + Object ?',
    wh: 'WH Word + was / were + Subject + V-ing + Object ?'
  },
  helpingVerbs: [
    { verb: 'Was', usage: 'Used with singular subjects: I, He, She, It, Rohan, The server' },
    { verb: 'Were', usage: 'Used with plural subjects and You: You, We, They, The engineers' }
  ],
  verbForms: {
    v1: 'Base Form (drive, sleep, write)',
    v1Example: 'drive',
    v2: 'Past (drove, slept, wrote)',
    v2Example: 'drove',
    v3: 'Past Participle (driven, slept, written)',
    v3Example: 'driven',
    ving: 'Continuous (driving, sleeping, writing)',
    vingExample: 'driving'
  },
  positives: [
    {
      english: 'I was reviewing the pull request when you called me.',
      hindi: 'जब आपने मुझे कॉल किया, तब मैं पुल रिक्वेस्ट की समीक्षा कर रहा था।',
      helpingVerb: 'was',
      mainVerb: 'reviewing',
      explanation: 'Subject "I" takes "was" + V-ing "reviewing". Interrupted by Past Simple "called".',
      whyStructure: 'First-person singular "I" + "was" + V-ing sets up the ongoing past action that was interrupted by a phone call.',
      level: 'beginner'
    },
    {
      english: 'She was presenting the quarterly analytics while the team was preparing the live demo.',
      hindi: 'वह त्रैमासिक एनालिटिक्स प्रस्तुत कर रही थी जबकि टीम लाइव डेमो तैयार कर रही थी।',
      helpingVerb: 'was',
      mainVerb: 'presenting',
      explanation: 'Two parallel past actions using "was presenting" and "was preparing" connected by "while".',
      whyStructure: 'Parallel simultaneous actions joined by "while" both require past continuous structures.',
      level: 'intermediate'
    },
    {
      english: 'The distributed cluster was automatically rerouting traffic while the primary node was recovering.',
      hindi: 'जब प्राथमिक नोड पुनर्प्राप्त (recover) हो रहा था, तब डिस्ट्रीब्यूटेड क्लस्टर स्वचालित रूप से ट्रैफ़िक को रीरूट कर रहा था।',
      helpingVerb: 'was',
      mainVerb: 'rerouting',
      explanation: 'Singular collective noun "cluster" takes "was rerouting" alongside simultaneous recovery.',
      whyStructure: 'Singular system noun + was + V-ing describes dynamic fault-tolerant failover in the past.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'They were not paying attention during the architecture review.',
      hindi: 'वे आर्किटेक्चर समीक्षा के दौरान ध्यान नहीं दे रहे थे।',
      helpingVerb: 'were not',
      mainVerb: 'paying',
      explanation: '"They" takes "were not" (weren\'t) + V-ing "paying".',
      whyStructure: 'Plural subject "They" + "were not" + V-ing depicts inattention across a past meeting span.',
      level: 'beginner'
    },
    {
      english: 'The server was not logging debug traces because of disk saturation.',
      hindi: 'डिस्क संतृप्ति (saturation) के कारण सर्वर डिबग ट्रेस लॉग नहीं कर रहा था।',
      helpingVerb: 'was not',
      mainVerb: 'logging',
      explanation: 'Singular subject "The server" takes "was not" + V-ing "logging".',
      whyStructure: 'Singular machine subject + was not + V-ing identifies a failure of continuous telemetry.',
      level: 'intermediate'
    },
    {
      english: 'The database instances were not synchronizing replicas during the network partition.',
      hindi: 'नेटवर्क विभाजन के दौरान डेटाबेस इंस्टेंस प्रतिकृतियों (replicas) को सिंक नहीं कर रहे थे।',
      helpingVerb: 'were not',
      mainVerb: 'synchronizing',
      explanation: 'Plural subject "instances" takes "were not synchronizing".',
      whyStructure: 'Plural technical entity + were not + V-ing documents an active disruption in data consistency.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Were you working late at the office yesterday evening?',
      hindi: 'क्या आप कल शाम ऑफिस में देर तक काम कर रहे थे?',
      helpingVerb: 'Were',
      mainVerb: 'working',
      explanation: 'Invert "Were" before "you" + V-ing "working".',
      whyStructure: 'Inverted auxiliary "Were" inquires about work duration at a specific past evening time.',
      level: 'beginner'
    },
    {
      english: 'Was she leading the client negotiation when the dispute arose?',
      hindi: 'जब विवाद उठा, क्या वह क्लाइंट के साथ बातचीत का नेतृत्व कर रही थी?',
      helpingVerb: 'Was',
      mainVerb: 'leading',
      explanation: '"Was" inverted before "she" + V-ing "leading". Interrupted by Past Simple "arose".',
      whyStructure: 'Singular inverted "Was" asks about leadership responsibility when a past disruption occurred.',
      level: 'intermediate'
    },
    {
      english: 'Were the security administrators auditing container permissions when the breach alert triggered?',
      hindi: 'जब उल्लंघन अलर्ट ट्रिगर हुआ, क्या सुरक्षा प्रशासक कंटेनर अनुमतियों का ऑडिट कर रहे थे?',
      helpingVerb: 'Were',
      mainVerb: 'auditing',
      explanation: 'Plural subject "administrators" takes inverted "Were" + V-ing "auditing".',
      whyStructure: 'Plural inverted "Were" investigates concurrent audit activity at the moment of an alert.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'What were you doing at 9:00 PM last night?',
      hindi: 'कल रात 9:00 बजे आप क्या कर रहे थे?',
      helpingVerb: 'were',
      mainVerb: 'doing',
      explanation: 'WH word (What) + were + subject (you) + doing (V-ing)?',
      whyStructure: 'Time-specific WH query asks for the precise action underway at 9:00 PM.',
      level: 'beginner'
    },
    {
      english: 'Why was the backend service throwing 500 errors during peak traffic?',
      hindi: 'पीक ट्रैफ़िक के दौरान बैकएंड सेवा 500 त्रुटियाँ क्यों दे रही थी?',
      helpingVerb: 'was',
      mainVerb: 'throwing',
      explanation: 'WH word "Why" + was + singular service + V-ing "throwing".',
      whyStructure: 'Causal WH question investigates continuous error generation during a past peak period.',
      level: 'intermediate'
    },
    {
      english: 'Which microservice was generating the memory leak while the load test was running?',
      hindi: 'जब लोड टेस्ट चल रहा था, तब कौन सा माइक्रोसर्विस मेमोरी लीक पैदा कर रहा था?',
      helpingVerb: 'was',
      mainVerb: 'generating',
      explanation: 'Subject WH question "Which microservice" acts as subject + was generating.',
      whyStructure: 'Specific interrogative subject clause followed directly by "was + V-ing".',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'I was cook dinner when he arrived.',
      correct: 'I was cooking dinner when he arrived.',
      hindi: 'Was/were के बाद क्रिया में -ing लगाना अनिवार्य है: was cooking।',
      reason: 'In the past continuous, the auxiliary was/were must be followed by the -ing participle, never the base form.'
    },
    {
      incorrect: 'I was knowing the answer when teacher asked.',
      correct: 'I knew the answer when the teacher asked.',
      hindi: '"Know" एक stative verb है; इसमें -ing नहीं लगता। यहाँ Past Simple (knew) आएगा।',
      reason: 'Stative verbs (know, want, understand, like) are not used in continuous tenses. Use Past Simple instead.'
    },
    {
      incorrect: 'While I cooked, my sister was studying.',
      correct: 'While I was cooking, my sister was studying.',
      hindi: '"While" के साथ चल रहे काम के लिए Past Continuous (was cooking) का उपयोग करें।',
      reason: 'When two continuous actions were happening simultaneously in the past, use Past Continuous in both clauses.'
    },
    {
      incorrect: 'We was discussing the project yesterday.',
      correct: 'We were discussing the project yesterday.',
      hindi: 'We/You/They (बहुवचन) के साथ "were" लगता है, "was" नहीं।',
      reason: 'Subject-verb agreement: "We" is plural and strictly pairs with "were", not "was".'
    }
  ],
  realLifeExamples: [
    { situation: 'Phone Call Interruption', english: 'I was driving on the highway when your message arrived.', hindi: 'जब आपका संदेश आया, तब मैं हाईवे पर गाड़ी चला रहा था।' },
    { situation: 'Workplace Incident', english: 'The database was backing up data when the power suddenly tripped.', hindi: 'जब बिजली अचानक चली गई, तब डेटाबेस डेटा का बैकअप ले रहा था।' },
    { situation: 'Social Conversation', english: 'While Priya was cooking dinner, Rohan was helping the children with homework.', hindi: 'जब प्रिया रात का खाना बना रही थी, तब रोहन बच्चों को होमवर्क में मदद कर रहा था।' },
    { situation: 'Job Experience Context', english: 'I was managing five direct reports when our department underwent a restructuring.', hindi: 'मैं पांच प्रत्यक्ष रिपोर्टों का प्रबंधन कर रहा था जब हमारे विभाग का पुनर्गठन हुआ।' }
  ],
  conversations: [
    {
      context: 'Workplace Bug Triage',
      contextHindi: 'सर्वर क्रैश पर दो तकनीकी इंजीनियरों की चर्चा',
      lines: [
        { speaker: 'Vikram', english: 'Aman, where were you when the production outage started at 2:00 PM?', hindi: 'अमन, दोपहर 2:00 बजे जब प्रोडक्शन आउटेज शुरू हुआ तब तुम कहाँ थे?' },
        { speaker: 'Aman', english: 'I was investigating an API latency issue on the staging server when PagerDuty alerted me.', hindi: 'मैं स्टेजिंग सर्वर पर एपीआई लेटेंसी समस्या की जांच कर रहा था जब पेजरड्यूटी ने मुझे अलर्ट किया।' },
        { speaker: 'Vikram', english: 'Was the backup cluster replicating transactions properly at that moment?', hindi: 'क्या उस समय बैकअप क्लस्टर लेनदेन को ठीक से दोहरा रहा था?' },
        { speaker: 'Aman', english: 'No, it was failing silent health checks because network bandwidth was spiking.', hindi: 'नहीं, यह साइलेंट हेल्थ चेक में विफल हो रहा था क्योंकि नेटवर्क बैंडविड्थ बढ़ रही थी।' }
      ]
    },
    {
      context: 'Friends Recalling a Storm',
      contextHindi: 'तेज़ बारिश और तूफ़ान के समय दो दोस्तों का अनुभव',
      lines: [
        { speaker: 'Divya', english: 'Were you driving home when the heavy storm hit Delhi yesterday?', hindi: 'कल जब दिल्ली में तेज़ तूफ़ान आया, क्या तुम गाड़ी चलाकर घर जा रही थी?' },
        { speaker: 'Pooja', english: 'Yes! The rain was pouring and trees were swaying dangerously on Ring Road.', hindi: 'हाँ! मूसलाधार बारिश हो रही थी और रिंग रोड पर पेड़ खतरनाक तरीके से हिल रहे थे।' },
        { speaker: 'Divya', english: 'What did you do? Were you able to find shelter?', hindi: 'तुमने क्या किया? क्या तुम्हें कोई सुरक्षित जगह मिली?' },
        { speaker: 'Pooja', english: 'I pulled over near a metro station and waited until visibility improved.', hindi: 'मैंने मेट्रो स्टेशन के पास गाड़ी रोक ली और दृश्यता में सुधार होने तक इंतज़ार किया।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'pc2-e1',
      type: 'fill_blank',
      question: 'I _____ (work) on the code when the laptop battery suddenly died.',
      hindiQuestion: 'जब लैपटॉप की बैटरी अचानक खत्म हो गई, तब मैं कोड पर काम कर रहा था।',
      options: ['was working', 'were working', 'worked', 'am working'],
      correctAnswer: 'was working',
      explanation: 'Subject "I" takes "was working" to express the ongoing action interrupted by the battery dying.',
      hindiExplanation: '"I" के साथ "was working" आएगा क्योंकि यह काम चल रहा था जब बैटरी खत्म हुई।'
    },
    {
      id: 'pc2-e2',
      type: 'translate',
      question: 'जब बिजली चली गई, तब हम क्लाइंट के साथ वीडियो कॉल पर बात कर रहे थे।',
      hindiQuestion: 'जब बिजली चली गई, तब हम क्लाइंट के साथ वीडियो कॉल पर बात कर रहे थे।',
      options: [
        'We were talking on a video call with the client when the power went out.',
        'We was talking on a video call with the client when the power went out.',
        'We talked on a video call with the client when the power went out.',
        'We are talking on a video call with the client when the power went out.'
      ],
      correctAnswer: 'We were talking on a video call with the client when the power went out.',
      explanation: '"We" takes plural auxiliary "were talking". The sudden interruption uses Past Simple "went out".',
      hindiExplanation: '"We" के साथ "were talking" आएगा। अचानक हुई घटना के लिए Past Simple "went out" लगेगा।'
    },
    {
      id: 'pc2-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "While I was studied, my phone was ringing."',
      hindiQuestion: 'गलती पहचानें: "While I was studied, my phone was ringing."',
      options: [
        'While I was studying, my phone rang.',
        'While I studied, my phone was rang.',
        'While I was studying, my phone was rang.',
        'While I am studying, my phone rang.'
      ],
      correctAnswer: 'While I was studying, my phone rang.',
      explanation: 'Use "was studying" (V-ing) for the longer background action, and Past Simple "rang" for the momentary interruption.',
      hindiExplanation: 'लंबे समय तक चलने वाले काम के लिए "was studying" और बीच में बजने वाले फोन के लिए "rang" (V2) आएगा।'
    },
    {
      id: 'pc2-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "At 11:30 PM, the security staff were patrolling the campus."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "At 11:30 PM, the security staff were patrolling the campus."',
      options: ['Past Continuous', 'Past Simple', 'Present Continuous', 'Past Perfect Continuous'],
      correctAnswer: 'Past Continuous',
      explanation: '"were patrolling" indicates an action in progress at a specific past point in time (11:30 PM).',
      hindiExplanation: '"were patrolling" भूतकाल के निश्चित समय पर चल रहे कार्य को दर्शाता है → Past Continuous।'
    },
    {
      id: 'pc2-e5',
      type: 'sentence_builder',
      question: 'Assemble the sentence: "She was preparing the presentation all evening."',
      hindiQuestion: 'वाक्य बनाएं: वह पूरी शाम प्रस्तुति तैयार कर रही थी।',
      wordsPool: ['She', 'was', 'preparing', 'the presentation', 'all evening', 'were', 'prepared', 'is'],
      correctAnswer: 'She was preparing the presentation all evening.',
      explanation: 'Subject (She) + was + V-ing (preparing) + the presentation + all evening.',
      hindiExplanation: 'She + was + preparing + the presentation + all evening।'
    },
    {
      id: 'pc2-e6',
      type: 'convert',
      question: 'Convert into a question: "They were monitoring the server metrics."',
      hindiQuestion: 'प्रश्नवाचक में बदलें: "They were monitoring the server metrics."',
      options: [
        'Were they monitoring the server metrics?',
        'Did they monitoring the server metrics?',
        'Was they monitoring the server metrics?',
        'Are they monitoring the server metrics?'
      ],
      correctAnswer: 'Were they monitoring the server metrics?',
      explanation: 'Invert the auxiliary "Were" to the start of the clause before subject "they".',
      hindiExplanation: 'Subject "they" से पहले "Were" को लाकर प्रश्न बनाएं।'
    }
  ],
  speakingPractice: [
    { english: 'What were you discussing with the client when I entered the conference room?', hindi: 'जब मैं सम्मेलन कक्ष में दाखिल हुआ, तब आप क्लाइंट के साथ क्या चर्चा कर रहे थे?' },
    { english: 'I was debugging the payment gateway issue throughout the entire afternoon.', hindi: 'मैं पूरी दोपहर पेमेंट गेटवे की समस्या को डीबग कर रहा था।' },
    { english: 'She was drafting the quarterly report while her manager was reviewing the budget.', hindi: 'वह त्रैमासिक रिपोर्ट का मसौदा तैयार कर रही थी जबकि उसका प्रबंधक बजट की समीक्षा कर रहा था।' },
    { english: 'Were you driving home when the torrential rainfall began in Mumbai?', hindi: 'जब मुंबई में मूसलाधार बारिश शुरू हुई, क्या आप गाड़ी चलाकर घर जा रहे थे?' },
    { english: 'The cloud servers were automatically balancing network traffic during peak hours.', hindi: 'क्लाउड सर्वर पीक आवर्स के दौरान नेटवर्क ट्रैफ़िक को स्वचालित रूप से संतुलित कर रहे थे।' }
  ],
  keySignalWords: ['while', 'as', 'when', 'at 8:00 PM yesterday', 'all evening', 'all night', 'during that time'],
  hindiKeySignalWords: ['जब (while/as)', 'उस समय जब (when)', 'कल रात 8 बजे', 'पूरी शाम', 'पूरी रात', 'उस दौरान']
};

// ─────────────────────────────────────────────
// 7. PAST PERFECT
// ─────────────────────────────────────────────
const pastPerfect: TenseData = {
  id: 'past-perfect',
  name: 'Past Perfect',
  hindiName: 'पूर्ण भूतकाल (चुका था, लिया था, हो गया था)',
  category: 'past',
  cefrLevel: 'B1',
  color: 'rose',
  colorHex: '#E11D48',
  definition: 'We use the Past Perfect to talk about an action that was completed before another past action or before a specific past point in time. It is the "past of the past".',
  hindiDefinition: 'Past Perfect का उपयोग तब किया जाता है जब भूतकाल में दो काम हुए हों और एक काम दूसरे काम से पहले ही पूरा हो चुका था। इसे "भूतकाल का भी भूतकाल" (Past of the Past) कहा जाता है। पहले हुए काम के लिए Past Perfect (had + V3) और बाद में हुए काम के लिए Past Simple (V2) लगाते हैं। हिंदी में: "चुका था, चुकी थी, चुके थे, लिया था"।',
  whenToUse: [
    'An action completed before another past event (e.g., The train had left before we reached the station.)',
    'Explaining the cause of a past situation (e.g., He was calm because he had prepared thoroughly.)',
    'With time words like "by the time", "already", "before", "after" in a past context (e.g., By 2020, she had published three novels.)',
    'Third conditionals expressing hypothetical past regret (e.g., If I had studied harder, I would have passed.)'
  ],
  hindiWhenToUse: [
    'भूतकाल की किसी अन्य घटना से पहले पूरा हो चुका कार्य (जैसे: हमारे स्टेशन पहुँचने से पहले ट्रेन जा चुकी थी।)',
    'भूतकाल की किसी स्थिति का कारण बताना (जैसे: वह शांत था क्योंकि उसने पूरी तैयारी कर ली थी।)',
    'बीते समय की समय-सीमा से पहले का काम ("by the time", "before" के साथ) (जैसे: 2020 तक उसने तीन उपन्यास प्रकाशित कर लिए थे।)',
    'काल्पनिक पछतावे की शर्तें (Third Conditional) (जैसे: अगर मैंने अधिक पढ़ाई की होती, तो मैं पास हो गया होता।)'
  ],
  formula: {
    positive: 'Subject + had + V3 (Past Participle) + Object',
    negative: 'Subject + had + not + V3 + Object',
    interrogative: 'Had + Subject + V3 + Object ?',
    wh: 'WH Word + had + Subject + V3 + Object ?'
  },
  helpingVerbs: [
    { verb: 'Had', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) without exception.' }
  ],
  verbForms: {
    v1: 'Base Form (finish, leave, see)',
    v1Example: 'finish',
    v2: 'Past (finished, left, saw)',
    v2Example: 'finished',
    v3: 'Past Participle (finished, left, seen)',
    v3Example: 'finished',
    ving: 'Continuous (finishing, leaving, seeing)',
    vingExample: 'finishing'
  },
  positives: [
    {
      english: 'The train had already departed before we reached the platform.',
      hindi: 'हमारे प्लेटफ़ॉर्म पर पहुँचने से पहले ही ट्रेन रवाना हो चुकी थी।',
      helpingVerb: 'had',
      mainVerb: 'departed',
      explanation: 'Earlier past action = "had departed" (Past Perfect). Later past action = "reached" (Past Simple).',
      whyStructure: 'The earlier of two past actions requires "had + V3" ("had departed") to establish chronological precedence.',
      level: 'beginner'
    },
    {
      english: 'She had verified all financial audits before the board meeting commenced.',
      hindi: 'बोर्ड बैठक शुरू होने से पहले उसने सभी वित्तीय ऑडिट का सत्यापन कर लिया था।',
      helpingVerb: 'had',
      mainVerb: 'verified',
      explanation: 'Earlier completed action: "had verified". Subsequent action: "commenced" (V2).',
      whyStructure: 'Chronological priority: the verification finished prior to the start of the meeting.',
      level: 'intermediate'
    },
    {
      english: 'The engineering team had provisioned redundant database replicas before the seasonal traffic surge materialized.',
      hindi: 'मौसमी ट्रैफ़िक में वृद्धि होने से पहले ही इंजीनियरिंग टीम ने अतिरिक्त डेटाबेस प्रतिकृतियों का प्रावधान कर लिया था।',
      helpingVerb: 'had',
      mainVerb: 'provisioned',
      explanation: 'Pre-emptive infrastructure setup: "had provisioned" before the surge "materialized" (V2).',
      whyStructure: 'Past Perfect "had provisioned" confirms architectural readiness prior to an external load event.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'We had not received the security credentials before the deployment window closed.',
      hindi: 'डिप्लॉयमेंट विंडो बंद होने से पहले हमें सुरक्षा क्रेडेंशियल प्राप्त नहीं हुए थे।',
      helpingVerb: 'had not',
      mainVerb: 'received',
      explanation: 'Negative earlier action: "had not received" + later action "closed" (V2).',
      whyStructure: '"had not received" documents an unresolved dependency prior to a fixed past cutoff.',
      level: 'beginner'
    },
    {
      english: 'He had not backed up his local repository before the operating system crashed.',
      hindi: 'ऑपरेटिंग सिस्टम क्रैश होने से पहले उसने अपनी स्थानीय रिपॉजिटरी का बैकअप नहीं लिया था।',
      helpingVerb: 'had not',
      mainVerb: 'backed up',
      explanation: '"had not" + V3 "backed up". Missing action prior to crash (V2).',
      whyStructure: 'Negated earlier action ("had not backed up") explains the catastrophic data loss when the crash occurred.',
      level: 'intermediate'
    },
    {
      english: 'The compliance officers had not audited the smart contract before it processed external funds.',
      hindi: 'स्मार्ट अनुबंध द्वारा बाहरी फंड संसाधित करने से पहले अनुपालन अधिकारियों ने उसका ऑडिट नहीं किया था।',
      helpingVerb: 'had not',
      mainVerb: 'audited',
      explanation: 'Earlier omission: "had not audited" before later execution "processed" (V2).',
      whyStructure: 'Negative Past Perfect establishes an institutional lapse preceding the launch.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Had they finished the exam before the bell rang?',
      hindi: 'क्या घंटी बजने से पहले उन्होंने परीक्षा समाप्त कर ली थी?',
      helpingVerb: 'Had',
      mainVerb: 'finished',
      explanation: 'Invert "Had" before "they" + V3 "finished". Later event: "rang" (V2).',
      whyStructure: 'Inverted "Had" investigates whether completion occurred before the bell.',
      level: 'beginner'
    },
    {
      english: 'Had she informed her manager before she submitted her formal resignation?',
      hindi: 'क्या उसने औपचारिक इस्तीफा देने से पहले अपने मैनेजर को सूचित कर दिया था?',
      helpingVerb: 'Had',
      mainVerb: 'informed',
      explanation: '"Had" + subject (she) + V3 "informed" prior to "submitted" (V2).',
      whyStructure: 'Inverted auxiliary "Had" queries professional protocol compliance before formal resignation.',
      level: 'intermediate'
    },
    {
      english: 'Had the DevOps architects stress-tested the microservices cluster before the commercial launch?',
      hindi: 'क्या वाणिज्यिक लॉन्च से पहले DevOps आर्किटेक्ट्स ने माइक्रोसर्विसेज क्लस्टर का स्ट्रेस-टेस्ट किया था?',
      helpingVerb: 'Had',
      mainVerb: 'stress-tested',
      explanation: '"Had" + subject "architects" + V3 "stress-tested" before "the launch".',
      whyStructure: 'Inverted "Had" examines technical validation completed prior to release.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'Why had the patient left the hospital before the doctor arrived?',
      hindi: 'डॉक्टर के आने से पहले मरीज़ अस्पताल छोड़कर क्यों चला गया था?',
      helpingVerb: 'had',
      mainVerb: 'left',
      explanation: 'WH word "Why" + had + subject "the patient" + V3 "left". Later action: "arrived" (V2).',
      whyStructure: 'Causal WH question investigates an earlier departure preceding the doctor\'s arrival.',
      level: 'beginner'
    },
    {
      english: 'How much data had the database lost before the automatic backup restored the tables?',
      hindi: 'स्वचालित बैकअप द्वारा टेबल पुनर्स्थापित करने से पहले डेटाबेस ने कितना डेटा खो दिया था?',
      helpingVerb: 'had',
      mainVerb: 'lost',
      explanation: 'Quantity WH phrase + had + "the database" + V3 "lost" + before restoration.',
      whyStructure: 'Quantitative WH phrase assesses impact occurring prior to automated remediation.',
      level: 'intermediate'
    },
    {
      english: 'Which security patches had the system administrator applied prior to the audit?',
      hindi: 'ऑडिट से पहले सिस्टम एडमिनिस्ट्रेटर ने कौन से सुरक्षा पैच लागू किए थे?',
      helpingVerb: 'had',
      mainVerb: 'applied',
      explanation: 'WH object phrase "Which security patches" + had + subject + V3 "applied".',
      whyStructure: 'Object WH phrase identifies discrete remediation steps finished prior to audit.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'I had visited Agra last year.',
      correct: 'I visited Agra last year.',
      hindi: 'जब कोई अकेली भूतकाल की बात हो, तो Past Perfect (had) नहीं, केवल Past Simple (V2) आता है। Had केवल दो घटनाओं की तुलना में लगता है।',
      reason: 'Past Perfect is NOT used for a single standalone past event. Use simple past (visited). Use Past Perfect only when establishing which of two past actions happened first.'
    },
    {
      incorrect: 'The patient died before the doctor had arrived.',
      correct: 'The patient had died before the doctor arrived.',
      hindi: 'जो काम पहले हुआ, उसमें had+V3 (had died) लगेगा; जो बाद में हुआ, उसमें V2 (arrived) लगेगा।',
      reason: 'The earlier action (patient dying) gets the Past Perfect ("had died"). The subsequent action (doctor arriving) gets the Simple Past ("arrived").'
    },
    {
      incorrect: 'She had wrote the letter before sleeping.',
      correct: 'She had written the letter before sleeping.',
      hindi: 'Had के बाद हमेशा क्रिया का तीसरा रूप (V3 - written) आता है, V2 (wrote) नहीं।',
      reason: 'The auxiliary "had" must be followed by the past participle (V3), never the simple past form (V2).'
    },
    {
      incorrect: 'When I had arrived at the party, everyone danced.',
      correct: 'When I arrived at the party, everyone had already started dancing.',
      hindi: 'पार्टी में पहुँचना बाद में हुआ, नाचना पहले शुरू हो चुका था।',
      reason: 'Invert the clauses correctly: arrival is the later event (Past Simple), while dancing commenced earlier (Past Perfect).'
    }
  ],
  realLifeExamples: [
    { situation: 'Travel Experience', english: 'By the time we reached the cinema hall, the movie had already started.', hindi: 'जब तक हम सिनेमा हॉल पहुंचे, तब तक फिल्म पहले ही शुरू हो चुकी थी।' },
    { situation: 'Office Project Delivery', english: 'We had completed all compliance requirements before the audit committee visited.', hindi: 'ऑडिट समिति के दौरे से पहले हमने सभी अनुपालन आवश्यकताएं पूरी कर ली थीं।' },
    { situation: 'Technical Deployment', english: 'The team had tested the payment gateway multiple times before deploying it to production.', hindi: 'टीम ने प्रोडक्शन में तैनात करने से पहले कई बार पेमेंट गेटवे का परीक्षण किया था।' },
    { situation: 'Household Incident', english: 'He had already locked the front door before he remembered his car keys were inside.', hindi: 'उसने मुख्य दरवाज़ा पहले ही बंद कर दिया था, इससे पहले कि उसे याद आता कि कार की चाबियां अंदर थीं।' }
  ],
  conversations: [
    {
      context: 'Post-Mortem Meeting on Server Outage',
      contextHindi: 'सर्वर आउटेज के बाद दो इंजीनियरों की बातचीत',
      lines: [
        { speaker: 'Sanjay', english: 'Ramesh, why did the database fail during the flash sale at 12:00 PM?', hindi: 'रमेश, दोपहर 12:00 बजे फ्लैश सेल के दौरान डेटाबेस क्यों फेल हुआ?' },
        { speaker: 'Ramesh', english: 'Because the traffic surged exponentially before the auto-scaler had added additional instances.', hindi: 'क्योंकि ऑटो-स्केलर द्वारा अतिरिक्त इंस्टेंस जोड़ने से पहले ही ट्रैफ़िक तेज़ी से बढ़ चुका था।' },
        { speaker: 'Sanjay', english: 'Had we tested the load balancer capacity with synthetic traffic beforehand?', hindi: 'क्या हमने पहले से सिंथेटिक ट्रैफ़िक के साथ लोड बैलेंसर की क्षमता का परीक्षण किया था?' },
        { speaker: 'Ramesh', english: 'Yes, we had validated up to 50,000 concurrent users, but the actual demand exceeded 120,000.', hindi: 'हाँ, हमने 50,000 समवर्ती उपयोगकर्ताओं तक सत्यापन किया था, लेकिन वास्तविक मांग 120,000 से अधिक हो गई।' }
      ]
    },
    {
      context: 'Colleagues Discussing a Missed Opportunity',
      contextHindi: 'एक छूटे हुए अवसर पर दो सहकर्मियों की बातचीत',
      lines: [
        { speaker: 'Ananya', english: 'Did you apply for the Senior Architect position in the Singapore office, Gaurav?', hindi: 'गौरव, क्या तुमने सिंगापुर कार्यालय में सीनियर आर्किटेक्ट पद के लिए आवेदन किया था?' },
        { speaker: 'Gaurav', english: 'No, by the time I updated my portfolio, HR had already closed the internal job posting.', hindi: 'नहीं, जब तक मैंने अपना पोर्टफोलियो अपडेट किया, एचआर ने आंतरिक जॉब पोस्टिंग पहले ही बंद कर दी थी।' },
        { speaker: 'Ananya', english: 'That is unfortunate! Had you discussed your interest with your engineering director earlier?', hindi: 'यह दुर्भाग्यपूर्ण है! क्या तुमने पहले अपने इंजीनियरिंग निदेशक से अपनी रुचि के बारे में बात की थी?' },
        { speaker: 'Gaurav', english: 'Yes, he had agreed to endorse my candidacy, but the application deadline passed too quickly.', hindi: 'हाँ, वे मेरी उम्मीदवारी का समर्थन करने के लिए सहमत हो गए थे, लेकिन आवेदन की समय सीमा बहुत जल्दी समाप्त हो गई।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'pastp-e1',
      type: 'fill_blank',
      question: 'By the time the ambulance arrived at the scene, the local police _____ (already/cordon) off the area.',
      hindiQuestion: 'जब तक एम्बुलेंस घटनास्थल पर पहुँची, तब तक स्थानीय पुलिस क्षेत्र की घेराबंदी कर चुकी थी।',
      options: ['had already cordoned', 'has already cordoned', 'already cordoned', 'was already cordoning'],
      correctAnswer: 'had already cordoned',
      explanation: 'The police cordoned off the area (earlier past action) before the ambulance arrived (later past action) → Past Perfect: had already cordoned.',
      hindiExplanation: 'पुलिस द्वारा घेराबंदी पहले की जा चुकी थी (earlier past event) → had already cordoned।'
    },
    {
      id: 'pastp-e2',
      type: 'translate',
      question: 'मेरे कार्यालय पहुँचने से पहले ही मुख्य बैठक शुरू हो चुकी थी।',
      hindiQuestion: 'मेरे कार्यालय पहुँचने से पहले ही मुख्य बैठक शुरू हो चुकी थी।',
      options: [
        'The main meeting had already started before I reached the office.',
        'The main meeting has already started before I reached the office.',
        'The main meeting was already starting before I reached the office.',
        'The main meeting started before I had reached the office.'
      ],
      correctAnswer: 'The main meeting had already started before I reached the office.',
      explanation: 'Meeting starting = earlier past action (had already started). Reaching office = later action (reached V2).',
      hindiExplanation: 'बैठक पहले शुरू हो चुकी थी → had already started; कार्यालय पहुँचना बाद में हुआ → reached।'
    },
    {
      id: 'pastp-e3',
      type: 'correct_mistake',
      question: 'Identify the error: "The train left before we had reached the station."',
      hindiQuestion: 'गलती पहचानें: "The train left before we had reached the station."',
      options: [
        'The train had left before we reached the station.',
        'The train has left before we reached the station.',
        'The train left before we reach the station.',
        'The train was leaving before we had reached the station.'
      ],
      correctAnswer: 'The train had left before we reached the station.',
      explanation: 'The train leaving happened first, so it requires Past Perfect ("had left"). Reaching the station happened second, requiring Past Simple ("reached").',
      hindiExplanation: 'ट्रेन पहले गई, इसलिए वहाँ "had left" आएगा; स्टेशन पहुँचना बाद में हुआ, इसलिए वहाँ "reached" आएगा।'
    },
    {
      id: 'pastp-e4',
      type: 'identify_tense',
      question: 'Identify the tense: "She had worked as an analyst for three years before joining our leadership team."',
      hindiQuestion: 'काल पहचानें: "She had worked as an analyst for three years before joining our leadership team."',
      options: ['Past Perfect', 'Past Simple', 'Present Perfect', 'Past Continuous'],
      correctAnswer: 'Past Perfect',
      explanation: '"had worked" denotes an action completed prior to another past event (joining the team).',
      hindiExplanation: '"had + V3 (worked)" किसी अन्य भूतकाल की घटना से पहले पूरी हुई स्थिति को दर्शाता है → Past Perfect।'
    },
    {
      id: 'pastp-e5',
      type: 'sentence_builder',
      question: 'Construct the sentence: "We had finished dinner before they arrived."',
      hindiQuestion: 'वाक्य बनाएं: उनके आने से पहले हम रात का खाना खा चुके थे।',
      wordsPool: ['We', 'had', 'finished', 'dinner', 'before', 'they', 'arrived', 'have', 'finishing'],
      correctAnswer: 'We had finished dinner before they arrived.',
      explanation: 'Subject (We) + had + V3 (finished) + dinner + before + they arrived.',
      hindiExplanation: 'We + had + finished + dinner + before they arrived।'
    },
    {
      id: 'pastp-e6',
      type: 'convert',
      question: 'Convert this sentence into a negative statement: "She had received the official offer letter before Friday."',
      hindiQuestion: 'इस वाक्य को नकारात्मक में बदलें: "She had received the official offer letter before Friday."',
      options: [
        'She had not received the official offer letter before Friday.',
        'She did not received the official offer letter before Friday.',
        'She has not received the official offer letter before Friday.',
        'She was not received the official offer letter before Friday.'
      ],
      correctAnswer: 'She had not received the official offer letter before Friday.',
      explanation: 'Insert "not" directly after the auxiliary "had": "had not received".',
      hindiExplanation: '"had" के बाद "not" लगाकर नकारात्मक वाक्य बनाएं: "had not received"।'
    }
  ],
  speakingPractice: [
    { english: 'Had you completed the feasibility study before presenting the proposal to investors?', hindi: 'क्या आपने निवेशकों को प्रस्ताव प्रस्तुत करने से पहले व्यवहार्यता अध्ययन पूरा कर लिया था?' },
    { english: 'The flight had already taken off by the time we cleared airport security.', hindi: 'जब तक हमने हवाई अड्डे की सुरक्षा जांच पूरी की, तब तक उड़ान पहले ही भर चुकी थी।' },
    { english: 'She had lived in London for five years before relocating to Bengaluru.', hindi: 'बेंगलुरु स्थानांतरित होने से पहले वह पांच साल तक लंदन में रह चुकी थी।' },
    { english: 'The engineering team had resolved the database deadlock before the morning standup.', hindi: 'इंजीनियरिंग टीम ने सुबह की स्टैंडअप मीटिंग से पहले डेटाबेस गतिरोध को हल कर लिया था।' },
    { english: 'We had not noticed any performance deterioration until the telemetry alert sounded.', hindi: 'जब तक टेलीमेट्री अलर्ट नहीं बजा, तब तक हमने प्रदर्शन में कोई गिरावट नहीं देखी थी।' }
  ],
  keySignalWords: ['before', 'after', 'by the time', 'already', 'until that day', 'never ... before'],
  hindiKeySignalWords: ['से पहले (before)', 'के बाद (after)', 'जब तक (by the time)', 'पहले ही (already)', 'उस दिन तक', 'इससे पहले कभी नहीं']
};

// ─────────────────────────────────────────────
// 8. PAST PERFECT CONTINUOUS
// ─────────────────────────────────────────────
const pastPerfectContinuous: TenseData = {
  id: 'past-perfect-continuous',
  name: 'Past Perfect Continuous',
  hindiName: 'पूर्णापूर्ण भूतकाल (से ... रहा था/रही थी/रहे थे)',
  category: 'past',
  cefrLevel: 'B2',
  color: 'rose',
  colorHex: '#E11D48',
  definition: 'We use the Past Perfect Continuous to show that an action started in the past, continued for a period of time, and was still in progress or had just ended right before another past event occurred.',
  hindiDefinition: 'Past Perfect Continuous का उपयोग यह दर्शाने के लिए किया जाता है कि कोई काम भूतकाल में किसी निश्चित समय या अवधि से लगातार चल रहा था और भूतकाल की ही किसी दूसरी घटना से ठीक पहले तक जारी था या समाप्त हुआ था। हिंदी में: "से ... रहा था/रही थी/रहे थे"।',
  whenToUse: [
    'An ongoing action that was in progress for a duration before another past event (e.g., They had been driving for five hours before they found a hotel.)',
    'Explaining the cause of a past physical state or observable result (e.g., The pavement was wet because it had been raining heavily.)',
    'Focusing on the duration of an effort in the past (with "for", "since", "all morning") (e.g., He had been working on the problem for days before he solved it.)'
  ],
  hindiWhenToUse: [
    'भूतकाल की किसी घटना से पहले एक निश्चित अवधि तक लगातार चलता रहा कार्य (जैसे: होटल मिलने से पहले वे पांच घंटे से गाड़ी चला रहे थे।)',
    'भूतकाल में दिखे किसी परिणाम का पिछला कारण बताना (जैसे: सड़क गीली थी क्योंकि भारी बारिश हो रही थी।)',
    'भूतकाल में की गई मेहनत या समय की लंबाई पर ज़ोर देना (जैसे: समस्या सुलझाने से पहले वह कई दिनों से उस पर काम कर रहा था।)'
  ],
  formula: {
    positive: 'Subject + had + been + V-ing + Object + since / for + Time',
    negative: 'Subject + had + not + been + V-ing + Object + since / for + Time',
    interrogative: 'Had + Subject + been + V-ing + Object + since / for + Time ?',
    wh: 'WH Word + had + Subject + been + V-ing + since / for + Time ?'
  },
  helpingVerbs: [
    { verb: 'Had been', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) without any variation.' }
  ],
  verbForms: {
    v1: 'Base Form (work, wait, run)',
    v1Example: 'work',
    v2: 'Past (worked, waited, ran)',
    v2Example: 'worked',
    v3: 'Past Participle (worked, waited, run)',
    v3Example: 'worked',
    ving: 'Continuous (working, waiting, running)',
    vingExample: 'working'
  },
  positives: [
    {
      english: 'They had been driving for six hours before they finally reached Jaipur.',
      hindi: 'जयपुर पहुँचने से पहले वे छह घंटे से गाड़ी चला रहे थे।',
      helpingVerb: 'had been',
      mainVerb: 'driving',
      explanation: 'Duration "for six hours" + continuous driving preceding the arrival in Jaipur (Past Simple: reached).',
      whyStructure: 'Duration-emphasizing auxiliary "had been" + V-ing connects an ongoing trip to the past moment of arrival.',
      level: 'beginner'
    },
    {
      english: 'She had been designing the mobile application for three months before the client requested a complete redesign.',
      hindi: 'क्लाइंट द्वारा पूर्ण रीडिजाइन का अनुरोध करने से पहले वह तीन महीने से मोबाइल एप्लिकेशन डिजाइन कर रही थी।',
      helpingVerb: 'had been',
      mainVerb: 'designing',
      explanation: 'Ongoing design work for three months ("had been designing") interrupted by client request (V2: requested).',
      whyStructure: 'Past Perfect Continuous foregrounds the substantial duration invested before a sudden requirement change.',
      level: 'intermediate'
    },
    {
      english: 'The data science team had been training the recommendation engine for twelve consecutive days when the GPU cluster failed.',
      hindi: 'जब जीपीयू क्लस्टर विफल हुआ, तब डेटा साइंस टीम लगातार बारह दिनों से अनुशंसा इंजन को प्रशिक्षित कर रही थी।',
      helpingVerb: 'had been',
      mainVerb: 'training',
      explanation: 'Prolonged computational training: "had been training" for 12 days prior to hardware failure (V2: failed).',
      whyStructure: 'Heavy computational duration ("had been training for 12 days") establishes the stakes before the system failure.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'He had not been feeling well for several days before he visited the doctor.',
      hindi: 'डॉक्टर के पास जाने से पहले वह कई दिनों से अच्छा महसूस नहीं कर रहा था।',
      helpingVerb: 'had not been',
      mainVerb: 'feeling',
      explanation: 'Negative state over duration: "had not been feeling" + for several days + visited (V2).',
      whyStructure: '"had not been" + V-ing details an ongoing physical deterioration leading up to the clinic visit.',
      level: 'beginner'
    },
    {
      english: 'The development team had not been tracking memory consumption accurately prior to the system crash.',
      hindi: 'सिस्टम क्रैश से पहले डेवलपमेंट टीम मेमोरी की खपत को सटीक रूप से ट्रैक नहीं कर रही थी।',
      helpingVerb: 'had not been',
      mainVerb: 'tracking',
      explanation: 'Ongoing lapse: "had not been tracking" prior to crash.',
      whyStructure: 'Negative continuous audit lapse ("had not been tracking") identifies the systemic cause of the outage.',
      level: 'intermediate'
    },
    {
      english: 'The external contractors had not been submitting compliance logs regularly before their vendor contract was terminated.',
      hindi: 'विक्रेता अनुबंध समाप्त होने से पहले बाहरी ठेकेदार नियमित रूप से अनुपालन लॉग जमा नहीं कर रहे थे।',
      helpingVerb: 'had not been',
      mainVerb: 'submitting',
      explanation: 'Persistent failure to submit over a duration prior to contract termination (V2).',
      whyStructure: 'Negative Past Perfect Continuous demonstrates chronic non-compliance leading up to termination.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Had you been waiting for more than an hour when the bus arrived?',
      hindi: 'जब बस आई, क्या आप एक घंटे से अधिक समय से इंतज़ार कर रहे थे?',
      helpingVerb: 'Had ... been',
      mainVerb: 'waiting',
      explanation: 'Invert "Had" before "you", followed by "been waiting" + duration.',
      whyStructure: 'Inverted "Had" investigates the duration of the listener\'s wait prior to the bus arrival.',
      level: 'beginner'
    },
    {
      english: 'Had she been working on the marketing campaign before she transitioned to product management?',
      hindi: 'उत्पाद प्रबंधन में जाने से पहले क्या वह मार्केटिंग अभियान पर काम कर रही थी?',
      helpingVerb: 'Had ... been',
      mainVerb: 'working',
      explanation: '"Had" + she + "been working" before transition (V2).',
      whyStructure: 'Inverted auxiliary "Had" queries prior sustained team contributions before an internal transfer.',
      level: 'intermediate'
    },
    {
      english: 'Had the security team been monitoring the suspicious IP addresses prior to the zero-day exploit disclosure?',
      hindi: 'ज़ीरो-डे एक्सप्लॉइट के खुलासे से पहले क्या सुरक्षा टीम संदिग्ध आईपी पतों की निगरानी कर रही थी?',
      helpingVerb: 'Had ... been',
      mainVerb: 'monitoring',
      explanation: '"Had" + "the security team" + been monitoring prior to disclosure.',
      whyStructure: 'Inverted "Had" investigates prior intelligence-gathering activities before a public exploit.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'How long had you been studying before you took the mock test?',
      hindi: 'मॉक टेस्ट देने से पहले आप कितने समय से पढ़ाई कर रहे थे?',
      helpingVerb: 'had ... been',
      mainVerb: 'studying',
      explanation: '"How long" asks for duration + had + you + been studying.',
      whyStructure: 'Duration query "How long" triggers auxiliary inversion "had you been" + V-ing before a past event.',
      level: 'beginner'
    },
    {
      english: 'Why had the database engine been generating duplicate records for three hours before the engineer intervened?',
      hindi: 'इंजीनियर के हस्तक्षेप करने से पहले डेटाबेस इंजन तीन घंटे से डुप्लिकेट रिकॉर्ड क्यों बना रहा था?',
      helpingVerb: 'had ... been',
      mainVerb: 'generating',
      explanation: 'WH word "Why" + had + subject + been generating + duration + before engineer intervened.',
      whyStructure: 'Root-cause WH question investigates a continuing past anomaly lasting 3 hours before intervention.',
      level: 'intermediate'
    },
    {
      english: 'Which microservices had the engineering team been refactoring before management paused the project?',
      hindi: 'प्रबंधन द्वारा परियोजना को रोके जाने से पहले इंजीनियरिंग टीम किन माइक्रोसर्विसेज को रीफैक्टर कर रही थी?',
      helpingVerb: 'had ... been',
      mainVerb: 'refactoring',
      explanation: 'Object WH phrase + had + "the engineering team" + been refactoring.',
      whyStructure: 'Interrogative object phrase followed by inverted auxiliary "had" + subject + been + V-ing.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'He was tired because he was running for two hours.',
      correct: 'He was tired because he had been running for two hours.',
      hindi: 'जब भूतकाल में किसी परिणाम (tired) के पीछे कोई लंबी अवधि की क्रिया (for two hours) हो, तो Past Perfect Continuous (had been running) लगाते हैं।',
      reason: 'When explaining the cause of a past condition with a specific duration ("for two hours"), use Past Perfect Continuous rather than simple Past Continuous.'
    },
    {
      incorrect: 'They had been knowing each other for five years before marrying.',
      correct: 'They had known each other for five years before marrying.',
      hindi: '"Know" में -ing नहीं लगता; इसलिए Past Perfect (had known) का उपयोग करें।',
      reason: 'Stative verbs like know, own, believe cannot take -ing even with duration. Use Past Perfect ("had known") instead.'
    },
    {
      incorrect: 'She had been lived in Mumbai since three years.',
      correct: 'She had been living in Mumbai for three years.',
      hindi: 'Been के बाद V-ing (living) आता है और तीन साल की अवधि के लिए "for" आता है।',
      reason: 'Use V-ing after "had been" in active voice, and use "for" (not "since") with a duration of time.'
    }
  ],
  realLifeExamples: [
    { situation: 'Explaining Past Exhaustion', english: 'Rahul was completely exhausted because he had been debugging the server code all night.', hindi: 'राहुल पूरी तरह से थक गया था क्योंकि वह पूरी रात सर्वर कोड को डीबग कर रहा था।' },
    { situation: 'Project Delivery Context', english: 'The team had been preparing the launch presentation for three weeks before the CEO reviewed it.', hindi: 'सीईओ द्वारा समीक्षा किए जाने से पहले टीम तीन सप्ताह से लॉन्च प्रस्तुति तैयार कर रही थी।' },
    { situation: 'Physical Environment', english: 'The ground was muddy because it had been raining heavily since dawn.', hindi: 'ज़मीन पर कीचड़ था क्योंकि भोर से ही भारी बारिश हो रही थी।' },
    { situation: 'Sports & Competition', english: 'She had been training rigorously for six months before she won the national championship.', hindi: 'राष्ट्रीय चैम्पियनशिप जीतने से पहले वह छह महीने तक कड़ा प्रशिक्षण ले रही थी।' }
  ],
  conversations: [
    {
      context: 'Debrief on a Long Night at the Office',
      contextHindi: 'देर रात तक काम करने के बाद दो सहकर्मियों की बातचीत',
      lines: [
        { speaker: 'Mohit', english: 'You had dark circles under your eyes this morning, Priya! What happened?', hindi: 'आज सुबह तुम्हारी आँखों के नीचे काले घेरे थे, प्रिया! क्या हुआ था?' },
        { speaker: 'Priya', english: 'I was exhausted because our DevOps team had been troubleshooting a network outage for seven hours straight.', hindi: 'मैं बहुत थक गई थी क्योंकि हमारी DevOps टीम लगातार सात घंटे से नेटवर्क आउटेज को ठीक करने में जुटी थी।' },
        { speaker: 'Mohit', english: 'Had the cloud service provider been cooperating with your incident command team?', hindi: 'क्या क्लाउड सेवा प्रदाता तुम्हारी घटना कमांड टीम के साथ सहयोग कर रहा था?' },
        { speaker: 'Priya', english: 'Yes, their Tier-3 engineers had been analyzing latency graphs with us until the root cause was isolated at 5:00 AM.', hindi: 'हाँ, उनके टियर-3 इंजीनियर हमारे साथ लेटेंसी ग्राफ़ का विश्लेषण कर रहे थे, जब तक कि सुबह 5:00 बजे मूल कारण का पता नहीं चल गया।' }
      ]
    },
    {
      context: 'Old Friends Discussing a Career Milestone',
      contextHindi: 'कैरियर की सफलता पर दो दोस्तों की चर्चा',
      lines: [
        { speaker: 'Sunil', english: 'Congratulations on securing the international research fellowship, Deepa!', hindi: 'दीपा, अंतर्राष्ट्रीय शोध फेलोशिप हासिल करने पर बधाई!' },
        { speaker: 'Deepa', english: 'Thank you, Sunil! I had been writing and revising that research proposal for nearly nine months before the selection committee accepted it.', hindi: 'धन्यवाद, सुनील! चयन समिति द्वारा इसे स्वीकार किए जाने से पहले मैं लगभग नौ महीनों से उस शोध प्रस्ताव को लिख और संशोधित कर रही थी।' },
        { speaker: 'Sunil', english: 'That kind of relentless persistence always pays off in the end.', hindi: 'इस तरह का निरंतर दृढ़ संकल्प हमेशा अंत में रंग लाता है।' },
        { speaker: 'Deepa', english: 'It was stressful at times, but seeing the final acceptance made every sleepless night worthwhile.', hindi: 'यह कई बार तनावपूर्ण था, लेकिन अंतिम स्वीकृति ने हर रात की मेहनत को सार्थक बना दिया।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'ppc2-e1',
      type: 'fill_blank',
      question: 'They _____ (drive) for eight hours through the desert before they encountered an operational petrol station.',
      hindiQuestion: 'एक चालू पेट्रोल पंप मिलने से पहले वे आठ घंटे से रेगिस्तान में गाड़ी चला रहे थे।',
      options: ['had been driving', 'have been driving', 'were driving', 'drove'],
      correctAnswer: 'had been driving',
      explanation: 'Duration "for eight hours" prior to another past event ("encountered" V2) requires the Past Perfect Continuous: "had been driving".',
      hindiExplanation: 'भूतकाल की घटना से पहले की 8 घंटे की निरंतर अवधि → had been driving।'
    },
    {
      id: 'ppc2-e2',
      type: 'translate',
      question: 'जब कंपनी ने पदोन्नति की घोषणा की, तब वह पांच साल से उस फर्म में काम कर रही थी।',
      hindiQuestion: 'जब कंपनी ने पदोन्नति की घोषणा की, तब वह पांच साल से उस फर्म में काम कर रही थी।',
      options: [
        'She had been working at that firm for five years when the company announced her promotion.',
        'She was working at that firm for five years when the company announced her promotion.',
        'She has been working at that firm for five years when the company announced her promotion.',
        'She had worked at that firm since five years when the company announced her promotion.'
      ],
      correctAnswer: 'She had been working at that firm for five years when the company announced her promotion.',
      explanation: 'Ongoing action with duration ("for five years") preceding a past event ("announced") requires "had been working".',
      hindiExplanation: 'बीते समय में 5 साल की अवधि + जारी काम → had been working।'
    },
    {
      id: 'ppc2-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "The ground was wet because it was raining for six hours."',
      hindiQuestion: 'गलती पहचानें: "The ground was wet because it was raining for six hours."',
      options: [
        'The ground was wet because it had been raining for six hours.',
        'The ground was wet because it has been raining for six hours.',
        'The ground was wet because it had rained since six hours.',
        'The ground is wet because it had been raining for six hours.'
      ],
      correctAnswer: 'The ground was wet because it had been raining for six hours.',
      explanation: 'Explaining a past observable state ("was wet") with an activity of specific duration ("for six hours") requires Past Perfect Continuous ("had been raining").',
      hindiExplanation: 'भूतकाल की स्थिति (was wet) का कारण 6 घंटे की बारिश थी → had been raining for six hours।'
    },
    {
      id: 'ppc2-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "The engineers had been testing the engine for three days before they detected the crack."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "The engineers had been testing the engine for three days before they detected the crack."',
      options: ['Past Continuous', 'Past Perfect', 'Past Perfect Continuous', 'Present Perfect Continuous'],
      correctAnswer: 'Past Perfect Continuous',
      explanation: '"had been testing" denotes an ongoing action lasting three days prior to another past event ("detected").',
      hindiExplanation: '"had been testing" + "for three days" Past Perfect Continuous की पहचान है।'
    },
    {
      id: 'ppc2-e5',
      type: 'sentence_builder',
      question: 'Construct the sentence: "We had been waiting for two hours before the bus arrived."',
      hindiQuestion: 'वाक्य बनाएं: बस आने से पहले हम दो घंटे से इंतज़ार कर रहे थे।',
      wordsPool: ['We', 'had', 'been', 'waiting', 'for', 'two hours', 'before the bus arrived', 'have', 'were'],
      correctAnswer: 'We had been waiting for two hours before the bus arrived.',
      explanation: 'Subject (We) + had + been + V-ing (waiting) + for two hours + before the bus arrived.',
      hindiExplanation: 'We + had been + waiting + for two hours + before the bus arrived।'
    },
    {
      id: 'ppc2-e6',
      type: 'convert',
      question: 'Convert into a question: "She had been living in Pune for four years before moving to Delhi."',
      hindiQuestion: 'प्रश्नवाचक में बदलें: "She had been living in Pune for four years before moving to Delhi."',
      options: [
        'Had she been living in Pune for four years before moving to Delhi?',
        'Did she been living in Pune for four years before moving to Delhi?',
        'Was she living in Pune for four years before moving to Delhi?',
        'Has she been living in Pune for four years before moving to Delhi?'
      ],
      correctAnswer: 'Had she been living in Pune for four years before moving to Delhi?',
      explanation: 'Invert the auxiliary "Had" before the subject "she".',
      hindiExplanation: '"Had" को subject से पहले लाकर प्रश्न बनाएं।'
    }
  ],
  speakingPractice: [
    { english: 'How long had you been studying before the power went out last night?', hindi: 'कल रात बिजली जाने से पहले आप कितने समय से पढ़ाई कर रहे थे?' },
    { english: 'She had been designing the frontend architecture for two months before the requirements changed.', hindi: 'आवश्यकताएं बदलने से पहले वह दो महीने से फ्रंटएंड आर्किटेक्चर डिजाइन कर रही थी।' },
    { english: 'We had been driving through the heavy rain for hours before reaching the hotel.', hindi: 'होटल पहुँचने से पहले हम घंटों भारी बारिश में गाड़ी चला रहे थे।' },
    { english: 'The database cluster had been throwing latency warnings long before it crashed.', hindi: 'क्रैश होने से काफी पहले से डेटाबेस क्लस्टर लेटेंसी की चेतावनियाँ दे रहा था।' },
    { english: 'Had they been collaborating on this research paper before they published it?', hindi: 'क्या वे इस शोध पत्र को प्रकाशित करने से पहले इस पर सहयोग कर रहे थे?' }
  ],
  keySignalWords: ['had been + V-ing', 'for hours', 'for months', 'since morning', 'before + Past Simple', 'all afternoon'],
  hindiKeySignalWords: ['घंटों से (for hours)', 'महीनों से (for months)', 'सुबह से (since morning)', 'बीती घटना से पहले (before + V2)', 'पूरी दोपहर से']
};

// ─────────────────────────────────────────────
// 9. FUTURE SIMPLE
// ─────────────────────────────────────────────
const futureSimple: TenseData = {
  id: 'future-simple',
  name: 'Future Simple',
  hindiName: 'सामान्य भविष्य काल (गा, गी, गे)',
  category: 'future',
  cefrLevel: 'A1',
  color: 'brand',
  colorHex: '#4F46E5',
  definition: 'We use the Future Simple (will + base verb) for spontaneous decisions made at the moment of speaking, predictions about the future, promises, offers, and inevitable future facts.',
  hindiDefinition: 'Future Simple का उपयोग बोलते समय अचानक लिए गए निर्णयों (spontaneous decisions), भविष्य की भविष्यवाणियों (predictions), वादों (promises), प्रस्तावों (offers) और भविष्य में निश्चित होने वाली घटनाओं के लिए किया जाता है। हिंदी में इसके अंत में "गा, गी, गे" आता है (करूँगा, जाएगा, मिलेंगे)।',
  whenToUse: [
    'Spontaneous decisions made at the moment of speaking (e.g., The phone is ringing; I will answer it.)',
    'Predictions based on personal opinion, belief, or intuition (e.g., I think it will rain tomorrow.)',
    'Promises, offers, and voluntary assistance (e.g., I will help you with your project.)',
    'Future facts and unavoidable occurrences (e.g., The sun will rise at 6:05 AM tomorrow.)',
    'Formal announcements and public schedules (e.g., The conference will begin on Monday.)'
  ],
  hindiWhenToUse: [
    'बोलते समय तुरंत लिया गया फैसला (जैसे: फोन बज रहा है; मैं उठाता हूँ।)',
    'व्यक्तिगत राय या विश्वास के आधार पर भविष्यवाणी (जैसे: मुझे लगता है कि कल बारिश होगी।)',
    'वादे, प्रस्ताव और मदद की पेशकश (जैसे: मैं आपके प्रोजेक्ट में आपकी मदद करूँगा।)',
    'भविष्य के सार्वभौमिक सत्य (जैसे: कल सुबह 6:05 बजे सूरज निकलेगा।)',
    'औपचारिक घोषणाएं (जैसे: सम्मेलन सोमवार को शुरू होगा।)'
  ],
  formula: {
    positive: 'Subject + will + V1 (Base Form) + Object',
    negative: 'Subject + will not (won\'t) + V1 + Object',
    interrogative: 'Will + Subject + V1 + Object ?',
    wh: 'WH Word + will + Subject + V1 + Object ?'
  },
  helpingVerbs: [
    { verb: 'Will', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) in modern English. (Shall is occasionally used in formal British English with I/We for suggestions: "Shall we go?").' }
  ],
  verbForms: {
    v1: 'Base Form (help, join, call)',
    v1Example: 'help',
    v2: 'Past (helped, joined, called)',
    v2Example: 'helped',
    v3: 'Past Participle (helped, joined, called)',
    v3Example: 'helped',
    ving: 'Continuous (helping, joining, calling)',
    vingExample: 'helping'
  },
  positives: [
    {
      english: 'I will send you the updated project presentation this afternoon.',
      hindi: 'मैं आज दोपहर आपको अपडेटेड प्रोजेक्ट प्रेजेंटेशन भेज दूँगा।',
      helpingVerb: 'will',
      mainVerb: 'send',
      explanation: '"will" + base verb "send" indicates a commitment made for the immediate afternoon.',
      whyStructure: 'Subject "I" + modal auxiliary "will" + base verb V1 creates a clear professional commitment.',
      level: 'beginner'
    },
    {
      english: 'She will join our engineering team as a Senior Architect next month.',
      hindi: 'वह अगले महीने एक सीनियर आर्किटेक्ट के रूप में हमारी इंजीनियरिंग टीम में शामिल होगी।',
      helpingVerb: 'will',
      mainVerb: 'join',
      explanation: '"She will join" indicates a scheduled future addition to the team with base verb "join".',
      whyStructure: 'Third-person singular "She" + "will" + base verb V1 announces a future corporate joining date.',
      level: 'intermediate'
    },
    {
      english: 'The artificial intelligence platform will automatically recalibrate neural weights based on real-time user engagement.',
      hindi: 'आर्टिफिशियल इंटेलिजेंस प्लेटफ़ॉर्म रीयल-टाइम उपयोगकर्ता जुड़ाव के आधार पर न्यूरल वेट्स को स्वचालित रूप से फिर से कैलिब्रेट करेगा।',
      helpingVerb: 'will',
      mainVerb: 'recalibrate',
      explanation: 'Technical subject + "will automatically recalibrate" with base form verb.',
      whyStructure: 'Future Simple modal "will" expresses a guaranteed automated platform capability.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'I will not reveal this confidential password to anyone.',
      hindi: 'मैं यह गोपनीय पासवर्ड किसी को नहीं बताऊँगा।',
      helpingVerb: 'will not',
      mainVerb: 'reveal',
      explanation: '"will not" (contracted as "won\'t") + base verb "reveal".',
      whyStructure: 'Negative modal "will not" + base verb V1 conveys a strict promise of confidentiality.',
      level: 'beginner'
    },
    {
      english: 'The executive committee will not approve budget expansion without documented ROI projections.',
      hindi: 'कार्यकारी समिति दस्तावेजी आरओआई अनुमानों के बिना बजट विस्तार को मंजूरी नहीं देगी।',
      helpingVerb: 'will not',
      mainVerb: 'approve',
      explanation: '"will not" + base verb "approve". Formal corporate policy statement.',
      whyStructure: 'Formal institutional subject + will not + base verb V1 sets an absolute governance condition.',
      level: 'intermediate'
    },
    {
      english: 'The distributed transaction orchestrator will not commit changes if any shard reports latency degradation.',
      hindi: 'यदि कोई भी शार्ड लेटेंसी गिरावट की रिपोर्ट करता है तो डिस्ट्रीब्यूटेड ट्रांजेक्शन ऑर्केस्ट्रेटर परिवर्तनों को कमिट नहीं करेगा।',
      helpingVerb: 'will not',
      mainVerb: 'commit',
      explanation: 'Conditional negative future: "will not commit" depending on shard health.',
      whyStructure: 'Conditional future negation "will not commit" guarantees atomic database integrity.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Will you attend the company annual dinner on Friday?',
      hindi: 'क्या आप शुक्रवार को कंपनी के वार्षिक रात्रिभोज में शामिल होंगे?',
      helpingVerb: 'Will',
      mainVerb: 'attend',
      explanation: 'Invert "Will" before subject "you" + base verb "attend".',
      whyStructure: 'Inverted auxiliary "Will" asks for the listener\'s future attendance intention.',
      level: 'beginner'
    },
    {
      english: 'Will the client accept our proposed milestone schedule?',
      hindi: 'क्या क्लाइंट हमारे प्रस्तावित माइलस्टोन शेड्यूल को स्वीकार करेगा?',
      helpingVerb: 'Will',
      mainVerb: 'accept',
      explanation: '"Will" + subject "the client" + base verb "accept".',
      whyStructure: 'Inverted modal "Will" evaluates the likelihood of client approval.',
      level: 'intermediate'
    },
    {
      english: 'Will this microservices migration mitigate our peak concurrency bottlenecks?',
      hindi: 'क्या यह माइक्रोसर्विसेज माइग्रेशन हमारी पीक समवर्ती बाधाओं को कम करेगा?',
      helpingVerb: 'Will',
      mainVerb: 'mitigate',
      explanation: '"Will" + technical subject + base verb "mitigate".',
      whyStructure: 'Inverted "Will" queries whether a technical architecture will solve scale challenges.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'When will you share the final quotation?',
      hindi: 'आप अंतिम कोटेशन कब साझा करेंगे?',
      helpingVerb: 'will',
      mainVerb: 'share',
      explanation: 'WH word "When" + will + subject "you" + base verb "share"?',
      whyStructure: 'Temporal WH question "When" inverts modal "will" before subject "you".',
      level: 'beginner'
    },
    {
      english: 'How will the engineering team handle failover during peak traffic hours?',
      hindi: 'इंजीनियरिंग टीम पीक आवर्स के दौरान फ़ेलओवर को कैसे संभालेगी?',
      helpingVerb: 'will',
      mainVerb: 'handle',
      explanation: 'WH word "How" + will + subject + base verb "handle".',
      whyStructure: 'Methodological WH query "How" + will + subject + base verb V1.',
      level: 'intermediate'
    },
    {
      english: 'Which cloud provider will offer the best latency across Southeast Asia regions?',
      hindi: 'दक्षिण पूर्व एशिया क्षेत्रों में कौन सा क्लाउड प्रदाता सर्वश्रेष्ठ लेटेंसी प्रदान करेगा?',
      helpingVerb: 'will',
      mainVerb: 'offer',
      explanation: 'Subject WH question "Which cloud provider" + will + base verb "offer".',
      whyStructure: 'Direct interrogative subject phrase + will + base verb V1.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'She will comes to the office tomorrow.',
      correct: 'She will come to the office tomorrow.',
      hindi: 'Will के बाद कभी भी s/es नहीं लगता; हमेशा क्रिया का मूल रूप (V1 - come) आता है।',
      reason: 'Modal verbs like "will" are strictly followed by the bare infinitive (base form V1), regardless of subject.'
    },
    {
      incorrect: 'When you will arrive, I will pick you up.',
      correct: 'When you arrive, I will pick you up.',
      hindi: 'If, When, As soon as, Before वाले समय के वाक्यों (time clauses) में will नहीं लगता; वहाँ Present Simple आता है।',
      reason: 'In time clauses beginning with when, if, as soon as, before, after, use the Present Simple instead of "will".'
    },
    {
      incorrect: 'I will call you after I will finish my work.',
      correct: 'I will call you after I finish my work.',
      hindi: 'After/before वाले हिस्से में दोबारा "will" न लगाएं; Present Simple लगाएं।',
      reason: 'Do not use double "will" in conditional or temporal compound sentences. The secondary clause takes Present Simple.'
    },
    {
      incorrect: 'I will to help you.',
      correct: 'I will help you.',
      hindi: 'Will के बाद कभी "to" नहीं लगाया जाता (bare infinitive)।',
      reason: 'Never use the particle "to" after the modal auxiliary "will".'
    }
  ],
  realLifeExamples: [
    { situation: 'Spontaneous Decision / Quick Offer', english: 'Don\'t carry those heavy files alone; I will carry two of them for you.', hindi: 'उन भारी फाइलों को अकेले मत ले जाओ; मैं तुम्हारे लिए उनमें से दो ले चलूँगा।' },
    { situation: 'Office Commitment', english: 'Our team will deliver the beta build by 5:00 PM on Friday.', hindi: 'हमारी टीम शुक्रवार शाम 5:00 बजे तक बीटा बिल्ड सौंप देगी।' },
    { situation: 'Future Prediction', english: 'Artificial intelligence will create millions of specialized technology jobs in India.', hindi: 'आर्टिफिशियल इंटेलिजेंस भारत में लाखों विशेष तकनीकी नौकरियां पैदा करेगा।' },
    { situation: 'Social Conversation', english: 'I will call you as soon as I land at Bengaluru airport.', hindi: 'बेंगलुरु एयरपोर्ट पर उतरते ही मैं आपको फोन करूँगा।' }
  ],
  conversations: [
    {
      context: 'Sprint Planning / Task Commitment',
      contextHindi: 'स्प्रिंट योजना में दो तकनीकी सहयोगियों की बातचीत',
      lines: [
        { speaker: 'Nitin', english: 'Who will take ownership of the multi-factor authentication module this sprint?', hindi: 'इस स्प्रिंट में मल्टी-फ़ैक्टर ऑथेंटिकेशन मॉड्यूल की ज़िम्मेदारी कौन लेगा?' },
        { speaker: 'Pooja', english: 'I will handle the backend API integration, and Akash will design the client verification screens.', hindi: 'मैं बैकएंड एपीआई इंटीग्रेशन संभालूँगी, और आकाश क्लाइंट वेरिफिकेशन स्क्रीन डिज़ाइन करेगा।' },
        { speaker: 'Nitin', english: 'Will you finish the initial testing before the demo on Thursday?', hindi: 'क्या आप गुरुवार को डेमो से पहले प्रारंभिक परीक्षण पूरा कर लेंगे?' },
        { speaker: 'Pooja', english: 'Yes, we will prepare the staging environment by Wednesday evening without fail.', hindi: 'हाँ, हम बिना किसी चूक के बुधवार शाम तक स्टेजिंग वातावरण तैयार कर लेंगे।' }
      ]
    },
    {
      context: 'Planning a Weekend Trip',
      contextHindi: 'सप्ताहांत की यात्रा की योजना बनाते दो दोस्त',
      lines: [
        { speaker: 'Karan', english: 'Will you join us for the trek to Rishikesh this weekend, Rohan?', hindi: 'रोहन, क्या तुम इस सप्ताहांत ऋषिकेश ट्रेक के लिए हमारे साथ चलोगे?' },
        { speaker: 'Rohan', english: 'I would love to! I will book my train ticket right now. What time will we depart?', hindi: 'मुझे बहुत खुशी होगी! मैं अभी अपना ट्रेन टिकट बुक करता हूँ। हम किस समय निकलेंगे?' },
        { speaker: 'Karan', english: 'We will meet at New Delhi Railway Station at 5:30 AM on Saturday.', hindi: 'हम शनिवार सुबह 5:30 बजे नई दिल्ली रेलवे स्टेशन पर मिलेंगे।' },
        { speaker: 'Rohan', english: 'Perfect! I will bring the camping gear and first-aid supplies.', hindi: 'बिल्कुल सही! मैं कैंपिंग गियर और प्राथमिक चिकित्सा किट साथ लाऊँगा।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'fs-e1',
      type: 'fill_blank',
      question: 'Don\'t worry about the presentation slides; I _____ (help) you design them this evening.',
      hindiQuestion: 'प्रस्तुति स्लाइड्स के बारे में चिंता न करें; मैं आज शाम उन्हें डिजाइन करने में आपकी मदद करूँगा।',
      options: ['will help', 'helps', 'helped', 'am help'],
      correctAnswer: 'will help',
      explanation: 'A spontaneous offer made at the moment of speaking requires Future Simple: "will help".',
      hindiExplanation: 'मदद की पेशकश (spontaneous offer) के लिए Future Simple "will help" का उपयोग होगा।'
    },
    {
      id: 'fs-e2',
      type: 'translate',
      question: 'वह अगले महीने एक नई कंपनी में शामिल होगा।',
      hindiQuestion: 'वह अगले महीने एक नई कंपनी में शामिल होगा।',
      options: [
        'He will join a new company next month.',
        'He joins a new company next month.',
        'He joined a new company next month.',
        'He is join a new company next month.'
      ],
      correctAnswer: 'He will join a new company next month.',
      explanation: '"अगले महीने + होगा" signifies Future Simple: "will join".',
      hindiExplanation: '"अगले महीने" भविष्य का समय है → will join।'
    },
    {
      id: 'fs-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "If it will rain tomorrow, we will stay at home."',
      hindiQuestion: 'गलती पहचानें: "If it will rain tomorrow, we will stay at home."',
      options: [
        'If it rains tomorrow, we will stay at home.',
        'If it will rain tomorrow, we stay at home.',
        'If it rain tomorrow, we will stay at home.',
        'If it is raining tomorrow, we will stayed at home.'
      ],
      correctAnswer: 'If it rains tomorrow, we will stay at home.',
      explanation: 'In the condition ("if" clause), use Present Simple ("rains"), not "will rain". The main clause takes "will stay".',
      hindiExplanation: '"If" वाले हिस्से में भविष्य के लिए भी Present Simple (rains) आता है, will rain नहीं।'
    },
    {
      id: 'fs-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "Artificial intelligence will transform healthcare diagnostics in the coming decade."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "Artificial intelligence will transform healthcare diagnostics in the coming decade."',
      options: ['Future Simple', 'Present Simple', 'Future Continuous', 'Future Perfect'],
      correctAnswer: 'Future Simple',
      explanation: '"will + base verb (transform)" expresses a prediction about the future → Future Simple.',
      hindiExplanation: '"will + transform (V1)" भविष्य की भविष्यवाणी को दर्शाता है → Future Simple।'
    },
    {
      id: 'fs-e5',
      type: 'sentence_builder',
      question: 'Assemble the sentence: "I will call you tomorrow morning."',
      hindiQuestion: 'वाक्य बनाएं: मैं आपको कल सुबह फोन करूँगा।',
      wordsPool: ['I', 'will', 'call', 'you', 'tomorrow morning', 'called', 'calling', 'am'],
      correctAnswer: 'I will call you tomorrow morning.',
      explanation: 'Subject (I) + will + base verb (call) + you + tomorrow morning.',
      hindiExplanation: 'I + will + call + you + tomorrow morning।'
    },
    {
      id: 'fs-e6',
      type: 'convert',
      question: 'Convert this sentence into a negative statement: "The management will approve the budget increase."',
      hindiQuestion: 'इस वाक्य को नकारात्मक में बदलें: "The management will approve the budget increase."',
      options: [
        'The management will not approve the budget increase.',
        'The management does not will approve the budget increase.',
        'The management will not approved the budget increase.',
        'The management is not will approve the budget increase.'
      ],
      correctAnswer: 'The management will not approve the budget increase.',
      explanation: 'Negate by placing "not" after "will" (or using "won\'t"): "will not approve".',
      hindiExplanation: '"will" के बाद "not" लगाएं: "will not approve"।'
    }
  ],
  speakingPractice: [
    { english: 'I will email you the updated financial projection before noon.', hindi: 'मैं दोपहर से पहले आपको अद्यतन वित्तीय अनुमान ईमेल कर दूँगा।' },
    { english: 'Will you attend the product design review meeting tomorrow?', hindi: 'क्या आप कल उत्पाद डिज़ाइन समीक्षा बैठक में भाग लेंगे?' },
    { english: 'She will lead our new machine learning research initiative.', hindi: 'वह हमारी नई मशीन लर्निंग शोध पहल का नेतृत्व करेगी।' },
    { english: 'Our engineering team will not compromise on software security standards.', hindi: 'हमारी इंजीनियरिंग टीम सॉफ़्टवेयर सुरक्षा मानकों पर कोई समझौता नहीं करेगी।' },
    { english: 'When will the company announce the annual employee promotion results?', hindi: 'कंपनी वार्षिक कर्मचारी पदोन्नति परिणामों की घोषणा कब करेगी?' }
  ],
  keySignalWords: ['tomorrow', 'next week', 'next month', 'in the future', 'soon', 'I think', 'probably', 'perhaps', 'definitely'],
  hindiKeySignalWords: ['कल (आने वाला)', 'अगले हफ्ते', 'अगले महीने', 'भविष्य में', 'जल्द ही', 'मुझे लगता है', 'संभवतः', 'शायद', 'निश्चित रूप से']
};

// ─────────────────────────────────────────────
// 10. FUTURE CONTINUOUS
// ─────────────────────────────────────────────
const futureContinuous: TenseData = {
  id: 'future-continuous',
  name: 'Future Continuous',
  hindiName: 'अपूर्ण भविष्य काल (रहा होगा, रही होगी, रहे होंगे)',
  category: 'future',
  cefrLevel: 'B1',
  color: 'emerald',
  colorHex: '#059669',
  definition: 'We use the Future Continuous to talk about actions that will be actively in progress at a specific point in the future, or to politely ask about someone\'s future plans.',
  hindiDefinition: 'Future Continuous का उपयोग उन क्रियाओं के लिए किया जाता है जो भविष्य में किसी निश्चित समय पर लगातार चल रही होंगी। यह तब भी प्रयोग होता है जब हम किसी की भविष्य की योजनाओं के बारे में विनम्रता से पूछते हैं। हिंदी में इसके अंत में "रहा होगा, रही होगी, रहे होंगे" आता है।',
  whenToUse: [
    'An action in progress at a specific time in the future (e.g., At 10:00 AM tomorrow, I will be flying to Mumbai.)',
    'Politely asking about someone\'s plans without sounding demanding (e.g., Will you be using the printer this afternoon?)',
    'Events that will happen naturally as a matter of routine (e.g., I will be seeing Rahul at the office tomorrow anyway.)',
    'Parallel ongoing actions in the future (e.g., While you are cooking, I will be setting the table.)'
  ],
  hindiWhenToUse: [
    'भविष्य में एक निश्चित समय पर जारी रहने वाला कार्य (जैसे: कल सुबह 10:00 बजे मैं मुंबई के लिए उड़ान भर रहा हूँगा।)',
    'किसी की भविष्य की योजनाओं के बारे में विनम्रतापूर्वक पूछना (जैसे: क्या आप आज दोपहर प्रिंटर का उपयोग कर रहे होंगे?)',
    'नियमित दिनचर्या के तहत स्वतः होने वाले कार्यक्रम (जैसे: मैं कल कार्यालय में राहुल से मिल ही रहा हूँगा।)',
    'भविष्य में एक ही समय पर एक साथ हो रहे काम'
  ],
  formula: {
    positive: 'Subject + will be + V-ing + Object',
    negative: 'Subject + will not be (won\'t be) + V-ing + Object',
    interrogative: 'Will + Subject + be + V-ing + Object ?',
    wh: 'WH Word + will + Subject + be + V-ing + Object ?'
  },
  helpingVerbs: [
    { verb: 'Will be', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) in positive sentences.' },
    { verb: 'Will not be', usage: 'Contracted as "won\'t be" across all subjects in negative sentences.' }
  ],
  verbForms: {
    v1: 'Base Form (fly, work, present)',
    v1Example: 'fly',
    v2: 'Past (flew, worked, presented)',
    v2Example: 'flew',
    v3: 'Past Participle (flown, worked, presented)',
    v3Example: 'flown',
    ving: 'Continuous (flying, working, presenting)',
    vingExample: 'flying'
  },
  positives: [
    {
      english: 'At this time tomorrow, I will be flying to Bengaluru for the tech summit.',
      hindi: 'कल इसी समय, मैं तकनीकी शिखर सम्मेलन के लिए बेंगलुरु के लिए उड़ान भर रहा हूँगा।',
      helpingVerb: 'will be',
      mainVerb: 'flying',
      explanation: '"At this time tomorrow" sets the specific future time anchor; "will be flying" represents the action in progress.',
      whyStructure: 'Specific future temporal marker ("At this time tomorrow") demands "will be + V-ing" to depict in-flight progression.',
      level: 'beginner'
    },
    {
      english: 'She will be presenting our product roadmap to global stakeholders throughout tomorrow afternoon.',
      hindi: 'वह कल दोपहर भर वैश्विक हितधारकों को हमारे उत्पाद रोडमैप की प्रस्तुति दे रही होगी।',
      helpingVerb: 'will be',
      mainVerb: 'presenting',
      explanation: '"will be" + V-ing "presenting" emphasizes ongoing presentation across the afternoon span.',
      whyStructure: 'Extended future timeframe ("throughout tomorrow afternoon") requires continuous aspect "will be presenting".',
      level: 'intermediate'
    },
    {
      english: 'The deployment automation will be provisioning Kubernetes clusters across three availability zones during midnight maintenance.',
      hindi: 'आधी रात के रखरखाव के दौरान परिनियोजन स्वचालन तीन उपलब्धता क्षेत्रों में कुबेरनेट्स क्लस्टर का प्रावधान कर रहा होगा।',
      helpingVerb: 'will be',
      mainVerb: 'provisioning',
      explanation: 'Technical automation subject + "will be provisioning" during midnight maintenance.',
      whyStructure: 'Automated continuous execution across a scheduled window requires "will be + V-ing".',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'We will not be using the central conference room after 4:00 PM tomorrow.',
      hindi: 'हम कल शाम 4:00 बजे के बाद केंद्रीय सम्मेलन कक्ष का उपयोग नहीं कर रहे होंगे।',
      helpingVerb: 'will not be',
      mainVerb: 'using',
      explanation: '"will not be" (won\'t be) + V-ing "using".',
      whyStructure: 'Negative modal compound "will not be + V-ing" confirms room availability for others.',
      level: 'beginner'
    },
    {
      english: 'The support team will not be accepting telephone tickets during the scheduled system migration.',
      hindi: 'निर्धारित सिस्टम माइग्रेशन के दौरान सहायता टीम टेलीफोन टिकट स्वीकार नहीं कर रही होगी।',
      helpingVerb: 'will not be',
      mainVerb: 'accepting',
      explanation: '"will not be accepting" indicates temporary suspension of service during a future timeframe.',
      whyStructure: 'Subject + will not be + V-ing declares an intentional temporary operational pause.',
      level: 'intermediate'
    },
    {
      english: 'Our primary database instances will not be serving live production traffic while the snapshot restoration is in progress.',
      hindi: 'जब स्नैपशॉट बहाली प्रगति पर होगी, तब हमारे प्राथमिक डेटाबेस इंस्टेंस लाइव प्रोडक्शन ट्रैफ़िक की सेवा नहीं कर रहे होंगे।',
      helpingVerb: 'will not be',
      mainVerb: 'serving',
      explanation: '"will not be serving" paired with simultaneous background maintenance.',
      whyStructure: 'Negative continuous future guarantees zero traffic ingestion during backup recovery.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Will you be working from home tomorrow?',
      hindi: 'क्या आप कल घर से काम कर रहे होंगे?',
      helpingVerb: 'Will ... be',
      mainVerb: 'working',
      explanation: 'Invert "Will" before "you" followed by "be working". Polite inquiry into plans.',
      whyStructure: 'Polite future inquiry inverts "Will" before subject with "be + V-ing".',
      level: 'beginner'
    },
    {
      english: 'Will she be attending the executive leadership workshop this Thursday?',
      hindi: 'क्या वह इस गुरुवार कार्यकारी नेतृत्व कार्यशाला में भाग ले रही होगी?',
      helpingVerb: 'Will ... be',
      mainVerb: 'attending',
      explanation: '"Will" + she + "be attending" for scheduled future activity.',
      whyStructure: 'Inverted auxiliary "Will" asks for confirmation of scheduled routine attendance.',
      level: 'intermediate'
    },
    {
      english: 'Will the infrastructure pipeline be running synthetic regression tests during the maintenance window?',
      hindi: 'क्या रखरखाव विंडो के दौरान इन्फ्रास्ट्रक्चर पाइपलाइन सिंथेटिक रिग्रेशन परीक्षण चला रही होगी?',
      helpingVerb: 'Will ... be',
      mainVerb: 'running',
      explanation: '"Will" + technical subject + "be running".',
      whyStructure: 'Inverted "Will ... be + V-ing" validates test execution during a scheduled maintenance window.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'Where will you be staying during your visit to Hyderabad?',
      hindi: 'अपनी हैदराबाद यात्रा के दौरान आप कहाँ ठहर रहे होंगे?',
      helpingVerb: 'will ... be',
      mainVerb: 'staying',
      explanation: 'WH word "Where" + will + you + be staying + time phrase.',
      whyStructure: 'Location inquiry uses Future Continuous for polite hospitality planning.',
      level: 'beginner'
    },
    {
      english: 'What will the development team be demonstrating at the sprint review meeting?',
      hindi: 'स्प्रिंट समीक्षा बैठक में डेवलपमेंट टीम क्या प्रदर्शित कर रही होगी?',
      helpingVerb: 'will ... be',
      mainVerb: 'demonstrating',
      explanation: 'WH word "What" + will + subject + be demonstrating.',
      whyStructure: 'Content-focused WH query examines planned demonstration deliverables.',
      level: 'intermediate'
    },
    {
      english: 'Which disaster recovery protocol will the DevOps team be validating during the drill?',
      hindi: 'ड्रिल के दौरान DevOps टीम किस आपदा पुनर्प्राप्ति प्रोटोकॉल का सत्यापन कर रही होगी?',
      helpingVerb: 'will ... be',
      mainVerb: 'validating',
      explanation: 'WH object phrase "Which disaster recovery protocol" + will + subject + be validating.',
      whyStructure: 'Direct object interrogative phrase followed by inverted "will" + subject + be + V-ing.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'At 10 AM tomorrow, I will fly to London.',
      correct: 'At 10 AM tomorrow, I will be flying to London.',
      hindi: 'जब भविष्य में किसी निश्चित समय पर कोई काम चल रहा होगा, तो Future Continuous (will be flying) लगाते हैं, Future Simple नहीं।',
      reason: 'Future Simple denotes a start or entire action, whereas a specific time marker ("At 10 AM") demands the continuous aspect ("will be flying") to show it is mid-flight.'
    },
    {
      incorrect: 'She will be arrive soon.',
      correct: 'She will arrive soon. OR She will be arriving soon.',
      hindi: '"will be" के बाद base verb (arrive) नहीं आ सकती; या तो "will arrive" बोलें या "will be arriving"।',
      reason: 'After "will be", the main verb must take the -ing form. A bare base verb after "will be" is ungrammatical in active voice.'
    },
    {
      incorrect: 'Will you be understanding the problem?',
      correct: 'Will you understand the problem?',
      hindi: '"Understand" एक stative verb है; इसमें continuous form (-ing) नहीं लगता।',
      reason: 'Stative verbs like understand, know, want cannot be used in the Future Continuous.'
    }
  ],
  realLifeExamples: [
    { situation: 'Travel Progress', english: 'At 8:00 PM tonight, we will be driving through the Western Ghats.', hindi: 'आज रात 8:00 बजे, हम पश्चिमी घाट से होकर गाड़ी चला रहे होंगे।' },
    { situation: 'Office Collaboration', english: 'Our engineering lead will be reviewing your pull request between 2:00 PM and 4:00 PM.', hindi: 'हमारे इंजीनियरिंग लीड दोपहर 2:00 से 4:00 बजे के बीच आपकी पुल रिक्वेस्ट की समीक्षा कर रहे होंगे।' },
    { situation: 'Polite Inquiry', english: 'Will you be using your laptop during the flight, or can I place it in the overhead bin?', hindi: 'क्या आप उड़ान के दौरान अपने लैपटॉप का उपयोग कर रहे होंगे, या मैं इसे ओवरहेड बिन में रख सकता हूँ?' },
    { situation: 'Global Timezone Coordination', english: 'When our New York office opens, we will be concluding our workday in Mumbai.', hindi: 'जब हमारा न्यूयॉर्क कार्यालय खुलेगा, तब हम मुंबई में अपने कार्यदिवस का समापन कर रहे होंगे।' }
  ],
  conversations: [
    {
      context: 'Team Coordination for Tomorrow\'s Client Demo',
      contextHindi: 'कल के क्लाइंट डेमो के लिए दो सहयोगियों का समन्वय',
      lines: [
        { speaker: 'Shreya', english: 'What will you be doing around 11:00 AM tomorrow, Kunal?', hindi: 'कुणाल, कल सुबह करीब 11:00 बजे तुम क्या कर रहे होगे?' },
        { speaker: 'Kunal', english: 'I will be testing the live payment gateway on the sandbox environment.', hindi: 'मैं सैंडबॉक्स वातावरण पर लाइव पेमेंट गेटवे का परीक्षण कर रहा हूँगा।' },
        { speaker: 'Shreya', english: 'Will you be sharing your screen during the presentation, or should I drive the slides?', hindi: 'क्या आप प्रस्तुति के दौरान अपनी स्क्रीन साझा कर रहे होंगे, या मुझे स्लाइड चलानी चाहिए?' },
        { speaker: 'Kunal', english: 'I will be narrating the architecture while you are demonstrating the user interface.', hindi: 'जब आप यूजर इंटरफेस का प्रदर्शन कर रही होंगी, तब मैं आर्किटेक्चर का वर्णन कर रहा हूँगा।' }
      ]
    },
    {
      context: 'Friends Coordinating Travel Plans',
      contextHindi: 'यात्रा योजना पर दो दोस्तों की बातचीत',
      lines: [
        { speaker: 'Manav', english: 'Will you be traveling by train or taking a flight to Jaipur this weekend?', hindi: 'क्या तुम इस सप्ताहांत ट्रेन से यात्रा कर रहे होगे या जयपुर के लिए फ्लाइट ले रहे होगे?' },
        { speaker: 'Aryan', english: 'I will be driving with my family on the new expressway early Saturday morning.', hindi: 'मैं शनिवार सुबह जल्दी नए एक्सप्रेसवे पर अपने परिवार के साथ गाड़ी चला रहा हूँगा।' },
        { speaker: 'Manav', english: 'Awesome! We will be staying at a heritage hotel in the old city. Let\'s meet for dinner!', hindi: 'बहुत बढ़िया! हम पुराने शहर के एक हेरिटेज होटल में ठहर रहे होंगे। चलो रात के खाने पर मिलते हैं!' },
        { speaker: 'Aryan', english: 'Definitely! I will be calling you as soon as we check in.', hindi: 'ज़रूर! जैसे ही हम चेक इन करेंगे, मैं तुम्हें फोन कर रहा हूँगा।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'fc-e1',
      type: 'fill_blank',
      question: 'At midnight tonight, our technical team _____ (deploy) the core database upgrade.',
      hindiQuestion: 'आज रात 12 बजे, हमारी तकनीकी टीम कोर डेटाबेस अपग्रेड तैनात कर रही होगी।',
      options: ['will deploy', 'will be deploying', 'is deploying', 'will have deployed'],
      correctAnswer: 'will be deploying',
      explanation: 'Specific future point in time ("At midnight tonight") + ongoing activity requires Future Continuous: "will be deploying".',
      hindiExplanation: '"At midnight tonight" भविष्य में निश्चित समय का संकेत है → will be deploying।'
    },
    {
      id: 'fc-e2',
      type: 'translate',
      question: 'कल इसी समय वह अपनी नई किताब पढ़ रही होगी।',
      hindiQuestion: 'कल इसी समय वह अपनी नई किताब पढ़ रही होगी।',
      options: [
        'She will read her new book at this time tomorrow.',
        'She will be reading her new book at this time tomorrow.',
        'She is reading her new book at this time tomorrow.',
        'She was reading her new book at this time tomorrow.'
      ],
      correctAnswer: 'She will be reading her new book at this time tomorrow.',
      explanation: '"कल इसी समय + रही होगी" signifies Future Continuous: "will be reading".',
      hindiExplanation: '"कल इसी समय + रही होगी" → will be reading।'
    },
    {
      id: 'fc-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "Tomorrow afternoon, I will be fly to Singapore."',
      hindiQuestion: 'गलती पहचानें: "Tomorrow afternoon, I will be fly to Singapore."',
      options: [
        'Tomorrow afternoon, I will be flying to Singapore.',
        'Tomorrow afternoon, I will flying to Singapore.',
        'Tomorrow afternoon, I will be flew to Singapore.',
        'Tomorrow afternoon, I am will be flying to Singapore.'
      ],
      correctAnswer: 'Tomorrow afternoon, I will be flying to Singapore.',
      explanation: 'After "will be", the verb must take the -ing form ("flying"), not the base form ("fly").',
      hindiExplanation: '"will be" के बाद verb में -ing रूप (flying) आता है।'
    },
    {
      id: 'fc-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "Will you be attending the annual stakeholder banquet on Friday evening?"',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "Will you be attending the annual stakeholder banquet on Friday evening?"',
      options: ['Future Continuous', 'Future Simple', 'Present Continuous', 'Future Perfect'],
      correctAnswer: 'Future Continuous',
      explanation: '"Will + subject + be attending (V-ing)" represents the interrogative Future Continuous tense.',
      hindiExplanation: '"Will ... be attending" Future Continuous की पहचान है।'
    },
    {
      id: 'fc-e5',
      type: 'sentence_builder',
      question: 'Assemble the sentence: "They will be celebrating their anniversary tomorrow."',
      hindiQuestion: 'वाक्य बनाएं: वे कल अपनी सालगिरह मना रहे होंगे।',
      wordsPool: ['They', 'will be', 'celebrating', 'their anniversary', 'tomorrow', 'celebrate', 'are', 'celebrated'],
      correctAnswer: 'They will be celebrating their anniversary tomorrow.',
      explanation: 'Subject (They) + will be + V-ing (celebrating) + Object (their anniversary) + Time (tomorrow).',
      hindiExplanation: 'They + will be celebrating + their anniversary tomorrow।'
    },
    {
      id: 'fc-e6',
      type: 'convert',
      question: 'Convert this statement into a question: "She will be presenting the quarterly report."',
      hindiQuestion: 'प्रश्नवाचक में बदलें: "She will be presenting the quarterly report."',
      options: [
        'Will she be presenting the quarterly report?',
        'Does she be presenting the quarterly report?',
        'Is she will be presenting the quarterly report?',
        'Will she presenting the quarterly report?'
      ],
      correctAnswer: 'Will she be presenting the quarterly report?',
      explanation: 'Invert "Will" before the subject "she", maintaining "be presenting".',
      hindiExplanation: '"Will" को subject से पहले लाकर प्रश्न बनाएं: "Will she be presenting...?"'
    }
  ],
  speakingPractice: [
    { english: 'What will you be doing at 3:00 PM tomorrow afternoon?', hindi: 'कल दोपहर 3:00 बजे आप क्या कर रहे होंगे?' },
    { english: 'I will be flying over the Himalayas at this time tomorrow.', hindi: 'कल इसी समय मैं हिमालय के ऊपर से उड़ान भर रहा हूँगा।' },
    { english: 'Will you be using your office laptop over the weekend?', hindi: 'क्या आप सप्ताहांत में अपने कार्यालय के लैपटॉप का उपयोग कर रहे होंगे?' },
    { english: 'Our engineering team will be monitoring the server rollout all night.', hindi: 'हमारी इंजीनियरिंग टीम पूरी रात सर्वर रोलआउट की निगरानी कर रही होगी।' },
    { english: 'She will be hosting the annual tech conference in Bengaluru next week.', hindi: 'वह अगले सप्ताह बेंगलुरु में वार्षिक तकनीकी सम्मेलन की मेजबानी कर रही होगी।' }
  ],
  keySignalWords: ['at this time tomorrow', 'at 8 PM tonight', 'this time next week', 'all afternoon tomorrow', 'in the meantime'],
  hindiKeySignalWords: ['कल इसी समय', 'आज रात 8 बजे', 'अगले हफ्ते इसी समय', 'कल दोपहर भर', 'इस बीच']
};

// ─────────────────────────────────────────────
// 11. FUTURE PERFECT
// ─────────────────────────────────────────────
const futurePerfect: TenseData = {
  id: 'future-perfect',
  name: 'Future Perfect',
  hindiName: 'पूर्ण भविष्य काल (चुका होगा, चुकी होगी, चुके होंगे)',
  category: 'future',
  cefrLevel: 'B2',
  color: 'violet',
  colorHex: '#7C3AED',
  definition: 'We use the Future Perfect to talk about an action that will be completed and finished before a specific deadline or point in time in the future.',
  hindiDefinition: 'Future Perfect का उपयोग उन क्रियाओं के लिए किया जाता है जो भविष्य में किसी निश्चित समय-सीमा (deadline) या किसी अन्य घटना से पहले पूरी हो चुकी होंगी। इसमें अक्सर "By" (तक) जैसे शब्द (जैसे: By tomorrow, By 2030) आते हैं। हिंदी में: "चुका होगा, चुकी होगी, चुके होंगे, कर लिया होगा"।',
  whenToUse: [
    'An action that will be completed before a specific future deadline (e.g., By December, I will have finished my master\'s degree.)',
    'Showing that something will happen prior to another future event (e.g., When you arrive, I will have cooked dinner.)',
    'Project deadlines and milestones with "by the end of...", "by next month", "by 2030"'
  ],
  hindiWhenToUse: [
    'भविष्य की किसी निश्चित समय-सीमा से पहले समाप्त हो चुका काम (जैसे: दिसंबर तक, मैं अपनी मास्टर डिग्री पूरी कर चुका हूँगा।)',
    'भविष्य की किसी अन्य घटना से पहले पूरा होना (जैसे: जब तुम आओगे, मैं रात का खाना बना चुका हूँगा।)',
    'प्रोजेक्ट की समय-सीमा और मील के पत्थर ("By 5 PM", "By next week" के साथ)'
  ],
  formula: {
    positive: 'Subject + will have + V3 (Past Participle) + Object + by + Time',
    negative: 'Subject + will not have (won\'t have) + V3 + Object + by + Time',
    interrogative: 'Will + Subject + have + V3 + Object + by + Time ?',
    wh: 'WH Word + will + Subject + have + V3 + by + Time ?'
  },
  helpingVerbs: [
    { verb: 'Will have', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) without any variation.' }
  ],
  verbForms: {
    v1: 'Base Form (complete, build, graduate)',
    v1Example: 'complete',
    v2: 'Past (completed, built, graduated)',
    v2Example: 'completed',
    v3: 'Past Participle (completed, built, graduated)',
    v3Example: 'completed',
    ving: 'Continuous (completing, building, graduating)',
    vingExample: 'completing'
  },
  positives: [
    {
      english: 'By next Friday, I will have submitted my final engineering dissertation.',
      hindi: 'अगले शुक्रवार तक, मैं अपना अंतिम इंजीनियरिंग शोध प्रबंध जमा कर चुका हूँगा।',
      helpingVerb: 'will have',
      mainVerb: 'submitted',
      explanation: '"By next Friday" establishes the future deadline; "will have submitted" represents completion before that deadline.',
      whyStructure: 'Future deadline preposition "By" pairs with modal compound "will have + V3" to confirm completion before the date.',
      level: 'beginner'
    },
    {
      english: 'She will have negotiated all contract clauses before the executive board convenes.',
      hindi: 'कार्यकारी बोर्ड की बैठक से पहले वह अनुबंध के सभी खंडों पर बातचीत पूरी कर चुकी होगी।',
      helpingVerb: 'will have',
      mainVerb: 'negotiated',
      explanation: 'Completion prior to a future event ("before the board convenes" - Present Simple).',
      whyStructure: 'Action completed prior to another future milestone demands Future Perfect ("will have negotiated").',
      level: 'intermediate'
    },
    {
      english: 'Our cloud platform will have processed over one billion financial transactions by the end of this fiscal year.',
      hindi: 'इस वित्तीय वर्ष के अंत तक हमारा क्लाउड प्लेटफ़ॉर्म एक अरब से अधिक वित्तीय लेनदेन को संसाधित कर चुका होगा।',
      helpingVerb: 'will have',
      mainVerb: 'processed',
      explanation: 'Scale milestone achieved by deadline: "will have processed" + "by the end of this fiscal year".',
      whyStructure: 'Institutional volume projection achieved prior to year-end requires "will have + V3".',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'We will not have completed the server migration by 6:00 PM today.',
      hindi: 'हम आज शाम 6:00 बजे तक सर्वर माइग्रेशन पूरा नहीं कर चुके होंगे।',
      helpingVerb: 'will not have',
      mainVerb: 'completed',
      explanation: '"will not have" (won\'t have) + V3 "completed" indicates the deadline won\'t be met.',
      whyStructure: 'Negative modal compound "will not have + V3" explicitly signals an unachievable deadline.',
      level: 'beginner'
    },
    {
      english: 'The development team will not have finalized the security audit before the product launch date.',
      hindi: 'उत्पाद लॉन्च की तारीख से पहले डेवलपमेंट टीम सुरक्षा ऑडिट को अंतिम रूप नहीं दे चुकी होगी।',
      helpingVerb: 'will not have',
      mainVerb: 'finalized',
      explanation: '"will not have finalized" before future launch date.',
      whyStructure: 'Identifies an incomplete regulatory dependency prior to commercial release.',
      level: 'intermediate'
    },
    {
      english: 'The data science pipeline will not have ingested all legacy records before the compliance deadline expires.',
      hindi: 'अनुपालन समय सीमा समाप्त होने से पहले डेटा साइंस पाइपलाइन सभी लीगेसी रिकॉर्ड को शामिल नहीं कर चुकी होगी।',
      helpingVerb: 'will not have',
      mainVerb: 'ingested',
      explanation: 'Incomplete data ingestion before statutory deadline.',
      whyStructure: 'Technical deadline risk articulated through negative Future Perfect.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Will you have finished the code review by tomorrow morning?',
      hindi: 'क्या आप कल सुबह तक कोड समीक्षा पूरी कर चुके होंगे?',
      helpingVerb: 'Will ... have',
      mainVerb: 'finished',
      explanation: 'Invert "Will" before "you" followed by "have finished" + "by tomorrow morning".',
      whyStructure: 'Inverted "Will" inquires whether completion will precede the morning deadline.',
      level: 'beginner'
    },
    {
      english: 'Will she have defended her doctoral thesis before the winter holidays commence?',
      hindi: 'क्या सर्दियों की छुट्टियां शुरू होने से पहले वह अपनी डॉक्टरेट थीसिस का बचाव कर चुकी होगी?',
      helpingVerb: 'Will ... have',
      mainVerb: 'defended',
      explanation: '"Will" + she + "have defended" before holiday commencement.',
      whyStructure: 'Inverted auxiliary "Will" checks if academic completion precedes the holidays.',
      level: 'intermediate'
    },
    {
      english: 'Will the infrastructure team have provisioned the multi-region failover cluster before the high-traffic sale?',
      hindi: 'क्या उच्च-ट्रैफ़िक बिक्री से पहले इन्फ्रास्ट्रक्चर टीम ने मल्टी-रीजन फ़ेलओवर क्लस्टर का प्रावधान कर लिया होगा?',
      helpingVerb: 'Will ... have',
      mainVerb: 'provisioned',
      explanation: '"Will" + technical team + "have provisioned".',
      whyStructure: 'Inverted modal validates infrastructure readiness prior to peak commercial demand.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'How many modules will you have completed by the end of this month?',
      hindi: 'इस महीने के अंत तक आप कितने मॉड्यूल पूरे कर चुके होंगे?',
      helpingVerb: 'will ... have',
      mainVerb: 'completed',
      explanation: 'Quantifier WH phrase + will + subject "you" + have completed + by deadline.',
      whyStructure: 'Quantitative WH phrase assesses progress expected prior to month-end.',
      level: 'beginner'
    },
    {
      english: 'Where will the enterprise have deployed its secondary data centers by 2030?',
      hindi: '2030 तक एंटरप्राइज अपने द्वितीयक डेटा केंद्र कहाँ तैनात कर चुका होगा?',
      helpingVerb: 'will ... have',
      mainVerb: 'deployed',
      explanation: 'WH word "Where" + will + subject + have deployed + "by 2030".',
      whyStructure: 'Spatial WH query examines strategic geographic expansion prior to 2030.',
      level: 'intermediate'
    },
    {
      english: 'What architectural milestones will the engineering organization have achieved before the Series B funding round?',
      hindi: 'सीरीज़ बी फंडिंग राउंड से पहले इंजीनियरिंग संगठन किन वास्तुशिल्प मील के पत्थरों को हासिल कर चुका होगा?',
      helpingVerb: 'will ... have',
      mainVerb: 'achieved',
      explanation: 'WH object phrase + will + subject + have achieved + before funding round.',
      whyStructure: 'Compound interrogative object phrase assesses readiness prior to an investment round.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'By next year, I will finish my degree.',
      correct: 'By next year, I will have finished my degree.',
      hindi: 'जब "By + भविष्य का समय" (By next year, By tomorrow) दिया हो, तो Future Perfect (will have finished) लगाते हैं, Future Simple नहीं।',
      reason: 'The time marker "By + future time" denotes a deadline, which grammatically mandates the completion aspect of the Future Perfect ("will have + V3").'
    },
    {
      incorrect: 'She will has completed the work by 5 PM.',
      correct: 'She will have completed the work by 5 PM.',
      hindi: 'Will के बाद कभी "has" नहीं आता; सभी कर्ताओं (he/she/they) के साथ केवल "will have" आता है।',
      reason: 'After the modal auxiliary "will", the bare auxiliary must be "have". "Will has" is always grammatically incorrect.'
    },
    {
      incorrect: 'By the time you will arrive, I will have cooked dinner.',
      correct: 'By the time you arrive, I will have cooked dinner.',
      hindi: '"By the time" वाले हिस्से में will नहीं आता; वहाँ Present Simple (arrive) आता है।',
      reason: 'In time clauses starting with "by the time", use Present Simple ("you arrive"), not "will arrive".'
    }
  ],
  realLifeExamples: [
    { situation: 'Educational Milestone', english: 'By July, she will have completed her MBA from IIM Ahmedabad.', hindi: 'जुलाई तक, वह आईआईएम अहमदाबाद से अपना एमबीए पूरा कर चुकी होगी।' },
    { situation: 'Project Delivery Commitment', english: 'Our engineering team will have deployed all microservices before the commercial launch date.', hindi: 'वाणिज्यिक लॉन्च की तारीख से पहले हमारी इंजीनियरिंग टीम सभी माइक्रोसर्विसेज को तैनात कर चुकी होगी।' },
    { situation: 'Financial Planning', english: 'By the time he turns thirty, he will have cleared all his educational loans.', hindi: 'जब तक वह तीस वर्ष का होगा, तब तक वह अपने सभी शिक्षा ऋण चुका चुका होगा।' },
    { situation: 'Corporate Scale', english: 'By next quarter, our application will have onboarded over 500,000 active Indian learners.', hindi: 'अगली तिमाही तक, हमारा एप्लिकेशन 500,000 से अधिक सक्रिय भारतीय शिक्षार्थियों को जोड़ चुका होगा।' }
  ],
  conversations: [
    {
      context: 'Quarterly Planning / Project Delivery Discussion',
      contextHindi: 'प्रोजेक्ट डिलीवरी और डेडलाइन पर दो सहकर्मियों की बातचीत',
      lines: [
        { speaker: 'Alok', english: 'Pankaj, will we have completed the database migration before the festive season sale starts?', hindi: 'पंकज, क्या त्योहारी सीज़न की बिक्री शुरू होने से पहले हम डेटाबेस माइग्रेशन पूरा कर चुके होंगे?' },
        { speaker: 'Pankaj', english: 'Yes, by October 15th, our infrastructure team will have deployed and tested all redundant clusters.', hindi: 'हाँ, 15 अक्टूबर तक हमारी इन्फ्रास्ट्रक्चर टीम सभी रिडंडेंट क्लस्टर्स को तैनात और परीक्षण कर चुकी होगी।' },
        { speaker: 'Alok', english: 'What about the third-party payment gateway integration?', hindi: 'थर्ड-पार्टी पेमेंट गेटवे इंटीग्रेशन का क्या?' },
        { speaker: 'Pankaj', english: 'Our backend engineers will have integrated and certified the payment APIs by the end of next week.', hindi: 'हमारे बैकएंड इंजीनियर अगले सप्ताह के अंत तक भुगतान एपीआई को एकीकृत और प्रमाणित कर चुके होंगे।' }
      ]
    },
    {
      context: 'Friends Discussing Career and Life Goals',
      contextHindi: 'करियर और भविष्य के लक्ष्यों पर दो दोस्तों की चर्चा',
      lines: [
        { speaker: 'Bhavna', english: 'Where do you see yourself in three years, Meera?', hindi: 'मीरा, तुम तीन साल में खुद को कहाँ देखती हो?' },
        { speaker: 'Meera', english: 'By 2029, I will have completed my master\'s in data science and published my first machine learning research paper.', hindi: '2029 तक, मैं डेटा साइंस में अपनी मास्टर्स पूरी कर चुकी हूँगी और अपना पहला मशीन लर्निंग रिसर्च पेपर प्रकाशित कर चुकी हूँगी।' },
        { speaker: 'Bhavna', english: 'That is such a clear vision! Will you have started your own tech advisory firm by then?', hindi: 'यह कितना स्पष्ट दृष्टिकोण है! क्या तब तक तुम अपनी खुद की तकनीकी सलाहकार फर्म शुरू कर चुकी होगी?' },
        { speaker: 'Meera', english: 'I hope so! If everything aligns, I will have acquired my initial corporate clients by that time.', hindi: 'मुझे ऐसी ही उम्मीद है! अगर सब कुछ ठीक रहा, तो उस समय तक मैं अपने शुरुआती कॉर्पोरेट ग्राहक हासिल कर चुकी हूँगी।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'fup-e1',
      type: 'fill_blank',
      question: 'By next December, she _____ (complete) her five-year tenure as Chief Technology Officer.',
      hindiQuestion: 'अगले दिसंबर तक, वह मुख्य प्रौद्योगिकी अधिकारी के रूप में अपना पांच साल का कार्यकाल पूरा कर चुकी होगी।',
      options: ['will complete', 'will have completed', 'will be completing', 'completes'],
      correctAnswer: 'will have completed',
      explanation: '"By next December" is a future deadline that demands Future Perfect: "will have completed".',
      hindiExplanation: '"By next December" भविष्य की समय-सीमा है → will have completed।'
    },
    {
      id: 'fup-e2',
      type: 'translate',
      question: 'वह शाम 6:00 बजे से पहले अपना सारा काम खत्म कर चुकी होगी।',
      hindiQuestion: 'वह शाम 6:00 बजे से पहले अपना सारा काम खत्म कर चुकी होगी।',
      options: [
        'She will have finished all her work before 6:00 PM.',
        'She will finish all her work before 6:00 PM.',
        'She is finishing all her work before 6:00 PM.',
        'She will has finished all her work before 6:00 PM.'
      ],
      correctAnswer: 'She will have finished all her work before 6:00 PM.',
      explanation: '"शाम 6:00 बजे से पहले + चुकी होगी" signifies Future Perfect: "will have finished".',
      hindiExplanation: '"से पहले + चुकी होगी" → will have finished।'
    },
    {
      id: 'fup-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "She will has graduated by July 2026."',
      hindiQuestion: 'गलती पहचानें: "She will has graduated by July 2026."',
      options: [
        'She will have graduated by July 2026.',
        'She will graduated by July 2026.',
        'She has will graduated by July 2026.',
        'She will be graduated by July 2026.'
      ],
      correctAnswer: 'She will have graduated by July 2026.',
      explanation: 'Never use "has" after modal "will". The correct auxiliary is always "will have".',
      hindiExplanation: '"will" के बाद कभी "has" नहीं आता; हमेशा "will have" आता है।'
    },
    {
      id: 'fup-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "By 2030, electric vehicles will have replaced majority of diesel buses in the city."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "By 2030, electric vehicles will have replaced majority of diesel buses in the city."',
      options: ['Future Perfect', 'Future Simple', 'Present Perfect', 'Future Continuous'],
      correctAnswer: 'Future Perfect',
      explanation: '"will have replaced" paired with deadline "By 2030" indicates the Future Perfect tense.',
      hindiExplanation: '"will have + V3" और "By 2030" Future Perfect की पहचान है।'
    },
    {
      id: 'fup-e5',
      type: 'sentence_builder',
      question: 'Assemble the sentence: "We will have reached Delhi by sunset."',
      hindiQuestion: 'वाक्य बनाएं: हम सूर्यास्त तक दिल्ली पहुँच चुके होंगे।',
      wordsPool: ['We', 'will have', 'reached', 'Delhi', 'by sunset', 'reach', 'reaching', 'are'],
      correctAnswer: 'We will have reached Delhi by sunset.',
      explanation: 'Subject (We) + will have + V3 (reached) + Delhi + by sunset.',
      hindiExplanation: 'We + will have reached + Delhi by sunset।'
    },
    {
      id: 'fup-e6',
      type: 'convert',
      question: 'Convert into a question: "She will have completed the report by Friday."',
      hindiQuestion: 'प्रश्नवाचक में बदलें: "She will have completed the report by Friday."',
      options: [
        'Will she have completed the report by Friday?',
        'Does she will have completed the report by Friday?',
        'Will she has completed the report by Friday?',
        'Has she will completed the report by Friday?'
      ],
      correctAnswer: 'Will she have completed the report by Friday?',
      explanation: 'Invert "Will" before subject "she" while retaining "have completed".',
      hindiExplanation: '"Will" को subject से पहले लाकर प्रश्न बनाएं: "Will she have completed...?"'
    }
  ],
  speakingPractice: [
    { english: 'By next Friday, our engineering team will have deployed the core security updates.', hindi: 'अगले शुक्रवार तक, हमारी इंजीनियरिंग टीम मुख्य सुरक्षा अपडेट तैनात कर चुकी होगी।' },
    { english: 'Will you have completed the software architecture review before the client meeting?', hindi: 'क्या आप क्लाइंट मीटिंग से पहले सॉफ़्टवेयर आर्किटेक्चर समीक्षा पूरी कर चुके होंगे?' },
    { english: 'She will have defended her doctoral research paper by the end of this semester.', hindi: 'वह इस सेमेस्टर के अंत तक अपने डॉक्टरेट शोध पत्र का बचाव कर चुकी होगी।' },
    { english: 'By 2030, renewable energy will have transformed India\'s power infrastructure.', hindi: '2030 तक, नवीकरणीय ऊर्जा भारत के बिजली बुनियादी ढांचे को बदल चुकी होगी।' },
    { english: 'We will not have finished the database migration before the scheduled midnight cutoff.', hindi: 'हम निर्धारित मध्यरात्रि कटऑफ से पहले डेटाबेस माइग्रेशन पूरा नहीं कर चुके होंगे।' }
  ],
  keySignalWords: ['by tomorrow', 'by next week', 'by 2030', 'by the time', 'by the end of this month', 'before next Monday'],
  hindiKeySignalWords: ['कल तक (by tomorrow)', 'अगले हफ्ते तक', '2030 तक', 'उस समय तक (by the time)', 'इस महीने के अंत तक', 'अगले सोमवार से पहले']
};

// ─────────────────────────────────────────────
// 12. FUTURE PERFECT CONTINUOUS
// ─────────────────────────────────────────────
const futurePerfectContinuous: TenseData = {
  id: 'future-perfect-continuous',
  name: 'Future Perfect Continuous',
  hindiName: 'पूर्णापूर्ण भविष्य काल (से ... रहा होगा/रही होगी/रहे होंगे)',
  category: 'future',
  cefrLevel: 'C1',
  color: 'violet',
  colorHex: '#7C3AED',
  definition: 'We use the Future Perfect Continuous to look ahead to a specific future point in time and project how long an ongoing activity will have been in progress up to that point.',
  hindiDefinition: 'Future Perfect Continuous का उपयोग भविष्य के किसी निश्चित बिंदु तक किसी कार्य के निरंतर चलते रहने की अवधि (duration) को दर्शाने के लिए किया जाता है। इसमें भविष्य की एक समय-सीमा (जैसे: By next month) और कुल अवधि (जैसे: for five years) दोनों एक साथ आते हैं। हिंदी में: "से ... रहा होगा/रही होगी/रहे होंगे"।',
  whenToUse: [
    'Projecting how long an ongoing action will have continued up to a specific future point (e.g., By next year, I will have been working here for a decade.)',
    'Emphasizing continuous effort and duration prior to a future deadline (e.g., She will have been studying for eight hours by the time the exam starts.)',
    'Combining a future milestone ("By next month...") with a duration marker ("for five years...")'
  ],
  hindiWhenToUse: [
    'भविष्य के किसी निश्चित बिंदु तक किसी कार्य के जारी रहने की अवधि बताना (जैसे: अगले साल तक, मैं यहाँ एक दशक से काम कर रहा हूँगा।)',
    'भविष्य की किसी घटना से पहले निरंतर प्रयास या समय की लंबाई पर ज़ोर देना (जैसे: परीक्षा शुरू होने तक वह आठ घंटे से पढ़ाई कर रही होगी।)',
    'भविष्य की समय-सीमा ("By...") और अवधि ("for...") का संयोजन'
  ],
  formula: {
    positive: 'Subject + will have been + V-ing + Object + for + Duration + by + Time',
    negative: 'Subject + will not have been (won\'t have been) + V-ing + Object + for + Duration',
    interrogative: 'Will + Subject + have been + V-ing + Object + for + Duration + by + Time ?',
    wh: 'How long + will + Subject + have been + V-ing + by + Time ?'
  },
  helpingVerbs: [
    { verb: 'Will have been', usage: 'Used with ALL subjects (I, you, he, she, it, we, they) without any variation.' }
  ],
  verbForms: {
    v1: 'Base Form (live, teach, work)',
    v1Example: 'live',
    v2: 'Past (lived, taught, worked)',
    v2Example: 'lived',
    v3: 'Past Participle (lived, taught, worked)',
    v3Example: 'lived',
    ving: 'Continuous (living, teaching, working)',
    vingExample: 'living'
  },
  positives: [
    {
      english: 'By next November, I will have been working at this company for five years.',
      hindi: 'अगले नवंबर तक, मैं इस कंपनी में पांच साल से काम कर रहा हूँगा।',
      helpingVerb: 'will have been',
      mainVerb: 'working',
      explanation: '"By next November" (future milestone) + "will have been working" + "for five years" (duration).',
      whyStructure: 'Future temporal milestone + "will have been" + V-ing + duration clause projects continuous service length.',
      level: 'beginner'
    },
    {
      english: 'By the time she completes her residency, she will have been practicing medicine for eight continuous years.',
      hindi: 'जब तक वह अपनी रेजीडेंसी पूरी करेगी, तब तक वह लगातार आठ वर्षों से चिकित्सा का अभ्यास कर रही होगी।',
      helpingVerb: 'will have been',
      mainVerb: 'practicing',
      explanation: 'Future milestone ("By the time she completes..." - Present Simple) + "will have been practicing" for eight years.',
      whyStructure: 'Subordinate future clause in Present Simple paired with main clause in Future Perfect Continuous.',
      level: 'intermediate'
    },
    {
      english: 'By 2030, our core artificial intelligence model will have been learning from real-time customer interactions for a decade.',
      hindi: '2030 तक, हमारा मुख्य एआई मॉडल एक दशक से वास्तविक समय के ग्राहक इंटरैक्शन से सीख रहा होगा।',
      helpingVerb: 'will have been',
      mainVerb: 'learning',
      explanation: 'Long-term corporate AI projection: "will have been learning" over ten years by 2030.',
      whyStructure: 'Institutional vision projecting ten years of continuous automated machine learning.',
      level: 'advanced'
    }
  ],
  negatives: [
    {
      english: 'By the time the project ends, we will not have been collaborating for even a full year.',
      hindi: 'जब तक प्रोजेक्ट खत्म होगा, तब तक हम पूरे एक साल से भी सहयोग नहीं कर रहे होंगे।',
      helpingVerb: 'will not have been',
      mainVerb: 'collaborating',
      explanation: '"will not have been" + V-ing "collaborating". Demonstrates that duration falls short.',
      whyStructure: 'Negative modal compound "will not have been + V-ing" confirms duration shortfall.',
      level: 'beginner'
    },
    {
      english: 'The development team will not have been maintaining that legacy codebase for long before its scheduled decommissioning.',
      hindi: 'निर्धारित डीकमीशनिंग से पहले डेवलपमेंट टीम उस लीगेसी कोडबेस को लंबे समय तक मेंटेन नहीं कर रही होगी।',
      helpingVerb: 'will not have been',
      mainVerb: 'maintaining',
      explanation: 'Limited duration prior to scheduled shutdown.',
      whyStructure: 'Negation emphasizes that engineering investment remains short-lived before retirement.',
      level: 'intermediate'
    },
    {
      english: 'The data pipelines will not have been ingesting production payloads for sufficient time to establish baseline statistical confidence.',
      hindi: 'आधारभूत सांख्यिकीय विश्वास स्थापित करने के लिए डेटा पाइपलाइन पर्याप्त समय से उत्पादन पेलोड को शामिल नहीं कर रही होंगी।',
      helpingVerb: 'will not have been',
      mainVerb: 'ingesting',
      explanation: 'Duration will not be long enough for statistical validity by the deadline.',
      whyStructure: 'Technical risk analysis stating telemetry duration will be inadequate by the target date.',
      level: 'advanced'
    }
  ],
  interrogatives: [
    {
      english: 'Will you have been living in Delhi for ten years by next July?',
      hindi: 'क्या आप अगले जुलाई तक दस साल से दिल्ली में रह रहे होंगे?',
      helpingVerb: 'Will ... have been',
      mainVerb: 'living',
      explanation: 'Invert "Will" before "you" followed by "have been living" + duration + future date.',
      whyStructure: 'Inverted "Will" investigates residency milestone duration at a future calendar date.',
      level: 'beginner'
    },
    {
      english: 'Will she have been leading the research lab for five full years by the time the grant renews?',
      hindi: 'जब तक अनुदान का नवीनीकरण होगा, क्या वह पूरे पांच वर्षों से शोध प्रयोगशाला का नेतृत्व कर रही होगी?',
      helpingVerb: 'Will ... have been',
      mainVerb: 'leading',
      explanation: '"Will" + she + "have been leading" + duration + before grant renewal.',
      whyStructure: 'Inverted auxiliary checks leadership tenure prior to contract renewal.',
      level: 'intermediate'
    },
    {
      english: 'Will the microservices architecture have been serving production workloads for six continuous months before the compliance audit?',
      hindi: 'क्या अनुपालन ऑडिट से पहले माइक्रोसर्विसेज आर्किटेक्चर छह महीने से लगातार प्रोडक्शन वर्कलोड की सेवा कर रहा होगा?',
      helpingVerb: 'Will ... have been',
      mainVerb: 'serving',
      explanation: '"Will" + technical architecture + "have been serving".',
      whyStructure: 'Inverted modal verifies operational maturity duration prior to an audit.',
      level: 'advanced'
    }
  ],
  whQuestions: [
    {
      english: 'How long will you have been studying English by the end of this year?',
      hindi: 'इस वर्ष के अंत तक आप कितने समय से अंग्रेज़ी सीख रहे होंगे?',
      helpingVerb: 'will ... have been',
      mainVerb: 'studying',
      explanation: '"How long" asks for projected duration + will + you + have been studying + by deadline.',
      whyStructure: 'Duration question "How long" triggers auxiliary inversion "will you have been" + V-ing.',
      level: 'beginner'
    },
    {
      english: 'How many years will she have been managing global accounts by the time she receives the partner promotion?',
      hindi: 'पार्टनर पदोन्नति प्राप्त करने तक वह कितने वर्षों से वैश्विक खातों का प्रबंधन कर रही होगी?',
      helpingVerb: 'will ... have been',
      mainVerb: 'managing',
      explanation: 'Quantified time WH phrase + will + she + have been managing.',
      whyStructure: 'Quantitative tenure query assessing management experience prior to promotion.',
      level: 'intermediate'
    },
    {
      english: 'For how long will the engineering organization have been testing quantum encryption protocols before the national rollout?',
      hindi: 'राष्ट्रीय रोलआउट से पहले इंजीनियरिंग संगठन कितने समय से क्वांटम एन्क्रिप्शन प्रोटोकॉल का परीक्षण कर रहा होगा?',
      helpingVerb: 'will ... have been',
      mainVerb: 'testing',
      explanation: 'Duration prepositional WH phrase + will + subject + have been testing.',
      whyStructure: 'Formal duration query "For how long" + inverted modal + subject + have been + V-ing.',
      level: 'advanced'
    }
  ],
  commonMistakes: [
    {
      incorrect: 'By 2030, I will be working here for ten years.',
      correct: 'By 2030, I will have been working here for ten years.',
      hindi: 'जब "By + भविष्य का समय" और "for + अवधि" दोनों साथ आएं, तो Future Perfect Continuous (will have been working) लगाते हैं, केवल Future Continuous नहीं।',
      reason: 'Future Continuous ("will be working") only indicates that an action is in progress. To express the duration of ongoing work up to a future point, you must use Future Perfect Continuous.'
    },
    {
      incorrect: 'By next year, she will have been knowing me for five years.',
      correct: 'By next year, she will have known me for five years.',
      hindi: '"Know" में -ing नहीं लगता; इसलिए Future Perfect (will have known) का उपयोग करें।',
      reason: 'Stative verbs like know, believe, like cannot take -ing. Use the standard Future Perfect ("will have + V3") instead.'
    },
    {
      incorrect: 'She will has been working here for five years.',
      correct: 'She will have been working here for five years.',
      hindi: 'Will के बाद कभी "has" नहीं आता; हमेशा "will have been" आता है।',
      reason: 'The modal auxiliary "will" strictly governs the bare infinitive "have". "Will has" is ungrammatical across all subjects.'
    }
  ],
  realLifeExamples: [
    { situation: 'Career Longevity Milestone', english: 'By next August, Dr. Sharma will have been teaching computer science at Delhi University for twenty-five years.', hindi: 'अगले अगस्त तक, डॉ. शर्मा पच्चीस वर्षों से दिल्ली विश्वविद्यालय में कंप्यूटर विज्ञान पढ़ा रहे होंगे।' },
    { situation: 'Residency / Living Experience', english: 'By this December, we will have been living in our Bengaluru apartment for a full decade.', hindi: 'इस दिसंबर तक, हम अपने बेंगलुरु अपार्टमेंट में पूरे एक दशक से रह रहे होंगे।' },
    { situation: 'Corporate Service', english: 'By the time the merger concludes, our executive leadership will have been negotiating terms for fourteen months.', hindi: 'जब तक विलय संपन्न होगा, तब तक हमारा कार्यकारी नेतृत्व चौदह महीनों से शर्तों पर बातचीत कर रहा होगा।' },
    { situation: 'Skill Mastery', english: 'By the end of this semester, the students will have been practicing spoken English on ENGLIFY for six months.', hindi: 'इस सेमेस्टर के अंत तक, छात्र छह महीने से ENGLIFY पर स्पोकन इंग्लिश का अभ्यास कर रहे होंगे।' }
  ],
  conversations: [
    {
      context: 'Workplace Anniversary and Career Review',
      contextHindi: 'कार्यस्थल पर कार्य वर्षगांठ और करियर की समीक्षा पर बातचीत',
      lines: [
        { speaker: 'Prashant', english: 'Did you realize that by next Friday, you will have been leading this product engineering division for three full years?', hindi: 'क्या आपने महसूस किया कि अगले शुक्रवार तक, आप पूरे तीन साल से इस उत्पाद इंजीनियरिंग प्रभाग का नेतृत्व कर रहे होंगे?' },
        { speaker: 'Meenakshi', english: 'Time flies so quickly! We started with three engineers, and now we will have been managing over forty developers across two offices.', hindi: 'समय कितनी जल्दी बीत जाता है! हमने तीन इंजीनियरों के साथ शुरुआत की थी, और अब हम दो कार्यालयों में चालीस से अधिक डेवलपर्स का प्रबंधन कर रहे होंगे।' },
        { speaker: 'Prashant', english: 'Will you have been mentoring the junior architectural fellows for an entire cohort cycle by then?', hindi: 'क्या तब तक आप पूरे एक बैच चक्र के लिए जूनियर आर्किटेक्चरल फेलो को सलाह दे रही होंगी?' },
        { speaker: 'Meenakshi', english: 'Yes, their final graduation presentations will align perfectly with our anniversary milestone.', hindi: 'हाँ, उनकी अंतिम स्नातक प्रस्तुतियाँ हमारी वर्षगांठ के मील के पत्थर के साथ पूरी तरह से मेल खाएँगी।' }
      ]
    },
    {
      context: 'Friends Discussing Life Goals and Long-term Dedication',
      contextHindi: 'जीवन के दीर्घकालिक लक्ष्यों पर दो दोस्तों की चर्चा',
      lines: [
        { speaker: 'Rohit', english: 'By the time you complete your PhD in biotechnology, how long will you have been conducting laboratory research?', hindi: 'जब तुम बायोटेक्नोलॉजी में अपनी पीएचडी पूरी करोगी, तब तक तुम कितने समय से प्रयोगशाला अनुसंधान कर रही होगी?' },
        { speaker: 'Aanchal', english: 'By next summer, I will have been researching CRISPR gene-editing protocols for nearly seven years.', hindi: 'अगली गर्मियों तक, मैं लगभग सात वर्षों से CRISPR जीन-संपादन प्रोटोकॉल पर शोध कर रही हूँगी।' },
        { speaker: 'Rohit', english: 'That demands extraordinary discipline and endurance! Will you celebrate the milestone?', hindi: 'इसके लिए असाधारण अनुशासन और सहनशक्ति की आवश्यकता होती है! क्या तुम इस मील के पत्थर का जश्न मनाओगी?' },
        { speaker: 'Aanchal', english: 'Absolutely! I will take a much-deserved vacation to the hills with my family.', hindi: 'बिल्कुल! मैं अपने परिवार के साथ पहाड़ों में छुट्टियों पर जाऊँगी।' }
      ]
    }
  ],
  exercises: [
    {
      id: 'fpc-e1',
      type: 'fill_blank',
      question: 'By 2030, Professor Rao _____ (teach) at this university for 25 years.',
      hindiQuestion: '2030 तक, प्रोफेसर राव 25 साल से इस विश्वविद्यालय में पढ़ा रहे होंगे।',
      options: ['will teach', 'will have been teaching', 'will be teaching', 'will have taught'],
      correctAnswer: 'will have been teaching',
      explanation: 'Future milestone "By 2030" combined with duration "for 25 years" requires the Future Perfect Continuous: "will have been teaching".',
      hindiExplanation: '"By 2030" + "25 साल की अवधि" → will have been teaching।'
    },
    {
      id: 'fpc-e2',
      type: 'translate',
      question: 'अगले साल तक वे दस साल से साथ में व्यवसाय कर रहे होंगे।',
      hindiQuestion: 'अगले साल तक वे दस साल से साथ में व्यवसाय कर रहे होंगे।',
      options: [
        'By next year, they will have been doing business together for ten years.',
        'By next year, they will be doing business together for ten years.',
        'By next year, they will have done business together for ten years.',
        'By next year, they had been doing business together for ten years.'
      ],
      correctAnswer: 'By next year, they will have been doing business together for ten years.',
      explanation: '"By next year" (future point) + "for ten years" (duration) demands "will have been doing".',
      hindiExplanation: 'भविष्य का बिंदु (by next year) + 10 साल की अवधि → will have been doing।'
    },
    {
      id: 'fpc-e3',
      type: 'correct_mistake',
      question: 'Identify the corrected sentence: "By next month, she will has been working here for three years."',
      hindiQuestion: 'गलती पहचानें: "By next month, she will has been working here for three years."',
      options: [
        'By next month, she will have been working here for three years.',
        'By next month, she will been working here for three years.',
        'By next month, she will be worked here for three years.',
        'By next month, she have been working here for three years.'
      ],
      correctAnswer: 'By next month, she will have been working here for three years.',
      explanation: 'Always use "will have been", never "will has been". Modal "will" cannot be followed by "has".',
      hindiExplanation: '"will" के बाद कभी "has" नहीं आता; केवल "will have been" सही है।'
    },
    {
      id: 'fpc-e4',
      type: 'identify_tense',
      question: 'Which tense is used here: "By midnight, the rescue team will have been searching the collapsed mine for twenty-four continuous hours."',
      hindiQuestion: 'यहाँ कौन सा काल प्रयुक्त हुआ है: "By midnight, the rescue team will have been searching the collapsed mine for twenty-four continuous hours."',
      options: ['Future Perfect Continuous', 'Future Continuous', 'Past Perfect Continuous', 'Future Perfect'],
      correctAnswer: 'Future Perfect Continuous',
      explanation: '"will have been searching" with milestone "By midnight" and duration "for 24 hours" exemplifies the Future Perfect Continuous.',
      hindiExplanation: '"will have been + V-ing" + "By midnight" + "for 24 hours" Future Perfect Continuous की पहचान है।'
    },
    {
      id: 'fpc-e5',
      type: 'sentence_builder',
      question: 'Construct the sentence: "By next year I will have been living here for a decade."',
      hindiQuestion: 'वाक्य बनाएं: अगले साल तक मैं यहाँ एक दशक से रह रहा हूँगा।',
      wordsPool: ['By next year', 'I', 'will have been', 'living', 'here', 'for a decade', 'live', 'am', 'lived'],
      correctAnswer: 'By next year I will have been living here for a decade.',
      explanation: 'Time phrase (By next year) + I + will have been + living + here + for a decade.',
      hindiExplanation: 'By next year I will have been living here for a decade।'
    },
    {
      id: 'fpc-e6',
      type: 'convert',
      question: 'Convert into a question with "How long": "By next month, she will have been managing the project for two years."',
      hindiQuestion: 'इस वाक्य को "How long" प्रश्न में बदलें: "By next month, she will have been managing the project for two years."',
      options: [
        'How long will she have been managing the project by next month?',
        'How long is she managing the project by next month?',
        'How long will she be managing the project by next month?',
        'How long has she been managing the project by next month?'
      ],
      correctAnswer: 'How long will she have been managing the project by next month?',
      explanation: '"How long" + will + subject "she" + have been managing the project + by next month?',
      hindiExplanation: '"How long will she have been managing...?" सही प्रश्नवाचक रूप है।'
    }
  ],
  speakingPractice: [
    { english: 'By next year, I will have been learning full-stack development for two years.', hindi: 'अगले साल तक, मैं दो साल से फुल-स्टैक डेवलपमेंट सीख रहा हूँगा।' },
    { english: 'How long will you have been living in this city by the end of 2030?', hindi: '2030 के अंत तक आप कितने समय से इस शहर में रह रहे होंगे?' },
    { english: 'She will have been heading the research laboratory for a decade by next July.', hindi: 'वह अगले जुलाई तक एक दशक से अनुसंधान प्रयोगशाला का नेतृत्व कर रही होगी।' },
    { english: 'By the time the train arrives, we will have been waiting on the platform for two hours.', hindi: 'ट्रेन आने तक हम दो घंटे से प्लेटफ़ॉर्म पर इंतज़ार कर रहे होंगे।' },
    { english: 'The engineering team will have been developing this product for eighteen months by the release date.', hindi: 'रिलीज़ की तारीख तक इंजीनियरिंग टीम अठारह महीने से इस उत्पाद को विकसित कर रही होगी।' }
  ],
  keySignalWords: ['will have been + V-ing', 'by next year ... for', 'by tomorrow ... for hours', 'how long will ... have been', 'by 2030'],
  hindiKeySignalWords: ['भविष्य के बिंदु तक कितनी अवधि (by ... for ...)', 'अगले साल तक ... सालों से', 'कब से चल रहा होगा (how long will have been)']
};

// ─────────────────────────────────────────────
// MASTER EXPORTS
// ─────────────────────────────────────────────
export const ALL_TENSES: TenseData[] = [
  presentSimple,
  presentContinuous,
  presentPerfect,
  presentPerfectContinuous,
  pastSimple,
  pastContinuous,
  pastPerfect,
  pastPerfectContinuous,
  futureSimple,
  futureContinuous,
  futurePerfect,
  futurePerfectContinuous,
];

export const TENSES_BY_CATEGORY = {
  present: ALL_TENSES.filter(t => t.category === 'present'),
  past: ALL_TENSES.filter(t => t.category === 'past'),
  future: ALL_TENSES.filter(t => t.category === 'future'),
};

export const getTenseById = (id: string): TenseData | undefined =>
  ALL_TENSES.find(t => t.id === id);

import {
  DailyModalModule,
  ModalCategory,
  ModalItem,
} from '../types/modals.types';

export const MODAL_CATEGORIES: ModalCategory[] = [
  {
    id: 'ability',
    name: 'Ability & Capability',
    hindiName: 'क्षमता और योग्यता',
    description:
      'Express what you know how to do now, what you could do in the past, and real skills.',
    hindiDescription:
      'आप क्या कर सकते हैं या पहले क्या कर सकते थे, यह बताने के लिए।',
    color: 'emerald',
    modalIds: ['can', 'could'],
    comparisonTip:
      'Use "Can" for present ability ("I can drive") and "Could" for general past ability ("I could run fast as a kid").',
  },
  {
    id: 'permission',
    name: 'Permission & Requests',
    hindiName: 'अनुमति और विनम्र निवेदन',
    description:
      'Ask for permission, grant permission, or make casual to ultra-polite requests.',
    hindiDescription:
      'इजाज़त माँगने, देने या विनम्रता से अनुरोध करने के लिए।',
    color: 'cyan',
    modalIds: ['can', 'could', 'may', 'would'],
    comparisonTip:
      'Politeness ladder: Can (casual) → Could (polite) → May (formal) → Would you mind / Would you (very polite).',
  },
  {
    id: 'possibility',
    name: 'Possibility & Deduction',
    hindiName: 'संभावना और अनुमान',
    description:
      'Show how sure you are about something — from weak guesses to near certainty.',
    hindiDescription:
      'किसी बात की संभावना कम है, बराबर है या पक्की है, यह दर्शाने के लिए।',
    color: 'violet',
    modalIds: ['might', 'may', 'could', 'must', 'will'],
    comparisonTip:
      'Certainty scale: Might (25%) → Could (40%) → May (50%) → Must (95% logical deduction) → Will (100% certainty).',
  },
  {
    id: 'obligation',
    name: 'Obligation & Necessity',
    hindiName: 'अनिवार्यता और ज़रूरत',
    description:
      'Talk about strict rules, personal duties, external requirements, and things you need to do.',
    hindiDescription:
      'नियम, कर्तव्य, मजबूरी या किसी काम की आवश्यकता बताने के लिए।',
    color: 'rose',
    modalIds: ['must', 'have-to', 'need-to', 'ought-to'],
    comparisonTip:
      '"Must" shows strong personal or urgent necessity; "Have to" shows external rules; "Need to" expresses practical need.',
  },
  {
    id: 'advice',
    name: 'Advice & Warnings',
    hindiName: 'सलाह और चेतावनी',
    description:
      'Give friendly advice, moral suggestions, or strong warnings with consequences.',
    hindiDescription:
      'अच्छी सलाह देने, सही रास्ता बताने या गंभीर चेतावनी देने के लिए।',
    color: 'amber',
    modalIds: ['should', 'ought-to', 'had-better'],
    comparisonTip:
      'Use "Should" for friendly advice, "Ought to" for moral/ideal duty, and "Had better" when skipping it causes trouble.',
  },
  {
    id: 'offers_future',
    name: 'Offers, Promises & Future',
    hindiName: 'प्रस्ताव, वादा और भविष्य',
    description:
      'Make instant decisions, polite offers, invitations, promises, and express preferences.',
    hindiDescription:
      'मदद की पेशकश करने, वादा करने, पसंद बताने या भविष्य का इरादा दिखाने के लिए।',
    color: 'brand',
    modalIds: ['will', 'shall', 'would'],
    comparisonTip:
      '"Will" states decisions & promises; "Shall I/we...?" makes polite offers/suggestions; "Would" offers politely ("Would you like tea?").',
  },
  {
    id: 'past_habits',
    name: 'Past Habits & Courage',
    hindiName: 'पुरानी आदतें और हिम्मत',
    description:
      'Describe repeated habits from the past that stopped now, or express boldness and courage.',
    hindiDescription:
      'बीते समय की आदतें जो अब नहीं रहीं, या साहस/हिम्मत दिखाने के लिए।',
    color: 'amber',
    modalIds: ['used-to', 'would', 'dare'],
    comparisonTip:
      '"Used to" works for both past habits and states ("I used to live in Pune"); "Would" only works for repeated past actions.',
  },
];

export const ALL_MODALS: ModalItem[] = [
  {
    id: 'can',
    word: 'Can',
    pastOrNegativeForm: "can't / cannot",
    type: 'pure',
    cefrLevel: 'A1',
    categories: ['ability', 'permission', 'possibility'],
    color: 'emerald',
    meaning: 'Used to express present ability, informal permission, general possibility, or quick offers.',
    hindiMeaning: 'सकता है / सकती है / सकते हैं (क्षमता, अनुमति, संभावना)',
    shortTagline: 'Ability, Casual Permission & Quick Offers',
    strengthLabel: 'Present Ability · Casual',
    formula: {
      positive: 'Subject + can + V1 + Object',
      negative: "Subject + cannot (can't) + V1 + Object",
      question: 'Can + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Present Ability / Skill',
        hindiTitle: 'वर्तमान क्षमता या हुनर',
        explanation: 'Shows what someone knows how to do or is physically/mentally able to do right now.',
        example: 'She can speak four languages fluently.',
        exampleHindi: 'वह चार भाषाएँ धाराप्रवाह बोल सकती है।',
        tone: 'Core Use',
      },
      {
        title: 'Informal Permission',
        hindiTitle: 'अनौपचारिक अनुमति (दोस्त/परिवार)',
        explanation: 'Used with friends, classmates, or family to ask or give permission casually.',
        example: 'Can I borrow your charger for ten minutes?',
        exampleHindi: 'क्या मैं दस मिनट के लिए तुम्हारा चार्जर ले सकता हूँ?',
        tone: 'Informal',
      },
      {
        title: 'General Possibility',
        hindiTitle: 'सामान्य संभावना',
        explanation: 'Describes something that is generally possible or happens sometimes.',
        example: 'Mumbai traffic can be unpredictable during rain.',
        exampleHindi: 'बारिश के दौरान मुंबई का ट्रैफिक अनिश्चित हो सकता है।',
        tone: 'General Fact',
      },
      {
        title: 'Friendly Offer',
        hindiTitle: 'मदद का प्रस्ताव',
        explanation: 'Used to volunteer help immediately.',
        example: 'Can I carry those heavy bags for you?',
        exampleHindi: 'क्या मैं आपके लिए ये भारी बैग उठा सकता हूँ?',
        tone: 'Helpful',
      },
    ],
    sentences: [
      {
        id: 'can-s1',
        type: 'positive',
        english: 'I can solve this math problem without a calculator.',
        hindi: 'मैं बिना कैलकुलेटर के यह गणित का सवाल हल कर सकता हूँ।',
        situation: 'Ability',
      },
      {
        id: 'can-s2',
        type: 'negative',
        english: "He can't attend the morning meeting because his flight is delayed.",
        hindi: 'वह सुबह की मीटिंग में शामिल नहीं हो सकता क्योंकि उसकी फ्लाइट लेट है।',
        situation: 'Inability',
      },
      {
        id: 'can-s3',
        type: 'question',
        english: 'Can you explain that grammar rule one more time?',
        hindi: 'क्या आप वह व्याकरण नियम एक बार फिर समझा सकते हैं?',
        situation: 'Request',
      },
      {
        id: 'can-s4',
        type: 'conversation',
        english: 'You can sit here; this seat is completely free.',
        hindi: 'आप यहाँ बैठ सकते हैं; यह सीट बिल्कुल खाली है।',
        situation: 'Permission',
      },
    ],
    commonMistakes: [
      {
        wrong: 'She cans play the guitar very well.',
        right: 'She can play the guitar very well.',
        reason: 'Never add "-s" or "-es" to a modal verb with he/she/it.',
      },
      {
        wrong: 'I can to swim across the pool.',
        right: 'I can swim across the pool.',
        reason: 'Always use bare infinitive (V1) directly after "can", never "to + V1".',
      },
    ],
    quiz: [
      {
        id: 'can-q1',
        prompt: 'My younger brother ___ ride a bicycle without training wheels now.',
        options: ['can', 'cans', 'can to', 'maying'],
        correctAnswer: 'can',
        explanation: '"Can" stays unchanged for all subjects and takes base verb V1 ("ride").',
        hindiHint: 'वर्तमान क्षमता दिखाने के लिए "can" का प्रयोग करें।',
      },
      {
        id: 'can-q2',
        prompt: 'Choose the grammatically correct sentence:',
        options: [
          'Can she drives a manual car?',
          'Can she drive a manual car?',
          'Does she can drive a manual car?',
          'Can she to drive a manual car?',
        ],
        correctAnswer: 'Can she drive a manual car?',
        explanation: 'Questions with modals invert Subject + Modal directly and keep the main verb in V1 ("drive").',
      },
    ],
  },
  {
    id: 'could',
    word: 'Could',
    pastOrNegativeForm: "couldn't / could not",
    type: 'pure',
    cefrLevel: 'A2',
    categories: ['ability', 'permission', 'possibility'],
    color: 'cyan',
    meaning: 'Expresses past ability, polite requests/questions, and softer present or future possibility.',
    hindiMeaning: 'सकता था / पाया / क्या आप... (विनम्र निवेदन, भूतकाल की क्षमता)',
    shortTagline: 'Past Ability, Polite Requests & Soft Possibility',
    strengthLabel: 'Polite · 40% Possibility',
    formula: {
      positive: 'Subject + could + V1 + Object',
      negative: "Subject + couldn't + V1 + Object",
      question: 'Could + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Past General Ability',
        hindiTitle: 'भूतकाल की क्षमता',
        explanation: 'Describes an ability someone had regularly in the past.',
        example: 'When I lived near the beach, I could swim every morning.',
        exampleHindi: 'जब मैं समुद्र के पास रहता था, मैं हर सुबह तैर सकता था।',
        tone: 'Past',
      },
      {
        title: 'Polite Request',
        hindiTitle: 'विनम्र अनुरोध (अजनबी/ऑफिस)',
        explanation: 'Sounds much more respectful and softer than "Can" when asking for help.',
        example: 'Could you please send me the updated invoice?',
        exampleHindi: 'क्या आप कृपया मुझे अपडेट किया हुआ बिल भेज सकते हैं?',
        tone: 'Polite',
      },
      {
        title: 'Possibility / Suggestion',
        hindiTitle: 'संभावना या सुझाव',
        explanation: 'Suggests an option or something that might possibly happen.',
        example: 'We could try the new South Indian café for lunch.',
        exampleHindi: 'हम दोपहर के खाने के लिए नए साउथ इंडियन कैफे को ट्राई कर सकते हैं।',
        tone: 'Suggestion',
      },
    ],
    sentences: [
      {
        id: 'could-s1',
        type: 'positive',
        english: 'My grandfather could read newspapers without glasses even at seventy.',
        hindi: 'मेरे दादाजी सत्तर की उम्र में भी बिना चश्मे के अखबार पढ़ सकते थे।',
        situation: 'Past Ability',
      },
      {
        id: 'could-s2',
        type: 'negative',
        english: "I couldn't sleep last night because of the thunderstorm.",
        hindi: 'तूफान की वजह से मैं कल रात सो नहीं पाया।',
        situation: 'Past Inability',
      },
      {
        id: 'could-s3',
        type: 'question',
        english: 'Could you lower the volume a little, please?',
        hindi: 'क्या आप कृपया आवाज़ थोड़ी कम कर सकते हैं?',
        situation: 'Polite Request',
      },
      {
        id: 'could-s4',
        type: 'conversation',
        english: 'Wait—that ringing phone could be from the delivery rider.',
        hindi: 'रुको—बजता हुआ फोन डिलीवरी राइडर का हो सकता है।',
        situation: 'Possibility',
      },
    ],
    commonMistakes: [
      {
        wrong: 'I could to finish the report yesterday.',
        right: 'I was able to finish the report yesterday.',
        reason: 'Never use "to" after "could"; also for a single specific past achievement, "was able to" is preferred over "could".',
      },
      {
        wrong: 'Could you told me the time?',
        right: 'Could you tell me the time?',
        reason: 'Even though "could" looks past, the main verb after it must stay in V1 ("tell").',
      },
    ],
    quiz: [
      {
        id: 'could-q1',
        prompt: '___ you please pass me the salt? (Polite request at dinner)',
        options: ['Could', 'Must', 'Should', 'Dare'],
        correctAnswer: 'Could',
        explanation: '"Could" is the natural polite way to make requests.',
      },
      {
        id: 'could-q2',
        prompt: 'Before the injury, Priya ___ run 10 kilometers easily.',
        options: ['could', 'can', 'may', 'must'],
        correctAnswer: 'could',
        explanation: '"Before the injury" indicates past time, so "could" shows past ability.',
      },
    ],
  },
  {
    id: 'may',
    word: 'May',
    pastOrNegativeForm: 'may not',
    type: 'pure',
    cefrLevel: 'A2',
    categories: ['permission', 'possibility'],
    color: 'violet',
    meaning: 'Used for formal permission, ~50% possibility, and heartfelt wishes or blessings.',
    hindiMeaning: 'शायद / क्या मैं... (औपचारिक अनुमति, संभावना, शुभकामना)',
    shortTagline: 'Formal Permission, 50% Chance & Wishes',
    strengthLabel: 'Formal · ~50% Possibility',
    formula: {
      positive: 'Subject + may + V1 + Object',
      negative: 'Subject + may not + V1 + Object',
      question: 'May + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Formal Permission',
        hindiTitle: 'औपचारिक इजाज़त (क्लास/ऑफिस)',
        explanation: 'Polite, respectful way to ask teachers, bosses, or elders for permission.',
        example: 'May I come in, ma’am?',
        exampleHindi: 'क्या मैं अंदर आ सकता हूँ, मैम?',
        tone: 'Formal',
      },
      {
        title: 'Moderate Possibility (~50%)',
        hindiTitle: 'लगभग 50% संभावना',
        explanation: 'Used when something has a realistic chance of happening.',
        example: 'The train may arrive ten minutes early today.',
        exampleHindi: 'आज ट्रेन शायद दस मिनट पहले आ जाए।',
        tone: 'Uncertain',
      },
      {
        title: 'Wishes & Blessings',
        hindiTitle: 'शुभकामनाएँ और आशीर्वाद',
        explanation: 'Formal expression of good wishes for someone.',
        example: 'May you achieve every goal you dream of!',
        exampleHindi: 'ईश्वर करे आप अपने हर सपने को पूरा करें!',
        tone: 'Warm / Formal',
      },
    ],
    sentences: [
      {
        id: 'may-s1',
        type: 'positive',
        english: 'It is cloudy outside; it may rain in the evening.',
        hindi: 'बाहर बादल छाए हैं; शाम को शायद बारिश हो सकती है।',
        situation: 'Possibility',
      },
      {
        id: 'may-s2',
        type: 'negative',
        english: 'Visitors may not enter the lab without safety glasses.',
        hindi: 'आगंतुक बिना सेफ्टी चश्मे के लैब में प्रवेश नहीं कर सकते।',
        situation: 'Formal Rule',
      },
      {
        id: 'may-s3',
        type: 'question',
        english: 'May I ask a quick question about the assignment?',
        hindi: 'क्या मैं असाइनमेंट के बारे में एक छोटा सा सवाल पूछ सकता हूँ?',
        situation: 'Formal Permission',
      },
      {
        id: 'may-s4',
        type: 'conversation',
        english: 'May your journey be safe and joyful!',
        hindi: 'आपकी यात्रा सुरक्षित और आनंदमय हो!',
        situation: 'Blessing',
      },
    ],
    commonMistakes: [
      {
        wrong: 'May you can help me with this?',
        right: 'May I ask you to help me with this? / Could you help me?',
        reason: 'Never combine two modal verbs ("may" + "can") together.',
      },
      {
        wrong: 'It may rains tonight.',
        right: 'It may rain tonight.',
        reason: 'Keep the main verb in base V1 form ("rain"), without "-s".',
      },
    ],
    quiz: [
      {
        id: 'may-q1',
        prompt: '___ I take a day off tomorrow for a family function? (To your manager)',
        options: ['May', 'Must', 'Used to', 'Had better'],
        correctAnswer: 'May',
        explanation: '"May I...?" is the most formal and respectful way to ask a manager for permission.',
      },
      {
        id: 'may-q2',
        prompt: '___ you live a long and healthy life!',
        options: ['May', 'Should', 'Need', 'Have to'],
        correctAnswer: 'May',
        explanation: '"May" is used at the start of sentences to express blessings and wishes.',
      },
    ],
  },
  {
    id: 'might',
    word: 'Might',
    pastOrNegativeForm: "might not / mightn't",
    type: 'pure',
    cefrLevel: 'B1',
    categories: ['possibility'],
    color: 'violet',
    meaning: 'Expresses a weak or remote possibility (20–30% chance) or a very gentle suggestion.',
    hindiMeaning: 'शायद ही / हो सकता है कि (कम संभावना)',
    shortTagline: 'Remote Possibility (20–30%) & Gentle Ideas',
    strengthLabel: 'Weak Possibility · ~25%',
    formula: {
      positive: 'Subject + might + V1 + Object',
      negative: 'Subject + might not + V1 + Object',
      question: 'Might + Subject + V1 + Object? (rare / formal)',
    },
    uses: [
      {
        title: 'Low / Remote Possibility',
        hindiTitle: 'कम संभावना (20–30%)',
        explanation: 'Shows less certainty than "may" — something is possible, though not guaranteed.',
        example: 'I might join the weekend trek if my workload finishes.',
        exampleHindi: 'अगर मेरा काम खत्म हो गया तो शायद मैं वीकेंड ट्रेक में शामिल हो जाऊँ।',
        tone: 'Tentative',
      },
      {
        title: 'Past Speculation (might have + V3)',
        hindiTitle: 'बीते समय का अंदाज़ा',
        explanation: 'Guessing what possibly happened in the past.',
        example: 'She might have missed the bus in this rush.',
        exampleHindi: 'शायद इस भीड़ में उसकी बस छूट गई होगी।',
        tone: 'Past Guess',
      },
      {
        title: 'Gentle Suggestion',
        hindiTitle: 'हल्का सा सुझाव',
        explanation: 'Offers an idea without sounding pushy.',
        example: 'You might want to double-check the spelling before submitting.',
        exampleHindi: 'सबमिट करने से पहले आप शायद स्पेलिंग दोबारा जांचना चाहें।',
        tone: 'Soft',
      },
    ],
    sentences: [
      {
        id: 'might-s1',
        type: 'positive',
        english: 'Take an umbrella—the weather might change suddenly.',
        hindi: 'छाता ले लो—मौसम शायद अचानक बदल सकता है।',
        situation: 'Weak Possibility',
      },
      {
        id: 'might-s2',
        type: 'negative',
        english: 'Rohan might not come to dinner because he has an early flight.',
        hindi: 'रोहन शायद डिनर पर न आए क्योंकि उसकी सुबह जल्दी फ्लाइट है।',
        situation: 'Uncertain Absence',
      },
      {
        id: 'might-s3',
        type: 'conversation',
        english: 'They might have forgotten to attach the PDF file.',
        hindi: 'शायद वे पीडीएफ फाइल अटैच करना भूल गए होंगे।',
        situation: 'Past Deduction',
      },
      {
        id: 'might-s4',
        type: 'question',
        english: 'Do you think the ticket prices might drop next week?',
        hindi: 'क्या आपको लगता है कि अगले हफ्ते टिकट की कीमतें कम हो सकती हैं?',
        situation: 'Forecast',
      },
    ],
    commonMistakes: [
      {
        wrong: 'He might goes to Delhi tomorrow.',
        right: 'He might go to Delhi tomorrow.',
        reason: 'Always use V1 ("go") after "might".',
      },
      {
        wrong: 'She might not to agree with our plan.',
        right: 'She might not agree with our plan.',
        reason: 'Never place "to" after "might not".',
      },
    ],
    quiz: [
      {
        id: 'might-q1',
        prompt: "I'm not very sure, so I ___ visit my cousins this Sunday.",
        options: ['might', 'must', 'will definitely', 'have to'],
        correctAnswer: 'might',
        explanation: '"Not very sure" signals low probability, which matches "might".',
      },
    ],
  },
  {
    id: 'must',
    word: 'Must',
    pastOrNegativeForm: "mustn't / must not",
    type: 'pure',
    cefrLevel: 'A2',
    categories: ['obligation', 'possibility'],
    color: 'rose',
    meaning: 'Expresses strong personal obligation, strict prohibition (must not), or 95% logical certainty.',
    hindiMeaning: 'अवश्य / ज़रूर चाहिए / पक्का होगा (कड़ा नियम या पक्का अनुमान)',
    shortTagline: 'Strong Obligation, Rules & 95% Deduction',
    strengthLabel: 'Strong · 95% Certainty',
    formula: {
      positive: 'Subject + must + V1 + Object',
      negative: "Subject + must not (mustn't) + V1 + Object",
      question: 'Must + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Strong Obligation / Duty',
        hindiTitle: 'ज़रूरी कर्तव्य या कड़ा नियम',
        explanation: 'Used when something is essential or non-negotiable.',
        example: 'You must wear a helmet whenever you ride a motorbike.',
        exampleHindi: 'जब भी आप बाइक चलाएँ, आपको हेलमेट ज़रूर पहनना चाहिए।',
        tone: 'Mandatory',
      },
      {
        title: 'Strict Prohibition (must not)',
        hindiTitle: 'सख्त मनाही',
        explanation: 'Means something is strictly forbidden or dangerous.',
        example: 'Passengers must not open the door while the train is moving.',
        exampleHindi: 'चलती ट्रेन में यात्रियों को दरवाज़ा बिल्कुल नहीं खोलना चाहिए।',
        tone: 'Prohibition',
      },
      {
        title: 'Strong Logical Deduction (95%)',
        hindiTitle: 'पक्का तार्किक अनुमान',
        explanation: 'Used when evidence makes you almost 100% certain.',
        example: 'You worked for twelve hours straight—you must be exhausted!',
        exampleHindi: 'आपने लगातार बारह घंटे काम किया—आप ज़रूर बहुत थक गए होंगे!',
        tone: 'Deduction',
      },
    ],
    sentences: [
      {
        id: 'must-s1',
        type: 'positive',
        english: 'We must submit our tax documents before the 31st of March.',
        hindi: 'हमें 31 मार्च से पहले अपने टैक्स दस्तावेज़ अवश्य जमा करने होंगे।',
        situation: 'Deadline',
      },
      {
        id: 'must-s2',
        type: 'negative',
        english: "You mustn't share your OTP or PIN with anyone.",
        hindi: 'आपको अपना ओटीपी या पिन किसी के साथ बिल्कुल साझा नहीं करना चाहिए।',
        situation: 'Strict Warning',
      },
      {
        id: 'must-s3',
        type: 'conversation',
        english: 'All the lights are off; everyone must be asleep.',
        hindi: 'सारी लाइटें बंद हैं; सब लोग पक्का सो रहे होंगे।',
        situation: 'Logical Guess',
      },
      {
        id: 'must-s4',
        type: 'question',
        english: 'Must we carry our original ID card to the exam hall?',
        hindi: 'क्या हमें परीक्षा हॉल में अपना मूल पहचान पत्र लाना ज़रूरी है?',
        situation: 'Rule Check',
      },
    ],
    commonMistakes: [
      {
        wrong: 'You must to follow traffic signals.',
        right: 'You must follow traffic signals.',
        reason: '"Must" never takes "to" before the main verb.',
      },
      {
        wrong: 'Yesterday I must finish the assignment.',
        right: 'Yesterday I had to finish the assignment.',
        reason: '"Must" has no past tense for obligation—use "had to" for past necessity.',
      },
    ],
    quiz: [
      {
        id: 'must-q1',
        prompt: 'The ground is wet and people have umbrellas. It ___ have rained.',
        options: ['must', 'should', 'can', 'need'],
        correctAnswer: 'must',
        explanation: 'Strong evidence (wet ground + umbrellas) indicates logical deduction → "must".',
      },
      {
        id: 'must-q2',
        prompt: 'You ___ smoke inside the hospital premises. It is strictly prohibited.',
        options: ["mustn't", "don't have to", 'might not', 'needn’t'],
        correctAnswer: "mustn't",
        explanation: 'Strict prohibition requires "mustn\'t" (not "don\'t have to", which means optional).',
      },
    ],
  },
  {
    id: 'should',
    word: 'Should',
    pastOrNegativeForm: "shouldn't / should not",
    type: 'pure',
    cefrLevel: 'A2',
    categories: ['advice'],
    color: 'amber',
    meaning: 'Used to give friendly advice, recommend the right action, or state what is expected.',
    hindiMeaning: 'चाहिए (सलाह, सुझाव, उचित बात)',
    shortTagline: 'Advice, Recommendations & Expectation',
    strengthLabel: 'Friendly Advice',
    formula: {
      positive: 'Subject + should + V1 + Object',
      negative: "Subject + shouldn't + V1 + Object",
      question: 'Should + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Advice & Recommendations',
        hindiTitle: 'सलाह और सुझाव देना',
        explanation: 'Suggests the smartest, healthiest, or kindest thing to do.',
        example: 'You should drink warm water when you have a sore throat.',
        exampleHindi: 'गला खराब होने पर आपको गुनगुना पानी पीना चाहिए।',
        tone: 'Helpful',
      },
      {
        title: 'Expectation / Likely Outcome',
        hindiTitle: 'उम्मीद या स्वाभाविक परिणाम',
        explanation: 'Shows something is expected to happen normally.',
        example: 'The parcel should reach your doorstep by 5 PM.',
        exampleHindi: 'पार्सल शाम 5 बजे तक आपके घर पहुँच जाना चाहिए।',
        tone: 'Expected',
      },
      {
        title: 'Past Regret (should have + V3)',
        hindiTitle: 'बीती गलती का पछतावा',
        explanation: 'Shows what would have been better in the past.',
        example: 'I should have backed up my photos earlier.',
        exampleHindi: 'मुझे अपनी तस्वीरों का बैकअप पहले ही ले लेना चाहिए था।',
        tone: 'Regret',
      },
    ],
    sentences: [
      {
        id: 'should-s1',
        type: 'positive',
        english: 'You should practice speaking English for fifteen minutes daily.',
        hindi: 'आपको रोज़ पंद्रह मिनट अंग्रेज़ी बोलने का अभ्यास करना चाहिए।',
        situation: 'Daily Advice',
      },
      {
        id: 'should-s2',
        type: 'negative',
        english: "We shouldn't waste clean drinking water.",
        hindi: 'हमें साफ पीने का पानी बर्बाद नहीं करना चाहिए।',
        situation: 'Good Habit',
      },
      {
        id: 'should-s3',
        type: 'question',
        english: 'Should I take the metro or book a cab for the airport?',
        hindi: 'क्या मुझे एयरपोर्ट के लिए मेट्रो लेनी चाहिए या कैब बुक करनी चाहिए?',
        situation: 'Asking Advice',
      },
      {
        id: 'should-s4',
        type: 'conversation',
        english: 'She studied hard, so she should pass with great marks.',
        hindi: 'उसने कड़ी मेहनत की है, इसलिए उसे अच्छे अंकों से पास होना चाहिए।',
        situation: 'Expectation',
      },
    ],
    commonMistakes: [
      {
        wrong: 'You should to sleep early tonight.',
        right: 'You should sleep early tonight.',
        reason: 'Never use "to" after "should".',
      },
      {
        wrong: 'He shoulds apologize to his friend.',
        right: 'He should apologize to his friend.',
        reason: 'Modal verbs never take an "-s" ending.',
      },
    ],
    quiz: [
      {
        id: 'should-q1',
        prompt: 'You look tired. You ___ take a short break and stretch.',
        options: ['should', 'might to', 'ought', 'used to'],
        correctAnswer: 'should',
        explanation: 'Giving friendly, practical advice uses "should + V1".',
      },
    ],
  },
  {
    id: 'would',
    word: 'Would',
    pastOrNegativeForm: "wouldn't / would not",
    type: 'pure',
    cefrLevel: 'A2',
    categories: ['permission', 'offers_future', 'past_habits'],
    color: 'brand',
    meaning: 'Used for polite offers & requests, imaginary situations, preferences (would rather), and past habits.',
    hindiMeaning: 'गा / गे / गी / करता था (विनम्र प्रस्ताव, कल्पना, पसंद)',
    shortTagline: 'Polite Offers, Hypotheticals & Past Habits',
    strengthLabel: 'Polite · Imaginary',
    formula: {
      positive: 'Subject + would + V1 + Object',
      negative: "Subject + wouldn't + V1 + Object",
      question: 'Would + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Polite Offers & Invitations',
        hindiTitle: 'विनम्र पेशकश और निमंत्रण',
        explanation: 'Used in hospitality, restaurants, and polite conversations.',
        example: 'Would you like a cup of masala chai?',
        exampleHindi: 'क्या आप एक कप मसाला चाय लेना पसंद करेंगे?',
        tone: 'Polite',
      },
      {
        title: 'Hypothetical / Imaginary Situations',
        hindiTitle: 'कल्पना या शर्त वाले वाक्य',
        explanation: 'Describes what would happen in an imagined scenario.',
        example: 'If I had a time machine, I would visit ancient Nalanda.',
        exampleHindi: 'अगर मेरे पास टाइम मशीन होती, तो मैं प्राचीन नालंदा जाता।',
        tone: 'Conditional',
      },
      {
        title: 'Repeated Past Habit',
        hindiTitle: 'बीते समय की दोहराई गई आदत',
        explanation: 'Tells nostalgic stories about repeated past actions.',
        example: 'Every Sunday, my father would take us for ice cream.',
        exampleHindi: 'हर रविवार को मेरे पिताजी हमें आइसक्रीम खिलाने ले जाते थे।',
        tone: 'Nostalgic',
      },
      {
        title: 'Preferences (would rather / would like)',
        hindiTitle: 'अपनी पसंद बताना',
        explanation: 'Politely expresses what you prefer.',
        example: 'I would rather stay home and read tonight.',
        exampleHindi: 'आज रात मैं बाहर जाने के बजाय घर पर पढ़ना पसंद करूँगा।',
        tone: 'Preference',
      },
    ],
    sentences: [
      {
        id: 'would-s1',
        type: 'question',
        english: 'Would you mind holding the elevator for a second?',
        hindi: 'क्या आप एक सेकंड के लिए लिफ्ट रोक सकते हैं?',
        situation: 'Very Polite Request',
      },
      {
        id: 'would-s2',
        type: 'positive',
        english: 'I would love to collaborate with your design team.',
        hindi: 'मुझे आपकी डिज़ाइन टीम के साथ काम करके बहुत खुशी होगी।',
        situation: 'Polite Desire',
      },
      {
        id: 'would-s3',
        type: 'negative',
        english: "My old laptop wouldn't turn on during the presentation.",
        hindi: 'प्रेजेंटेशन के दौरान मेरा पुराना लैपटॉप चालू ही नहीं हो रहा था।',
        situation: 'Past Refusal',
      },
      {
        id: 'would-s4',
        type: 'conversation',
        english: 'During summer vacations, we would play cricket until sunset.',
        hindi: 'गर्मियों की छुट्टियों में हम सूरज डूबने तक क्रिकेट खेला करते थे।',
        situation: 'Past Habit',
      },
    ],
    commonMistakes: [
      {
        wrong: 'I would like learn Spanish.',
        right: 'I would like to learn Spanish.',
        reason: 'Use "to + V1" after "would like", whereas plain "would" takes V1 directly ("I would learn").',
      },
      {
        wrong: 'When I was young, I would have a red bicycle.',
        right: 'When I was young, I used to have a red bicycle.',
        reason: '"Would" cannot describe past states (like "have", "live", "be") — use "used to" for past states.',
      },
    ],
    quiz: [
      {
        id: 'would-q1',
        prompt: '___ you like some more coffee?',
        options: ['Would', 'Must', 'Shall', 'Ought'],
        correctAnswer: 'Would',
        explanation: '"Would you like...?" is the standard polite offer formula.',
      },
    ],
  },
  {
    id: 'will',
    word: 'Will',
    pastOrNegativeForm: "won't / will not",
    type: 'pure',
    cefrLevel: 'A1',
    categories: ['offers_future', 'possibility'],
    color: 'brand',
    meaning: 'Used for future certainty, instant decisions, promises, determination, and firm predictions.',
    hindiMeaning: 'गा / गे / गी (पक्का भविष्य, तुरंत निर्णय, वादा)',
    shortTagline: 'Future Certainty, Decisions & Promises',
    strengthLabel: '100% Intent / Certainty',
    formula: {
      positive: 'Subject + will + V1 + Object',
      negative: "Subject + won't (will not) + V1 + Object",
      question: 'Will + Subject + V1 + Object?',
    },
    uses: [
      {
        title: 'Instant Decision (Right Now)',
        hindiTitle: 'तुरंत लिया गया फैसला',
        explanation: 'Used when you decide something at the exact moment of speaking.',
        example: "Oh, the phone is ringing—I'll answer it!",
        exampleHindi: 'अरे, फोन बज रहा है—मैं उठाता हूँ!',
        tone: 'Spontaneous',
      },
      {
        title: 'Promises & Commitments',
        hindiTitle: 'वादा और पक्का इरादा',
        explanation: 'Reassures someone that you will definitely do something.',
        example: "I promise I won't tell anyone your secret.",
        exampleHindi: 'मैं वादा करता हूँ कि मैं आपका राज़ किसी को नहीं बताऊँगा।',
        tone: 'Promise',
      },
      {
        title: 'Future Prediction / Fact',
        hindiTitle: 'भविष्यवाणी या निश्चित घटना',
        explanation: 'States what you believe or know will happen.',
        example: 'Tomorrow morning will be sunny and breezy.',
        exampleHindi: 'कल सुबह धूप और हल्की हवा चलेगी।',
        tone: 'Prediction',
      },
    ],
    sentences: [
      {
        id: 'will-s1',
        type: 'positive',
        english: 'I will call you as soon as I reach the hotel.',
        hindi: 'होटल पहुँचते ही मैं तुम्हें फोन करूँगा।',
        situation: 'Promise',
      },
      {
        id: 'will-s2',
        type: 'negative',
        english: "Don't worry, this medicine won't make you sleepy.",
        hindi: 'चिंता मत कीजिए, इस दवा से आपको नींद नहीं आएगी।',
        situation: 'Reassurance',
      },
      {
        id: 'will-s3',
        type: 'question',
        english: 'Will you join us for the study session at 6 PM?',
        hindi: 'क्या आप शाम 6 बजे स्टडी सेशन में हमारे साथ जुड़ेंगे?',
        situation: 'Invitation',
      },
      {
        id: 'will-s4',
        type: 'conversation',
        english: "Wait, it's heavy—I'll hold the door open for you.",
        hindi: 'रुको, यह भारी है—मैं तुम्हारे लिए दरवाज़ा पकड़े रहता हूँ।',
        situation: 'Quick Offer',
      },
    ],
    commonMistakes: [
      {
        wrong: 'She will goes to Bengaluru on Monday.',
        right: 'She will go to Bengaluru on Monday.',
        reason: 'Always use the base verb V1 ("go") after "will".',
      },
    ],
    quiz: [
      {
        id: 'will-q1',
        prompt: "You forgot your pen? No problem, I ___ lend you mine.",
        options: ['will', 'used to', 'ought', 'had better'],
        correctAnswer: 'will',
        explanation: 'An instant, spontaneous offer at the moment of speaking uses "will".',
      },
    ],
  },
  {
    id: 'shall',
    word: 'Shall',
    pastOrNegativeForm: "shan't / shall not",
    type: 'pure',
    cefrLevel: 'B1',
    categories: ['offers_future'],
    color: 'cyan',
    meaning: 'Used with "I" and "We" for polite offers & suggestions, and in formal legal rules or contracts.',
    hindiMeaning: 'क्या मैं/हम...? / होगा (विनम्र सुझाव, कानूनी नियम)',
    shortTagline: 'Polite Offers (Shall we?), Suggestions & Legal Rules',
    strengthLabel: 'Formal · Suggestion',
    formula: {
      positive: 'I / We + shall + V1 + Object',
      negative: 'Subject + shall not + V1 + Object',
      question: 'Shall + I / we + V1 + Object?',
    },
    uses: [
      {
        title: 'Polite Offers ("Shall I...?")',
        hindiTitle: 'मदद की विनम्र पेशकश',
        explanation: 'Polite British/international way to offer help.',
        example: 'Shall I open the window to let some fresh air in?',
        exampleHindi: 'क्या मैं ताज़ा हवा के लिए खिड़की खोल दूँ?',
        tone: 'Polite Offer',
      },
      {
        title: 'Group Suggestions ("Shall we...?")',
        hindiTitle: 'मिलकर कुछ करने का सुझाव',
        explanation: 'Invites others to agree on a plan.',
        example: 'Shall we start the presentation now?',
        exampleHindi: 'क्या हम अब प्रेजेंटेशन शुरू करें?',
        tone: 'Suggestion',
      },
      {
        title: 'Formal Rules & Legal Obligations',
        hindiTitle: 'औपचारिक या कानूनी नियम',
        explanation: 'Common in official agreements, policies, and contracts.',
        example: 'Every applicant shall submit valid proof of identity.',
        exampleHindi: 'प्रत्येक आवेदक को वैध पहचान प्रमाण जमा करना होगा।',
        tone: 'Legal / Official',
      },
    ],
    sentences: [
      {
        id: 'shall-s1',
        type: 'question',
        english: 'Shall we grab a quick coffee before the workshop?',
        hindi: 'क्या हम वर्कशॉप से पहले जल्दी से कॉफी पी लें?',
        situation: 'Suggestion',
      },
      {
        id: 'shall-s2',
        type: 'question',
        english: 'Shall I turn off the projector now?',
        hindi: 'क्या मैं अब प्रोजेक्टर बंद कर दूँ?',
        situation: 'Offer',
      },
      {
        id: 'shall-s3',
        type: 'positive',
        english: 'We shall overcome every obstacle together.',
        hindi: 'हम मिलकर हर बाधा को पार करेंगे।',
        situation: 'Determination',
      },
      {
        id: 'shall-s4',
        type: 'negative',
        english: 'Confidential data shall not be shared with third parties.',
        hindi: 'गोपनीय डेटा किसी तीसरे पक्ष के साथ साझा नहीं किया जाएगा।',
        situation: 'Contract Rule',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Shall you help me carry this box?',
        right: 'Will you help me carry this box? / Could you help me?',
        reason: 'In modern English, use "Shall" in questions only with "I" or "we", not "you".',
      },
    ],
    quiz: [
      {
        id: 'shall-q1',
        prompt: '___ we take a short walk after dinner?',
        options: ['Shall', 'Must', 'Would', 'Used to'],
        correctAnswer: 'Shall',
        explanation: '"Shall we...?" is the classic, polite way to suggest doing something together.',
      },
    ],
  },
  {
    id: 'ought-to',
    word: 'Ought to',
    pastOrNegativeForm: 'ought not to',
    type: 'semi',
    cefrLevel: 'B1',
    categories: ['advice', 'obligation'],
    color: 'amber',
    meaning: 'Expresses moral duty, ethical responsibility, ideal behavior, and strong expectation (similar to "should").',
    hindiMeaning: 'चाहिए (नैतिक कर्तव्य, ज़िम्मेदारी)',
    shortTagline: 'Moral Duty, Right Thing & Ideal Advice',
    strengthLabel: 'Moral Duty',
    formula: {
      positive: 'Subject + ought to + V1 + Object',
      negative: 'Subject + ought not to + V1 + Object',
      question: 'Ought + Subject + to + V1 + Object? (formal)',
    },
    uses: [
      {
        title: 'Moral Duty & Ethics',
        hindiTitle: 'नैतिक कर्तव्य और सही आचरण',
        explanation: 'Emphasizes what is morally right, fair, or responsible.',
        example: 'We ought to respect senior citizens and help them cross busy roads.',
        exampleHindi: 'हमें बुज़ुर्गों का सम्मान करना चाहिए और व्यस्त सड़क पार करने में उनकी मदद करनी चाहिए।',
        tone: 'Moral',
      },
      {
        title: 'Strong Expectation / Advice',
        hindiTitle: 'उचित सलाह या अपेक्षा',
        explanation: 'Slightly stronger and more formal than "should".',
        example: 'You ought to apologize for speaking harshly.',
        exampleHindi: 'कठोर बोलने के लिए आपको माफी माँगनी चाहिए।',
        tone: 'Serious Advice',
      },
    ],
    sentences: [
      {
        id: 'ought-s1',
        type: 'positive',
        english: 'Citizens ought to keep public parks clean and green.',
        hindi: 'नागरिकों को सार्वजनिक पार्कों को साफ और हरा-भरा रखना चाहिए।',
        situation: 'Civic Duty',
      },
      {
        id: 'ought-s2',
        type: 'negative',
        english: 'You ought not to judge people without knowing their story.',
        hindi: 'आपको बिना पूरी बात जाने लोगों को जज नहीं करना चाहिए।',
        situation: 'Moral Advice',
      },
      {
        id: 'ought-s3',
        type: 'conversation',
        english: 'With this preparation, she ought to crack the interview easily.',
        hindi: 'इस तैयारी के साथ, उसे इंटरव्यू आसानी से पास कर लेना चाहिए।',
        situation: 'Expectation',
      },
    ],
    commonMistakes: [
      {
        wrong: 'We ought respect our parents.',
        right: 'We ought to respect our parents.',
        reason: 'Unlike "should", "ought" almost always requires "to" before the verb ("ought to + V1").',
      },
    ],
    quiz: [
      {
        id: 'ought-q1',
        prompt: 'We ___ to protect stray animals during extreme heat.',
        options: ['ought', 'should', 'must', 'can'],
        correctAnswer: 'ought',
        explanation: 'Notice "to protect" in the blank — only "ought" is followed by "to + V1" among these options.',
      },
    ],
  },
  {
    id: 'have-to',
    word: 'Have to',
    pastOrNegativeForm: "don't have to / didn't have to",
    type: 'semi',
    cefrLevel: 'A2',
    categories: ['obligation'],
    color: 'rose',
    meaning: 'Expresses external rules, compulsions, and obligations across present, past (had to), and future (will have to).',
    hindiMeaning: 'करना पड़ता है / करना होगा (बाहरी नियम या मजबूरी)',
    shortTagline: 'External Rules, Past Obligation (had to) & Optionality',
    strengthLabel: 'External Rule',
    formula: {
      positive: 'Subject + have/has/had to + V1',
      negative: "Subject + don't/doesn't/didn't have to + V1 (not necessary)",
      question: 'Do/Does/Did + Subject + have to + V1?',
    },
    uses: [
      {
        title: 'External Obligation / Rule',
        hindiTitle: 'बाहरी नियम या मजबूरी',
        explanation: 'When a rule, boss, law, or situation forces you to do something.',
        example: 'I have to wear a uniform at my new workplace.',
        exampleHindi: 'मुझे अपने नए ऑफिस में यूनिफॉर्म पहननी पड़ती है।',
        tone: 'Rule',
      },
      {
        title: 'Past Obligation (had to)',
        hindiTitle: 'भूतकाल की मजबूरी (करना पड़ा)',
        explanation: 'Used instead of "must" to talk about past necessity.',
        example: 'We had to cancel the picnic because of heavy rain.',
        exampleHindi: 'तेज़ बारिश के कारण हमें पिकनिक रद्द करनी पड़ी।',
        tone: 'Past',
      },
      {
        title: "No Obligation (don't have to)",
        hindiTitle: 'कोई ज़रूरी नहीं (विकल्प)',
        explanation: 'Crucial difference from "mustn\'t": "don\'t have to" means it is optional!',
        example: "It's Sunday, so you don't have to wake up at 6 AM.",
        exampleHindi: 'आज रविवार है, इसलिए आपको सुबह 6 बजे उठना ज़रूरी नहीं है।',
        tone: 'Optional',
      },
    ],
    sentences: [
      {
        id: 'haveto-s1',
        type: 'positive',
        english: 'She has to catch the 7:15 metro every morning.',
        hindi: 'उसे हर सुबह 7:15 की मेट्रो पकड़नी पड़ती है।',
        situation: 'Daily Routine',
      },
      {
        id: 'haveto-s2',
        type: 'negative',
        english: "You don't have to pay upfront; you can pay on delivery.",
        hindi: 'आपको पहले भुगतान करने की ज़रूरत नहीं है; आप डिलीवरी पर दे सकते हैं।',
        situation: 'Optional',
      },
      {
        id: 'haveto-s3',
        type: 'question',
        english: 'Did you have to wait long at the clinic?',
        hindi: 'क्या आपको क्लिनिक में ज़्यादा देर इंतज़ार करना पड़ा?',
        situation: 'Past Question',
      },
      {
        id: 'haveto-s4',
        type: 'conversation',
        english: 'Next month I will have to renew my passport.',
        hindi: 'अगले महीने मुझे अपना पासपोर्ट रिन्यू कराना होगा।',
        situation: 'Future Necessity',
      },
    ],
    commonMistakes: [
      {
        wrong: "You don't have to touch live electric wires!",
        right: "You mustn't touch live electric wires!",
        reason: '"Don\'t have to" means "optional", whereas "mustn\'t" means "strictly forbidden / dangerous".',
      },
    ],
    quiz: [
      {
        id: 'haveto-q1',
        prompt: 'Entrance to the museum is free today—you ___ buy a ticket.',
        options: ["don't have to", "mustn't", "cannot", "shouldn't to"],
        correctAnswer: "don't have to",
        explanation: 'Because entry is free, buying a ticket is unnecessary ("don\'t have to").',
      },
    ],
  },
  {
    id: 'need-to',
    word: 'Need to',
    pastOrNegativeForm: "don't need to / needn't",
    type: 'semi',
    cefrLevel: 'A2',
    categories: ['obligation'],
    color: 'emerald',
    meaning: 'Expresses practical personal necessity, urgency, or lack of need ("needn\'t").',
    hindiMeaning: 'ज़रूरत है / आवश्यकता नहीं है',
    shortTagline: 'Practical Necessity & "Needn\'t" (No Need)',
    strengthLabel: 'Practical Need',
    formula: {
      positive: 'Subject + need/needs to + V1',
      negative: "Subject + don't need to / needn't + V1",
      question: 'Do/Does + Subject + need to + V1?',
    },
    uses: [
      {
        title: 'Personal or Practical Necessity',
        hindiTitle: 'व्यावहारिक ज़रूरत',
        explanation: 'Shows what is practically required to reach a goal or stay healthy.',
        example: 'I need to recharge my phone before leaving home.',
        exampleHindi: 'घर से निकलने से पहले मुझे अपना फोन चार्ज करने की ज़रूरत है।',
        tone: 'Practical',
      },
      {
        title: "Lack of Necessity (needn't)",
        hindiTitle: 'कोई आवश्यकता नहीं',
        explanation: '"Needn\'t + V1" (no "to") gently tells someone not to bother.',
        example: "You needn't bring anything—we already cooked dinner.",
        exampleHindi: 'आपको कुछ लाने की ज़रूरत नहीं है—हमने पहले ही खाना बना लिया है।',
        tone: 'Polite',
      },
    ],
    sentences: [
      {
        id: 'need-s1',
        type: 'positive',
        english: 'We need to book our train tickets at least two weeks in advance.',
        hindi: 'हमें कम से कम दो हफ्ते पहले अपने ट्रेन टिकट बुक करने की ज़रूरत है।',
        situation: 'Planning',
      },
      {
        id: 'need-s2',
        type: 'negative',
        english: "You needn't worry about the presentation; your slides look great.",
        hindi: 'आपको प्रेजेंटेशन की चिंता करने की ज़रूरत नहीं है; आपकी स्लाइड्स शानदार हैं।',
        situation: 'Reassurance',
      },
      {
        id: 'need-s3',
        type: 'question',
        english: 'Do I need to bring a printed copy of my resume?',
        hindi: 'क्या मुझे अपने रिज्यूमे की प्रिंटेड कॉपी लाने की ज़रूरत है?',
        situation: 'Interview Prep',
      },
    ],
    commonMistakes: [
      {
        wrong: "You needn't to apologize for such a small error.",
        right: "You needn't apologize for such a small error.",
        reason: 'Use "to" with "don\'t need to", but NEVER use "to" after "needn\'t".',
      },
    ],
    quiz: [
      {
        id: 'need-q1',
        prompt: "You ___ rush; the movie doesn't start for another forty minutes.",
        options: ["needn't", "needn't to", 'must', 'had better'],
        correctAnswer: "needn't",
        explanation: '"Needn\'t" takes V1 directly without "to" and means "there is no need to".',
      },
    ],
  },
  {
    id: 'used-to',
    word: 'Used to',
    pastOrNegativeForm: "didn't use to",
    type: 'semi',
    cefrLevel: 'B1',
    categories: ['past_habits'],
    color: 'amber',
    meaning: 'Describes repeated past habits, routines, or states that were true in the past but are NOT true anymore.',
    hindiMeaning: 'किया करता था / हुआ करता था (बीते समय की आदत)',
    shortTagline: 'Discontinued Past Habits & Past States',
    strengthLabel: 'Past Only · Stopped Now',
    formula: {
      positive: 'Subject + used to + V1 + Object',
      negative: "Subject + didn't use to + V1 + Object",
      question: 'Did + Subject + use to + V1 + Object?',
    },
    uses: [
      {
        title: 'Past Habits That Stopped',
        hindiTitle: 'पुरानी आदतें जो अब छूट गईं',
        explanation: 'Something you did regularly earlier in life, but don\'t do now.',
        example: 'I used to drink three cups of tea a day, but now I prefer green tea.',
        exampleHindi: 'मैं पहले दिन में तीन कप चाय पिया करता था, लेकिन अब मैं ग्रीन टी पसंद करता हूँ।',
        tone: 'Past Habit',
      },
      {
        title: 'Past States / Locations',
        hindiTitle: 'पुरानी स्थिति या जगह',
        explanation: 'Describes where you lived, worked, or how a place looked in the past.',
        example: 'There used to be a huge banyan tree near our school.',
        exampleHindi: 'हमारे स्कूल के पास एक बहुत बड़ा बरगद का पेड़ हुआ करता था।',
        tone: 'Past State',
      },
    ],
    sentences: [
      {
        id: 'usedto-s1',
        type: 'positive',
        english: 'We used to fly kites on the terrace every Makar Sankranti.',
        hindi: 'हम हर मकर संक्रांति पर छत पर पतंग उड़ाया करते थे।',
        situation: 'Childhood Memory',
      },
      {
        id: 'usedto-s2',
        type: 'negative',
        english: "I didn't use to enjoy spicy food, but now I love it.",
        hindi: 'मुझे पहले तीखा खाना पसंद नहीं था, लेकिन अब मुझे बहुत पसंद है।',
        situation: 'Changed Taste',
      },
      {
        id: 'usedto-s3',
        type: 'question',
        english: 'Did you use to play video games after school?',
        hindi: 'क्या आप स्कूल के बाद वीडियो गेम खेला करते थे?',
        situation: 'Question',
      },
    ],
    commonMistakes: [
      {
        wrong: "She didn't used to wake up early.",
        right: "She didn't use to wake up early.",
        reason: 'With "did" / "didn\'t", drop the "-d" and write "use to" (because "did" already carries the past tense).',
      },
    ],
    quiz: [
      {
        id: 'usedto-q1',
        prompt: 'Did your family ___ live in Jaipur before moving here?',
        options: ['use to', 'used to', 'using to', 'can'],
        correctAnswer: 'use to',
        explanation: 'In questions starting with "Did", use the base form "use to".',
      },
    ],
  },
  {
    id: 'had-better',
    word: 'Had better',
    pastOrNegativeForm: 'had better not',
    type: 'semi',
    cefrLevel: 'B1',
    categories: ['advice'],
    color: 'rose',
    meaning: 'Gives urgent advice or a warning where ignoring the advice will bring a negative consequence.',
    hindiMeaning: 'बेहतर होगा कि... / अच्छा होगा वरना... (चेतावनी भरी सलाह)',
    shortTagline: 'Urgent Advice & Consequence Warnings',
    strengthLabel: 'Urgent Warning',
    formula: {
      positive: "Subject + had better ('d better) + V1",
      negative: "Subject + had better not ('d better not) + V1",
      question: "Hadn't + Subject + better + V1? (rare)",
    },
    uses: [
      {
        title: 'Urgent Present/Future Advice',
        hindiTitle: 'तुरंत करने वाली ज़रूरी सलाह',
        explanation: 'Even though it uses "had", it ALWAYS refers to right now or the immediate future!',
        example: "You'd better leave now, or you'll miss the last metro.",
        exampleHindi: 'बेहतर होगा कि तुम अभी निकल जाओ, वरना आखिरी मेट्रो छूट जाएगी।',
        tone: 'Urgent',
      },
      {
        title: 'Warning Against a Mistake',
        hindiTitle: 'गलती से बचने की चेतावनी',
        explanation: 'Warns someone not to do something risky right now.',
        example: "We had better not forget our umbrellas; the sky looks dark.",
        exampleHindi: 'बेहतर होगा कि हम अपने छाते न भूलें; आसमान काला दिख रहा है।',
        tone: 'Warning',
      },
    ],
    sentences: [
      {
        id: 'hadbetter-s1',
        type: 'positive',
        english: "You'd better save your document before the battery dies.",
        hindi: 'बैटरी खत्म होने से पहले बेहतर होगा कि आप अपनी फाइल सेव कर लें।',
        situation: 'Urgent Warning',
      },
      {
        id: 'hadbetter-s2',
        type: 'negative',
        english: "He'd better not be late for his final interview.",
        hindi: 'बेहतर होगा कि वह अपने फाइनल इंटरव्यू के लिए देर न करे।',
        situation: 'Strict Caution',
      },
      {
        id: 'hadbetter-s3',
        type: 'conversation',
        english: "It's getting foggy—we had better drive slowly.",
        hindi: 'कोहरा बढ़ रहा है—बेहतर होगा कि हम गाड़ी धीरे चलाएँ।',
        situation: 'Safety Advice',
      },
    ],
    commonMistakes: [
      {
        wrong: 'You had better to check the expiry date.',
        right: 'You had better check the expiry date.',
        reason: 'Never put "to" after "had better" — follow it directly with V1.',
      },
      {
        wrong: 'You had better don’t touch that hot pan.',
        right: 'You had better not touch that hot pan.',
        reason: 'Make the negative with "had better not + V1", never "don\'t".',
      },
    ],
    quiz: [
      {
        id: 'hadbetter-q1',
        prompt: "Your flight boards in 30 minutes! You ___ head to Gate 4 right now.",
        options: ['had better', 'used to', 'might', 'dare'],
        correctAnswer: 'had better',
        explanation: 'Urgent advice with an immediate bad consequence (missing the flight) uses "had better".',
      },
    ],
  },
  {
    id: 'dare',
    word: 'Dare',
    pastOrNegativeForm: "daren't / don't dare",
    type: 'semi',
    cefrLevel: 'B2',
    categories: ['past_habits'],
    color: 'rose',
    meaning: 'Expresses having the courage, boldness, or audacity to do something difficult or risky.',
    hindiMeaning: 'हिम्मत करना / साहस होना',
    shortTagline: 'Courage, Boldness & Challenges',
    strengthLabel: 'Boldness / Challenge',
    formula: {
      positive: 'Subject + dare to + V1 (semi) / How dare + Subject + V1!',
      negative: "Subject + daren't + V1 / don't dare (to) + V1",
      question: 'Dare + Subject + V1? / Do + Subject + dare to + V1?',
    },
    uses: [
      {
        title: 'Having Courage / Lack of Courage',
        hindiTitle: 'हिम्मत होना या न होना',
        explanation: 'Shows whether someone is brave enough to do something.',
        example: "Nobody daren't speak during the strict principal's speech.",
        exampleHindi: 'सख्त प्रिंसिपल के भाषण के दौरान किसी ने बोलने की हिम्मत नहीं की।',
        tone: 'Courage',
      },
      {
        title: 'Indignation ("How dare you!")',
        hindiTitle: 'गुस्से या हैरानी में ("तुम्हारी हिम्मत कैसे हुई!")',
        explanation: 'Common expressive phrase when someone crosses a boundary.',
        example: 'How dare you read my private diary without asking?',
        exampleHindi: 'बिना पूछे मेरी निजी डायरी पढ़ने की तुम्हारी हिम्मत कैसे हुई?',
        tone: 'Strong Emotion',
      },
    ],
    sentences: [
      {
        id: 'dare-s1',
        type: 'question',
        english: 'How dare he blame the intern for his own mistake?',
        hindi: 'अपनी गलती का दोष इंटर्न पर डालने की उसकी हिम्मत कैसे हुई?',
        situation: 'Expressing Shock',
      },
      {
        id: 'dare-s2',
        type: 'negative',
        english: "I daren't look down from the glass bridge!",
        hindi: 'काँच के पुल से नीचे देखने की मेरी हिम्मत नहीं होती!',
        situation: 'Fear / Caution',
      },
      {
        id: 'dare-s3',
        type: 'positive',
        english: 'Only a few entrepreneurs dare to dream that big.',
        hindi: 'केवल कुछ ही उद्यमी इतना बड़ा सपना देखने की हिम्मत करते हैं।',
        situation: 'Inspiration',
      },
    ],
    commonMistakes: [
      {
        wrong: 'How dare you to talk to me like that?',
        right: 'How dare you talk to me like that?',
        reason: 'In the fixed modal expression "How dare + subject + V1", never insert "to".',
      },
    ],
    quiz: [
      {
        id: 'dare-q1',
        prompt: 'How ___ you interrupt the speaker mid-sentence?',
        options: ['dare', 'daring', 'to dare', 'dares'],
        correctAnswer: 'dare',
        explanation: '"How dare you + V1" uses the bare modal form "dare".',
      },
    ],
  },
  {
    id: 'be-able-to',
    word: 'Be able to',
    pastOrNegativeForm: "isn't / wasn't / won't be able to",
    type: 'semi',
    cefrLevel: 'A2',
    categories: ['ability'],
    color: 'emerald',
    meaning: 'Expresses ability across ALL tenses — especially future ability ("will be able to") and single past achievements ("was able to").',
    hindiMeaning: 'कर पाने में सक्षम होना (सभी कालों में क्षमता)',
    shortTagline: 'Ability in Future, Past Achievements & Present',
    strengthLabel: 'All-Tense Ability',
    formula: {
      positive: 'Subject + am/is/are/was/will be + able to + V1',
      negative: "Subject + isn't/wasn't/won't be + able to + V1",
      question: 'Am/Is/Are/Was/Will + Subject + (be) able to + V1?',
    },
    uses: [
      {
        title: 'Future Ability ("will be able to")',
        hindiTitle: 'भविष्य में कर पाने की क्षमता',
        explanation: '"Can" has no future form — use "will be able to" instead.',
        example: 'After three months of practice, you will be able to speak confidently.',
        exampleHindi: 'तीन महीने के अभ्यास के बाद, आप आत्मविश्वास से बोल पाएँगे।',
        tone: 'Future Ability',
      },
      {
        title: 'Specific Past Achievement ("was able to")',
        hindiTitle: 'किसी खास मौके पर सफल होना',
        explanation: 'Used when someone succeeded in doing something difficult on one specific occasion.',
        example: 'Even in heavy traffic, we were able to catch the flight on time.',
        exampleHindi: 'भारी ट्रैफिक के बावजूद हम समय पर फ्लाइट पकड़ पाए।',
        tone: 'Specific Success',
      },
    ],
    sentences: [
      {
        id: 'able-s1',
        type: 'positive',
        english: 'With this new app, you will be able to learn daily.',
        hindi: 'इस नए ऐप के साथ आप रोज़ सीख पाएँगे।',
        situation: 'Future Ability',
      },
      {
        id: 'able-s2',
        type: 'positive',
        english: 'Luckily, the mechanic was able to fix my car in twenty minutes.',
        hindi: 'सौभाग्य से मैकेनिक बीस मिनट में मेरी कार ठीक कर पाया।',
        situation: 'Specific Success',
      },
      {
        id: 'able-s3',
        type: 'negative',
        english: "I won't be able to attend Friday's workshop.",
        hindi: 'मैं शुक्रवार की वर्कशॉप में शामिल नहीं हो पाऊँगा।',
        situation: 'Polite Decline',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Next year I will can speak fluent English.',
        right: 'Next year I will be able to speak fluent English.',
        reason: 'Never write "will can"! Always replace it with "will be able to".',
      },
    ],
    quiz: [
      {
        id: 'able-q1',
        prompt: 'Once the Wi-Fi is restored, we ___ join the video call.',
        options: ['will be able to', 'will can', 'can able to', 'must to'],
        correctAnswer: 'will be able to',
        explanation: 'Future ability always uses "will be able to" — never "will can".',
      },
    ],
  },
];

// =========================================================================
// 14-Day Rotating Daily Learning Modules ("Learn a new module every day")
// =========================================================================
export const DAILY_MODAL_MODULES: DailyModalModule[] = [
  {
    id: 'daily-mod-1',
    dayNumber: 1,
    title: 'Can vs Could: Present Power vs Past & Politeness',
    hindiTitle: 'Can बनाम Could: क्षमता और विनम्रता का फर्क',
    subtitle: 'Master the two most-used modals in everyday English conversations.',
    categoryId: 'ability',
    focusModalIds: ['can', 'could'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Use "Can" for skills you have RIGHT NOW and casual asks with friends.',
        hindiPoint: 'वर्तमान की क्षमता और दोस्तों से सामान्य बात के लिए "Can" लगाएँ।',
      },
      {
        point: 'Use "Could" for general skills in the PAST, or when you want to sound polite.',
        hindiPoint: 'बीते समय की क्षमता या ऑफिस/अजनबियों से विनम्र निवेदन के लिए "Could" चुनें।',
      },
      {
        point: 'Never add "-s" or "to" after Can or Could (always Modal + V1).',
        hindiPoint: 'Can/Could के बाद कभी "to" या क्रिया में "-s" न जोड़ें।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Can',
        meaning: 'सकता है (Present / Casual)',
        whenToUse: 'Current skill or casual request',
        sampleSentence: 'I can code in Python, and can you review this?',
      },
      {
        modal: 'Could',
        meaning: 'सकता था / कृपया (Past / Polite)',
        whenToUse: 'Past skill or polite request',
        sampleSentence: 'Could you share the notes? I could write faster back then.',
      },
    ],
    dailySentences: [
      {
        english: 'I can understand English movies without subtitles now.',
        hindi: 'अब मैं बिना सबटाइटल्स के अंग्रेज़ी फिल्में समझ सकता हूँ।',
        highlightModal: 'can',
      },
      {
        english: 'Could you please repeat your email address slowly?',
        hindi: 'क्या आप कृपया अपना ईमेल पता धीरे-धीरे दोहरा सकते हैं?',
        highlightModal: 'Could',
      },
      {
        english: 'When we lived in Shimla, we could see snow from our balcony.',
        hindi: 'जब हम शिमला में रहते थे, हम अपनी बालकनी से बर्फ देख सकते थे।',
        highlightModal: 'could',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm1-q1',
        prompt: '___ you please open the window? (Polite request to a coworker)',
        options: ['Could', 'Can to', 'Must', 'Used to'],
        correctAnswer: 'Could',
        explanation: 'At work or with acquaintances, "Could" sounds respectful and polite.',
      },
      {
        id: 'dm1-q2',
        prompt: 'Aarav ___ play the tabla amazingly well right now.',
        options: ['can', 'cans', 'could to', 'maying'],
        correctAnswer: 'can',
        explanation: '"Right now" shows present ability, so "can" is correct.',
      },
    ],
  },
  {
    id: 'daily-mod-2',
    dayNumber: 2,
    title: 'May vs Might: The Probability Scale',
    hindiTitle: 'May बनाम Might: 50% बनाम 25% संभावना',
    subtitle: 'Learn how native speakers express uncertainty and ask formal permission.',
    categoryId: 'possibility',
    focusModalIds: ['may', 'might'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: '"May" means roughly 50% chance and is also used for formal permission ("May I...?").',
        hindiPoint: '"May" लगभग 50% संभावना और औपचारिक इजाज़त ("May I...?") के लिए आता है।',
      },
      {
        point: '"Might" signals a smaller, weaker possibility (around 20–30%) or a soft idea.',
        hindiPoint: '"Might" कम संभावना (20–30%) या हल्का सुझाव दिखाता है।',
      },
    ],
    comparisonRows: [
      {
        modal: 'May',
        meaning: 'शायद (50%) / क्या मैं...?',
        whenToUse: 'Realistic possibility or formal permission',
        sampleSentence: 'May I leave early? The traffic may get worse.',
      },
      {
        modal: 'Might',
        meaning: 'शायद ही (25%)',
        whenToUse: 'Smaller chance or tentative plan',
        sampleSentence: 'I might go to Pune if my schedule clears up.',
      },
    ],
    dailySentences: [
      {
        english: 'May I sit in the front row for this seminar?',
        hindi: 'क्या मैं इस सेमिनार के लिए आगे की पंक्ति में बैठ सकता हूँ?',
        highlightModal: 'May',
      },
      {
        english: 'Carry a sweater—it might get chilly late at night.',
        hindi: 'स्वेटर रख लो—देर रात को शायद हल्की ठंड बढ़ सकती है।',
        highlightModal: 'might',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm2-q1',
        prompt: 'Which sentence asks permission most formally to a teacher?',
        options: [
          'May I submit my project tomorrow?',
          'Might I to submit my project?',
          'Must I submit my project?',
          'Will I submit my project?',
        ],
        correctAnswer: 'May I submit my project tomorrow?',
        explanation: '"May I...?" is the gold standard for polite, formal permission.',
      },
    ],
  },
  {
    id: 'daily-mod-3',
    dayNumber: 3,
    title: 'Should vs Ought to vs Had Better',
    hindiTitle: 'Should, Ought to और Had Better: सलाह के तीन स्तर',
    subtitle: 'Choose the exact right tone when advising friends, discussing ethics, or warning someone.',
    categoryId: 'advice',
    focusModalIds: ['should', 'ought-to', 'had-better'],
    estimatedMinutes: 6,
    keyTakeaways: [
      {
        point: 'Should = everyday friendly advice ("You should rest").',
        hindiPoint: 'Should = सामान्य दोस्ताना सलाह।',
      },
      {
        point: 'Ought to = moral duty or ethical responsibility ("We ought to be honest").',
        hindiPoint: 'Ought to = नैतिक कर्तव्य या सही आचरण (हमेशा "to" के साथ)।',
      },
      {
        point: 'Had better = urgent warning with negative consequences if ignored.',
        hindiPoint: 'Had better = ज़रूरी चेतावनी (वरना नुकसान हो सकता है)।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Should',
        meaning: 'चाहिए (सलाह)',
        whenToUse: 'General advice & expectations',
        sampleSentence: 'You should eat more fresh fruit.',
      },
      {
        modal: 'Ought to',
        meaning: 'चाहिए (नैतिक कर्तव्य)',
        whenToUse: 'Moral or civic responsibility',
        sampleSentence: 'We ought to plant more trees.',
      },
      {
        modal: 'Had better',
        meaning: 'बेहतर होगा कि...',
        whenToUse: 'Urgent warning right now',
        sampleSentence: "You'd better hurry or the gate will close!",
      },
    ],
    dailySentences: [
      {
        english: 'You should review your notes before going to bed.',
        hindi: 'सोने से पहले आपको अपने नोट्स दोहरा लेने चाहिए।',
        highlightModal: 'should',
      },
      {
        english: 'Everyone ought to follow queue discipline at stations.',
        hindi: 'स्टेशनों पर हर किसी को कतार के नियमों का पालन करना चाहिए।',
        highlightModal: 'ought to',
      },
      {
        english: "We'd better call the plumber before the pipe leaks more.",
        hindi: 'पाइप और लीक होने से पहले बेहतर होगा कि हम प्लंबर को बुला लें।',
        highlightModal: "'d better",
      },
    ],
    dailyQuiz: [
      {
        id: 'dm3-q1',
        prompt: "The soup is boiling over! You ___ turn off the stove immediately.",
        options: ['had better', 'ought', 'used to', 'may'],
        correctAnswer: 'had better',
        explanation: 'An urgent situation with immediate bad consequences requires "had better".',
      },
    ],
  },
  {
    id: 'daily-mod-4',
    dayNumber: 4,
    title: "Must vs Have to (and Mustn't vs Don't Have to)",
    hindiTitle: 'Must बनाम Have to: ज़रूरी बनाम वैकल्पिक',
    subtitle: 'Avoid the #1 modal trap learners make between "mustn\'t" and "don\'t have to".',
    categoryId: 'obligation',
    focusModalIds: ['must', 'have-to'],
    estimatedMinutes: 6,
    keyTakeaways: [
      {
        point: '"Must" = internal urgency or strict rule; "Have to" = external rule or past/future necessity ("had to").',
        hindiPoint: '"Must" व्यक्तिगत दृढ़ता या सख्त नियम है; "Have to" बाहरी नियम और भूतकाल ("had to") के लिए है।',
      },
      {
        point: '"Mustn\'t" = STRICTLY FORBIDDEN! "Don\'t have to" = NOT NECESSARY (optional).',
        hindiPoint: '"Mustn\'t" मतलब बिल्कुल मना है! "Don\'t have to" मतलब करना ज़रूरी नहीं (आपकी मर्ज़ी)।',
      },
    ],
    comparisonRows: [
      {
        modal: "Mustn't",
        meaning: 'बिल्कुल नहीं करना चाहिए (मनाही)',
        whenToUse: 'Prohibition / danger',
        sampleSentence: "You mustn't cross when the signal is red.",
      },
      {
        modal: "Don't have to",
        meaning: 'करने की ज़रूरत नहीं (वैकल्पिक)',
        whenToUse: 'No obligation / free choice',
        sampleSentence: "You don't have to wear a tie on Casual Fridays.",
      },
    ],
    dailySentences: [
      {
        english: 'You must carry a valid boarding pass to enter the terminal.',
        hindi: 'टर्मिनल में प्रवेश करने के लिए आपके पास वैध बोर्डिंग पास अवश्य होना चाहिए।',
        highlightModal: 'must',
      },
      {
        english: 'Last night I had to stay up late to finish my slides.',
        hindi: 'कल रात मुझे अपनी स्लाइड्स पूरी करने के लिए देर तक जागना पड़ा।',
        highlightModal: 'had to',
      },
      {
        english: "You don't have to print the ticket; digital copies work fine.",
        hindi: 'आपको टिकट प्रिंट कराने की ज़रूरत नहीं है; डिजिटल कॉपी काफी है।',
        highlightModal: "don't have to",
      },
    ],
    dailyQuiz: [
      {
        id: 'dm4-q1',
        prompt: 'You ___ bring a gift to the party—just your presence is enough!',
        options: ["don't have to", "mustn't", 'cannot', 'had better not'],
        correctAnswer: "don't have to",
        explanation: 'Bringing a gift is optional, not forbidden, so "don\'t have to" fits.',
      },
    ],
  },
  {
    id: 'daily-mod-5',
    dayNumber: 5,
    title: 'Would & Shall: Hospitality, Offers & Invitations',
    hindiTitle: 'Would और Shall: मेज़बानी और विनम्र प्रस्ताव',
    subtitle: 'Sound warm, natural, and fluent when hosting guests or collaborating at work.',
    categoryId: 'offers_future',
    focusModalIds: ['would', 'shall', 'will'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Use "Would you like...?" to offer food, drinks, or invitations politely.',
        hindiPoint: 'चाय, कॉफी या निमंत्रण के लिए हमेशा "Would you like...?" का उपयोग करें।',
      },
      {
        point: 'Use "Shall I...?" to offer help and "Shall we...?" to suggest a group action.',
        hindiPoint: 'मदद की पेशकश के लिए "Shall I...?" और साथ कुछ करने के लिए "Shall we...?" बोलें।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Would',
        meaning: 'क्या आप पसंद करेंगे?',
        whenToUse: 'Polite offers & requests',
        sampleSentence: 'Would you like another samosa?',
      },
      {
        modal: 'Shall',
        meaning: 'क्या मैं/हम...?',
        whenToUse: 'Offers (I) & suggestions (we)',
        sampleSentence: 'Shall we take a five-minute break?',
      },
    ],
    dailySentences: [
      {
        english: 'Would you like to join our weekend book club?',
        hindi: 'क्या आप हमारे वीकेंड बुक क्लब में शामिल होना पसंद करेंगे?',
        highlightModal: 'Would',
      },
      {
        english: 'Shall I turn on the fan for you?',
        hindi: 'क्या मैं आपके लिए पंखा चला दूँ?',
        highlightModal: 'Shall',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm5-q1',
        prompt: '___ I help you carry those grocery bags upstairs?',
        options: ['Shall', 'Used to', 'Had better', 'Ought'],
        correctAnswer: 'Shall',
        explanation: '"Shall I + V1?" is a polite offer of help.',
      },
    ],
  },
  {
    id: 'daily-mod-6',
    dayNumber: 6,
    title: 'Used to vs Would: Talking About Childhood & Past Routines',
    hindiTitle: 'Used to बनाम Would: पुरानी यादें और आदतें',
    subtitle: 'Tell captivating stories about your past without mixing up states and actions.',
    categoryId: 'past_habits',
    focusModalIds: ['used-to', 'would'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Use "Used to" for BOTH past actions AND past states (live, have, be, like).',
        hindiPoint: '"Used to" पुरानी आदतों और पुरानी स्थिति (रहना, होना, पसंद करना) दोनों के लिए चलता है।',
      },
      {
        point: 'Use "Would" ONLY for repeated past actions with a clear time frame.',
        hindiPoint: '"Would" केवल बार-बार होने वाले पुराने कामों (actions) के लिए आता है, स्थिति के लिए नहीं।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Used to',
        meaning: 'किया करता था / हुआ करता था',
        whenToUse: 'Past habits + past states',
        sampleSentence: 'I used to live in Indore and used to cycle daily.',
      },
      {
        modal: 'Would',
        meaning: 'किया करता था (केवल क्रिया)',
        whenToUse: 'Repeated past actions only',
        sampleSentence: 'Every evening, Grandma would tell us folk tales.',
      },
    ],
    dailySentences: [
      {
        english: 'I used to be shy, but public speaking classes helped me.',
        hindi: 'मैं पहले शर्मीला हुआ करता था, लेकिन पब्लिक स्पीकिंग कक्षाओं ने मेरी मदद की।',
        highlightModal: 'used to',
      },
      {
        english: 'Whenever it rained, we would make paper boats.',
        hindi: 'जब भी बारिश होती थी, हम कागज़ की नावें बनाया करते थे।',
        highlightModal: 'would',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm6-q1',
        prompt: 'There ___ be an old cinema hall on this street.',
        options: ['used to', 'would', 'shall', 'needn’t'],
        correctAnswer: 'used to',
        explanation: '"Be" describes a past state/existence, so only "used to" works here (never "would").',
      },
    ],
  },
  {
    id: 'daily-mod-7',
    dayNumber: 7,
    title: 'Need to vs Needn’t & Be Able to Mastery',
    hindiTitle: 'Need to, Needn’t और Be Able to का सही प्रयोग',
    subtitle: 'Complete your modal toolkit with semi-modals for real-world fluency.',
    categoryId: 'obligation',
    focusModalIds: ['need-to', 'be-able-to'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Use "Need to + V1" for necessity, and "Needn\'t + V1" (no "to") when something isn\'t needed.',
        hindiPoint: 'ज़रूरत के लिए "Need to" और बिना ज़रूरत के लिए "Needn\'t" (बिना to) प्रयोग करें।',
      },
      {
        point: 'Never say "will can" — always use "will be able to" for future ability!',
        hindiPoint: 'भविष्य की क्षमता के लिए कभी "will can" न कहें — हमेशा "will be able to" बोलें।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Need to / Needn’t',
        meaning: 'ज़रूरत है / ज़रूरत नहीं',
        whenToUse: 'Practical necessity or polite exemption',
        sampleSentence: "We need to leave soon, but you needn't pack lunch.",
      },
      {
        modal: 'Be able to',
        meaning: 'कर पाना (सभी कालों में)',
        whenToUse: 'Future ability or specific past success',
        sampleSentence: 'Soon I will be able to speak English effortlessly.',
      },
    ],
    dailySentences: [
      {
        english: 'We need to check our luggage weight before heading out.',
        hindi: 'बाहर निकलने से पहले हमें अपने सामान का वजन जांचने की ज़रूरत है।',
        highlightModal: 'need to',
      },
      {
        english: 'With daily practice, you will be able to master all modals.',
        hindi: 'रोज़ाना अभ्यास से आप सभी मॉडल्स में माहिर हो पाएँगे।',
        highlightModal: 'will be able to',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm7-q1',
        prompt: 'If you practice every morning, you ___ speak smoothly within a month.',
        options: ['will be able to', 'will can', 'can able to', 'must to'],
        correctAnswer: 'will be able to',
        explanation: 'Future ability requires "will be able to".',
      },
    ],
  },
  {
    id: 'daily-mod-8',
    dayNumber: 8,
    title: 'Polite Office & Email Modals (Could, Would, May)',
    hindiTitle: 'ऑफिस और ईमेल में विनम्र मॉडल्स',
    subtitle: 'Upgrade blunt requests into crisp, professional workplace English.',
    categoryId: 'permission',
    focusModalIds: ['could', 'would', 'may'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Replace "Send me the file" with "Could you please share the file?"',
        hindiPoint: 'सीधे आदेश के बजाय "Could you please..." से संदेश विनम्र बनता है।',
      },
      {
        point: 'Use "Would you mind + V-ing?" for high-level courtesy.',
        hindiPoint: 'बहुत सम्मानपूर्वक पूछने के लिए "Would you mind + V-ing?" बोलें।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Could you',
        meaning: 'क्या आप कृपया...',
        whenToUse: 'Standard polite office ask',
        sampleSentence: 'Could you review this draft by 4 PM?',
      },
      {
        modal: 'Would you',
        meaning: 'क्या आप चाहेंगे / करेंगे',
        whenToUse: 'Polite scheduling & requests',
        sampleSentence: 'Would you be available for a quick sync?',
      },
    ],
    dailySentences: [
      {
        english: 'Could you please clarify the deadline for this milestone?',
        hindi: 'क्या आप कृपया इस माइलस्टोन की अंतिम तिथि स्पष्ट कर सकते हैं?',
        highlightModal: 'Could',
      },
      {
        english: 'May I reschedule our 3 PM call to tomorrow morning?',
        hindi: 'क्या मैं हमारी दोपहर 3 बजे की कॉल को कल सुबह के लिए रीशेड्यूल कर सकता हूँ?',
        highlightModal: 'May',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm8-q1',
        prompt: 'Which is the most professional way to ask your client for feedback?',
        options: [
          'Could you please share your feedback on this proposal?',
          'Give me your feedback right now.',
          'May you to give me feedback?',
          'You must give feedback.',
        ],
        correctAnswer: 'Could you please share your feedback on this proposal?',
        explanation: '"Could you please..." is courteous, clear, and natural in business communication.',
      },
    ],
  },
  {
    id: 'daily-mod-9',
    dayNumber: 9,
    title: 'Logical Deduction: Must vs Can’t vs Might',
    hindiTitle: 'तर्क और अनुमान: Must (95%) बनाम Can’t (0%)',
    subtitle: 'Be a detective in English—deduce what is true from clues around you.',
    categoryId: 'possibility',
    focusModalIds: ['must', 'might', 'can'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: '95% sure it IS true → "must" ("He must be at home; his bike is outside").',
        hindiPoint: 'जब सबूत से पक्का लगे कि बात सच है → "must" लगाएँ।',
      },
      {
        point: '95% sure it is IMPOSSIBLE → "can\'t" (NOT "mustn\'t"!) ("That can\'t be true!").',
        hindiPoint: 'जब सबूत से लगे कि यह असंभव है → "can\'t" लगाएँ ("mustn\'t" नहीं!)।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Must',
        meaning: 'पक्का होगा (95% हाँ)',
        whenToUse: 'Strong positive clue',
        sampleSentence: 'She won the gold medal—she must be thrilled!',
      },
      {
        modal: "Can't",
        meaning: 'बिलकुल नहीं हो सकता (0%)',
        whenToUse: 'Strong negative clue',
        sampleSentence: "It can't be 10 PM already—the sun just set!",
      },
    ],
    dailySentences: [
      {
        english: 'You have been driving for eight hours; you must be hungry.',
        hindi: 'आप आठ घंटे से गाड़ी चला रहे हैं; आपको ज़रूर भूख लगी होगी।',
        highlightModal: 'must',
      },
      {
        english: "That can't be Rahul—he flew to London last night!",
        hindi: 'वह राहुल नहीं हो सकता—वह तो कल रात लंदन गया था!',
        highlightModal: "can't",
      },
    ],
    dailyQuiz: [
      {
        id: 'dm9-q1',
        prompt: "She just ate a huge lunch ten minutes ago. She ___ be hungry already!",
        options: ["can't", "mustn't", 'should', 'ought'],
        correctAnswer: "can't",
        explanation: 'Logical impossibility uses "can\'t" (not "mustn\'t").',
      },
    ],
  },
  {
    id: 'daily-mod-10',
    dayNumber: 10,
    title: 'Travel & Restaurant Modals',
    hindiTitle: 'यात्रा और रेस्टोरेंट में उपयोगी मॉडल्स',
    subtitle: 'Order food, check hotel rules, and navigate airports smoothly.',
    categoryId: 'permission',
    focusModalIds: ['would', 'could', 'can', 'have-to'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: 'Order naturally with "Could I have...?" or "I would like...".',
        hindiPoint: 'ऑर्डर देने के लिए "Could I have...?" या "I would like..." सबसे बढ़िया है।',
      },
      {
        point: 'Ask about airport or hotel rules using "Do I have to...?"',
        hindiPoint: 'नियम पूछने के लिए "Do I have to...?" का इस्तेमाल करें।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Could I have',
        meaning: 'क्या मुझे मिल सकता है',
        whenToUse: 'Ordering at cafés/restaurants',
        sampleSentence: 'Could I have a glass of fresh lime soda, please?',
      },
      {
        modal: 'Do I have to',
        meaning: 'क्या मुझे करना पड़ेगा',
        whenToUse: 'Asking about check-in/travel rules',
        sampleSentence: 'Do I have to check in my small backpack?',
      },
    ],
    dailySentences: [
      {
        english: 'Could we have a window table for two, please?',
        hindi: 'क्या हमें कृपया दो लोगों के लिए खिड़की के पास वाली टेबल मिल सकती है?',
        highlightModal: 'Could',
      },
      {
        english: 'I would like to extend my hotel stay by one extra night.',
        hindi: 'मैं अपने होटल का ठहराव एक अतिरिक्त रात के लिए बढ़ाना चाहूँगा।',
        highlightModal: 'would',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm10-q1',
        prompt: 'At a café: "___ I have a medium cappuccino with less sugar, please?"',
        options: ['Could', 'Must', 'Dare', 'Used to'],
        correctAnswer: 'Could',
        explanation: '"Could I have...?" is polite and idiomatic when ordering.',
      },
    ],
  },
  {
    id: 'daily-mod-11',
    dayNumber: 11,
    title: 'Will vs Would: Real Promises vs Imaginary Dreams',
    hindiTitle: 'Will बनाम Would: हकीकत बनाम कल्पना',
    subtitle: 'Distinguish real future plans from "what if" dreams.',
    categoryId: 'offers_future',
    focusModalIds: ['will', 'would'],
    estimatedMinutes: 5,
    keyTakeaways: [
      {
        point: '"Will" is for real plans & real conditions ("If it rains, I will stay in").',
        hindiPoint: '"Will" वास्तविक भविष्य और असली स्थिति के लिए है।',
      },
      {
        point: '"Would" is for imaginary situations ("If I won a lottery, I would travel the world").',
        hindiPoint: '"Would" काल्पनिक बातों के लिए है।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Will',
        meaning: 'करूँगा (असली योजना)',
        whenToUse: 'Real future condition',
        sampleSentence: 'If you study today, you will score well.',
      },
      {
        modal: 'Would',
        meaning: 'करता (काल्पनिक)',
        whenToUse: 'Imaginary condition',
        sampleSentence: 'If I had wings, I would fly over the Himalayas.',
      },
    ],
    dailySentences: [
      {
        english: 'I will finish this chapter before dinner tonight.',
        hindi: 'मैं आज रात डिनर से पहले यह अध्याय पूरा कर लूँगा।',
        highlightModal: 'will',
      },
      {
        english: 'If I lived by the ocean, I would go kayaking every Sunday.',
        hindi: 'अगर मैं समुद्र के किनारे रहता, तो हर रविवार कयाकिंग करने जाता।',
        highlightModal: 'would',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm11-q1',
        prompt: 'If I spoke Japanese fluently, I ___ work in Tokyo for a year.',
        options: ['would', 'will', 'must', 'shall'],
        correctAnswer: 'would',
        explanation: 'Imaginary present situation ("If I spoke...") pairs with "would".',
      },
    ],
  },
  {
    id: 'daily-mod-12',
    dayNumber: 12,
    title: 'Dare & Courageous Expressions',
    hindiTitle: 'Dare: साहस और चुनौती के वाक्य',
    subtitle: 'Learn how "dare" works both as a modal and an action verb.',
    categoryId: 'past_habits',
    focusModalIds: ['dare'],
    estimatedMinutes: 4,
    keyTakeaways: [
      {
        point: 'Use "How dare you + V1" (no "to") to express shock at bold or rude behavior.',
        hindiPoint: 'गुस्से या हैरानी के लिए "How dare you + V1" (बिना to) बोलें।',
      },
      {
        point: 'Use "daren\'t + V1" or "don\'t dare to + V1" to show fear or hesitation.',
        hindiPoint: 'डर या झिझक के लिए "daren\'t" या "don\'t dare to" लगाएँ।',
      },
    ],
    comparisonRows: [
      {
        modal: "Daren't",
        meaning: 'हिम्मत नहीं होना',
        whenToUse: 'Modal negative (no "to")',
        sampleSentence: "I daren't wake the sleeping baby.",
      },
      {
        modal: 'Dare to',
        meaning: 'साहस करना',
        whenToUse: 'Inspirational positive',
        sampleSentence: 'Dare to start even if you start small.',
      },
    ],
    dailySentences: [
      {
        english: 'She dared to launch her startup straight out of college.',
        hindi: 'उसने कॉलेज के तुरंत बाद अपना स्टार्टअप शुरू करने की हिम्मत की।',
        highlightModal: 'dared',
      },
      {
        english: "He daren't check his exam score in front of everyone.",
        hindi: 'सबके सामने अपना परीक्षा स्कोर देखने की उसकी हिम्मत नहीं हो रही।',
        highlightModal: "daren't",
      },
    ],
    dailyQuiz: [
      {
        id: 'dm12-q1',
        prompt: 'Nobody ___ question the coach during practice.',
        options: ["daren't", 'dare to', 'dared', 'daring'],
        correctAnswer: 'dared',
        explanation: 'Affirmative past courage ("Nobody dared...") fits naturally here.',
      },
    ],
  },
  {
    id: 'daily-mod-13',
    dayNumber: 13,
    title: 'Modal Past Forms: Should Have, Could Have, Must Have',
    hindiTitle: 'भूतकाल के मॉडल्स: Should Have, Could Have, Must Have',
    subtitle: 'Level up to B1–B2 fluency by pairing modals with "have + V3".',
    categoryId: 'possibility',
    focusModalIds: ['should', 'could', 'must', 'might'],
    estimatedMinutes: 6,
    keyTakeaways: [
      {
        point: 'Should have + V3 = regret or missed right action ("You should have called").',
        hindiPoint: 'Should have + V3 = करना चाहिए था (पछतावा/सलाह)।',
      },
      {
        point: 'Could have + V3 = missed possibility ("We could have won").',
        hindiPoint: 'Could have + V3 = कर सकते थे (संभव था पर हुआ नहीं)।',
      },
      {
        point: 'Must have + V3 = logical past conclusion ("He must have left").',
        hindiPoint: 'Must have + V3 = पक्का किया होगा (अनुमान)।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Should have + V3',
        meaning: 'करना चाहिए था',
        whenToUse: 'Past regret / advice',
        sampleSentence: 'I should have left ten minutes earlier.',
      },
      {
        modal: 'Must have + V3',
        meaning: 'ज़रूर किया होगा',
        whenToUse: 'Strong past guess',
        sampleSentence: 'She must have worked all weekend.',
      },
    ],
    dailySentences: [
      {
        english: 'You should have saved the receipt for exchange.',
        hindi: 'आपको बदलने के लिए रसीद संभाल कर रखनी चाहिए थी।',
        highlightModal: 'should',
      },
      {
        english: 'Look at the wet streets—it must have poured last night.',
        hindi: 'गीली सड़कें देखो—कल रात पक्का मूसलाधार बारिश हुई होगी।',
        highlightModal: 'must',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm13-q1',
        prompt: 'Why is the cookie jar empty? Someone ___ eaten all the cookies!',
        options: ['must have', 'should have', 'would to', 'used to'],
        correctAnswer: 'must have',
        explanation: 'Logical conclusion about a past event uses "must have + V3".',
      },
    ],
  },
  {
    id: 'daily-mod-14',
    dayNumber: 14,
    title: 'Master Review: Real-Life Conversation Mix',
    hindiTitle: 'मास्टर रिवीज़न: रोज़मर्रा की बातचीत में सभी मॉडल्स',
    subtitle: 'Combine ability, permission, advice, obligation, and deduction smoothly.',
    categoryId: 'advice',
    focusModalIds: ['can', 'could', 'should', 'must', 'would'],
    estimatedMinutes: 6,
    keyTakeaways: [
      {
        point: 'Every pure modal follows ONE golden rule: Subject + Modal + V1 (no -s, no -ing, no "to").',
        hindiPoint: 'हर मुख्य मॉडल का एक सुनहरा नियम: Subject + Modal + V1 (बिना -s, -ing या "to")।',
      },
      {
        point: 'Pick your modal by meaning: Ability (can), Politeness (could/would), Advice (should), Necessity (must/have to).',
        hindiPoint: 'संदर्भ के अनुसार चुनें: क्षमता (can), विनम्रता (could/would), सलाह (should), अनिवार्यता (must/have to)।',
      },
    ],
    comparisonRows: [
      {
        modal: 'Can / Could',
        meaning: 'क्षमता / विनम्रता',
        whenToUse: 'Skills & requests',
        sampleSentence: 'Could you help? I can fix the layout.',
      },
      {
        modal: 'Should / Must',
        meaning: 'सलाह / अनिवार्यता',
        whenToUse: 'Advice vs strict duty',
        sampleSentence: 'You should rest, and you must take your meds.',
      },
    ],
    dailySentences: [
      {
        english: 'Could you pass the water bottle? You should stay hydrated too!',
        hindi: 'क्या आप पानी की बोतल दे सकते हैं? आपको भी पानी पीते रहना चाहिए!',
        highlightModal: 'Could / should',
      },
      {
        english: 'I can explain the rules now, or we could practice together.',
        hindi: 'मैं अभी नियम समझा सकता हूँ, या हम साथ में अभ्यास कर सकते हैं।',
        highlightModal: 'can / could',
      },
    ],
    dailyQuiz: [
      {
        id: 'dm14-q1',
        prompt: 'Which rule is ALWAYS true for pure modal verbs (can, must, should, may, might)?',
        options: [
          'They are followed directly by the base verb (V1)',
          'They add -s with he/she/it',
          'They always require "to" before the verb',
          'They use "do" in questions',
        ],
        correctAnswer: 'They are followed directly by the base verb (V1)',
        explanation: 'All pure modal verbs are followed directly by V1 without "-s" or "to".',
      },
    ],
  },
];

export function getModalById(id: string): ModalItem | undefined {
  return ALL_MODALS.find((m) => m.id === id);
}

export function getModalCategoryById(id: string): ModalCategory | undefined {
  return MODAL_CATEGORIES.find((c) => c.id === id);
}

/**
 * Deterministically picks today's daily module based on the local calendar day,
 * rotating through the 14-day curriculum so a new module appears every day.
 */
export function getTodaysDailyModule(date = new Date()): DailyModalModule {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diffMs = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const index = dayOfYear % DAILY_MODAL_MODULES.length;
  return DAILY_MODAL_MODULES[index];
}

export function getTodayIsoDate(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

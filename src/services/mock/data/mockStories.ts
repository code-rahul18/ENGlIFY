import { StoryItem } from '../../../types';

export const INITIAL_MOCK_STORIES: StoryItem[] = [
  {
    id: 'story-1',
    title: 'The Power of Daily Habits',
    hindiTitle: 'The Power of Daily Habits',
    summary: 'A short story about how 15 minutes of regular English practice transformed Arjun’s confidence.',
    category: 'inspirational',
    cefrLevel: 'B1',
    estimatedReadTimeMinutes: 3,
    wordCount: 220,
    coverImageUrl: '/images/stories/arjun-meeting.jpg',
    coverImageCaption: 'Arjun stayed silent in meetings even though his notebook was full of strong ideas.',
    paragraphs: [
      {
        id: 'p-1',
        paragraphIndex: 1,
        englishText: 'Arjun always felt nervous whenever someone spoke to him in English. In office meetings, he had brilliant ideas, but hesitation kept him silent.',
        hindiTranslation: 'Arjun felt hesitation when speaking English during corporate meetings.',
      },
      {
        id: 'p-2',
        paragraphIndex: 2,
        englishText: 'One evening, his mentor suggested a simple strategy: spend just fifteen minutes every morning reading aloud and learning ten new words with their practical usage.',
        hindiTranslation: 'His mentor advised reading aloud for 15 minutes each morning.',
      },
      {
        id: 'p-3',
        paragraphIndex: 3,
        englishText: 'With quiet persistence, Arjun followed this routine every single day. Within three months, his vocabulary expanded, and he spoke during discussions with calm confidence.',
        hindiTranslation: 'Within three months, his speaking confidence improved noticeably.',
        imageUrl: '/images/stories/arjun-presenting.jpg',
        imageCaption: 'Within three months of daily practice, Arjun spoke during discussions with calm confidence.',
        imageLayout: 'right',
      }
    ],
    comprehensionQuestions: [
      {
        id: 'cq-1',
        question: 'Why did Arjun remain silent during office meetings?',
        options: ['He lacked good ideas', 'He felt hesitation and anxiety', 'He did not care about the work', 'He arrived late'],
        correctOptionIndex: 1,
        explanation: 'Arjun had brilliant ideas, but hesitation and nervousness kept him quiet.',
      },
      {
        id: 'cq-2',
        question: 'What habit did his mentor recommend?',
        options: ['Memorizing a dictionary', 'Spending 15 minutes daily reading aloud and learning 10 words', 'Watching films without subtitles', 'Speaking only with native speakers'],
        correctOptionIndex: 1,
        explanation: 'His mentor advised dedicating 15 minutes every morning to read aloud and learn 10 words.',
      }
    ]
  },
  {
    id: 'story-2',
    title: 'A Morning at the Cafe',
    hindiTitle: 'A Morning at the Cafe',
    summary: 'Real-world conversational English for greeting the barista, ordering food, and asking questions politely.',
    category: 'daily_conversations',
    cefrLevel: 'A2',
    estimatedReadTimeMinutes: 2,
    wordCount: 160,
    coverImageUrl: '/images/stories/cafe-morning.jpg',
    coverImageCaption: 'Polite everyday phrasing turns a quick coffee order into a warm conversation.',
    paragraphs: [
      {
        id: 'p-21',
        paragraphIndex: 1,
        englishText: 'Rohan walked into the bustling cafe. The sweet aroma of freshly ground coffee beans filled the warm room.',
        hindiTranslation: 'Rohan entered the lively cafe.',
      },
      {
        id: 'p-22',
        paragraphIndex: 2,
        englishText: '"Good morning! What can I get started for you today?" the friendly barista asked with a pleasant smile.',
        hindiTranslation: 'The barista politely took his order.',
      },
      {
        id: 'p-23',
        paragraphIndex: 3,
        englishText: '"Could I please have a medium cappuccino with oat milk, and one blueberry muffin?" Rohan replied clearly.',
        hindiTranslation: 'Rohan requested his cappuccino and muffin with courteous phrasing.',
        imageUrl: '/images/stories/cafe-cappuccino-muffin.jpg',
        imageCaption: 'A warm cappuccino with oat milk and a freshly baked blueberry muffin.',
        imageLayout: 'right',
      }
    ],
    comprehensionQuestions: [
      {
        id: 'cq-21',
        question: 'Which modal phrase did Rohan use to order politely?',
        options: ['Give me', 'Could I please have', 'I want now', 'Fetch me'],
        correctOptionIndex: 1,
        explanation: '"Could I please have" is a courteous, polite way to make a request in English.',
      }
    ]
  },
  {
    id: 'story-3',
    title: 'Dr. Kalam: The Wings of Fire',
    hindiTitle: 'Dr. Kalam: Wings of Fire',
    summary: 'An inspiring account of perseverance and dedication from India’s beloved missile scientist.',
    category: 'inspirational',
    cefrLevel: 'B2',
    estimatedReadTimeMinutes: 4,
    wordCount: 260,
    coverImageUrl: '/images/stories/kalam-rameswaram.jpg',
    coverImageCaption: 'From the coastal mornings of Rameswaram to the frontiers of aerospace research.',
    paragraphs: [
      {
        id: 'p-31',
        paragraphIndex: 1,
        englishText: 'Born in the quiet island town of Rameswaram, Dr. A.P.J. Abdul Kalam distributed newspapers in his childhood to support his family.',
        hindiTranslation: 'Dr. Kalam worked with immense dedication from his early days in Rameswaram.',
      },
      {
        id: 'p-32',
        paragraphIndex: 2,
        englishText: 'He faced numerous obstacles, including missing out on his lifelong dream of becoming a fighter pilot by just one rank.',
        hindiTranslation: 'He encountered early setbacks in his dream career.',
      },
      {
        id: 'p-33',
        paragraphIndex: 3,
        englishText: 'Instead of succumbing to disappointment, he channeled his energy into aeronautical engineering, eventually guiding India into the space and missile age.',
        hindiTranslation: 'He turned challenges into pioneering achievements.',
        imageUrl: '/images/stories/kalam-aeronautics.jpg',
        imageCaption: 'Dedicated aeronautical research turned early setbacks into space-age milestones.',
        imageLayout: 'right',
      }
    ],
    comprehensionQuestions: [
      {
        id: 'cq-31',
        question: 'How did Dr. Kalam respond when he was not selected as a fighter pilot?',
        options: ['He gave up on science', 'He redirected his energy into aeronautics and research', 'He complained to authorities', 'He left the field entirely'],
        correctOptionIndex: 1,
        explanation: 'He redirected his focus and passion towards aeronautical engineering and rocket science.',
      }
    ]
  },
  {
    id: 'story-4',
    title: 'Leading an Effective Standup Meeting',
    hindiTitle: 'Effective Standup Meetings',
    summary: 'Essential phrases and etiquette for daily professional software and corporate standups.',
    category: 'professional_business',
    cefrLevel: 'B2',
    estimatedReadTimeMinutes: 3,
    wordCount: 210,
    coverImageUrl: '/images/stories/standup-meeting.jpg',
    coverImageCaption: 'A crisp 15-minute standup focuses on progress, plans, and blockers.',
    paragraphs: [
      {
        id: 'p-41',
        paragraphIndex: 1,
        englishText: 'In modern workplaces, brevity and clarity are paramount. A daily standup should never exceed fifteen minutes.',
        hindiTranslation: 'Clarity and conciseness are essential in daily standups.',
      },
      {
        id: 'p-42',
        paragraphIndex: 2,
        englishText: 'Each member typically answers three straightforward questions: what was completed yesterday, what is planned today, and whether there are any blockers.',
        hindiTranslation: 'Team members address yesterday updates, today plans, and blockers.',
      }
    ],
    comprehensionQuestions: [
      {
        id: 'cq-41',
        question: 'What is the recommended maximum duration for a daily standup?',
        options: ['45 minutes', '15 minutes', '1 hour', '5 minutes'],
        correctOptionIndex: 1,
        explanation: 'A standup meeting should remain focused and brief, ideally lasting 15 minutes or less.',
      }
    ]
  }
];

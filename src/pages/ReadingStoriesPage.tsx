import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { StoryCategory } from '../types';
import { BookPage } from '../components/common/BookPage';
import { useAdmin } from '../context/AdminContext';

const STORY_CHAPTERS: {
  id: 'all' | StoryCategory;
  title: string;
  hindi: string;
  description: string;
}[] = [
  {
    id: 'all',
    title: 'Complete Table of Contents',
    hindi: 'सभी कहानियों की लिस्ट',
    description: 'Browse every chapter in the English Storybook and tap any story to open its pages.',
  },
  {
    id: 'daily_conversations',
    title: 'Daily Conversations',
    hindi: 'रोज़ाना की बातचीत',
    description: 'Simple everyday stories from cafes, markets, and friendly chats.',
  },
  {
    id: 'inspirational',
    title: 'Inspirational Stories',
    hindi: 'मोटिवेशनल कहानियाँ',
    description: 'Short biographies and uplifting stories that build reading confidence.',
  },
  {
    id: 'professional_business',
    title: 'Work & Business',
    hindi: 'ऑफिस और प्रोफेशनल इंग्लिश',
    description: 'Practical office, teamwork, and presentation stories.',
  },
];

export const ReadingStoriesPage: React.FC = () => {
  const { stories } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState<'all' | StoryCategory>('all');

  const activeChapter =
    STORY_CHAPTERS.find((c) => c.id === selectedCategory) ?? STORY_CHAPTERS[0];

  const filteredStories =
    selectedCategory === 'all'
      ? stories
      : stories.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full py-2 animate-fade-up">
      <BookPage
        variant="maplitho"
        runningBookTitle="ENGLIFY · ENGLISH STORYBOOK"
        chapterLabel="Table of Contents · Storybook"
        title={activeChapter.title}
        hindiTitle={activeChapter.hindi}
        subtitle={activeChapter.description}
        pageNumber={1}
        totalPages={1}
        headerActions={
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs font-bold text-[#9a3412]">
            <Sparkles className="w-3.5 h-3.5" />
            Tap any word inside to translate
          </span>
        }
      >
        {/* Chapter Filter Tabs inside the Printed Book */}
        <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
          {STORY_CHAPTERS.map((chap) => {
            const isActive = chap.id === selectedCategory;
            const count =
              chap.id === 'all'
                ? stories.length
                : stories.filter((s) => s.category === chap.id).length;

            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setSelectedCategory(chap.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  isActive
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                    : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e9dcc0]'
                }`}
              >
                {chap.id === 'all' ? 'All Chapters' : chap.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Printed Book Table of Contents List */}
        <div className="divide-y divide-[#705634]/15">
          {filteredStories.map((story, idx) => {
            const pageCount = Math.max(1, Math.ceil(story.paragraphs.length / 2));
            const thumbUrl =
              story.coverImageUrl || story.paragraphs.find((p) => p.imageUrl)?.imageUrl;
            return (
              <Link
                key={story.id}
                to={`/reading/${story.id}`}
                className="group block py-5 first:pt-1 last:pb-1 transition-colors hover:bg-[#f2e8d0]/60 -mx-3 px-3 rounded-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                    {thumbUrl && (
                      <div className="shrink-0 w-20 h-16 sm:w-28 sm:h-20 rounded-lg bg-[#f3ead3] p-1 border border-[#c5b08a] shadow-sm overflow-hidden">
                        <img
                          src={thumbUrl}
                          alt={story.title}
                          loading="lazy"
                          className="w-full h-full object-cover rounded-[5px] group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-serif italic text-xs font-bold text-[#9a3412]">
                          Chapter {idx + 1}
                        </span>
                        <span className="text-[#cbb793]">·</span>
                        <span className="px-2 py-0.5 rounded border border-[#0f5257]/30 bg-[#0f5257]/10 text-[#0f5257] text-[11px] font-extrabold">
                          {story.cefrLevel} Level
                        </span>
                        <span className="text-xs font-semibold text-[#6e5d49] inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#9a3412]" />
                          {story.estimatedReadTimeMinutes} min · {pageCount} {pageCount === 1 ? 'page' : 'pages'}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                          {story.title}
                        </h2>
                      </div>

                      <p className="text-sm text-[#4e4234] leading-relaxed line-clamp-2">
                        {story.summary}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                      <BookOpen className="w-3.5 h-3.5" />
                      Open Book
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </BookPage>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Volume2, Sparkles, CheckCircle2, Languages, Type, Image as ImageIcon } from 'lucide-react';
import { readingService } from '../services';
import { StoryItem } from '../types';
import { BookPage } from '../components/common/BookPage';
import { BookIllustration } from '../components/reading/BookIllustration';
import { InteractiveText } from '../components/smart-word/InteractiveText';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';
import {
  getLastStorySession,
  markDailyTask,
  saveLastStorySession,
} from '../utils/dailyProgress';

export const StoryReaderPage: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [story, setStory] = useState<StoryItem | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showPictures, setShowPictures] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<'base' | 'lg' | 'xl'>('lg');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { speak, isSpeaking, stopSpeaking } = useSpeech();

  useEffect(() => {
    if (storyId) {
      const resumeRequested = searchParams.get('resume') === '1';
      const saved = getLastStorySession();
      const restoredPage =
        resumeRequested && saved && saved.storyId === storyId && saved.page > 0
          ? saved.page
          : 1;
      setCurrentPage(restoredPage);
      setShowResults(false);
      setSelectedAnswers({});
      stopSpeaking();
      readingService.getStoryById(storyId).then((res) => {
        if (res) {
          setStory(res);
          const total = Math.max(1, Math.ceil(res.paragraphs.length / 2));
          const safePage = Math.min(restoredPage, total);
          setCurrentPage(safePage);
          markDailyTask('readDone');
        }
      });
    }
  }, [storyId, searchParams, stopSpeaking]);

  useEffect(() => {
    if (!story) return;
    const total = Math.max(1, Math.ceil(story.paragraphs.length / 2));
    saveLastStorySession({
      storyId: story.id,
      title: story.title,
      page: currentPage,
      totalPages: total,
    });
  }, [story, currentPage]);

  if (!story) {
    return (
      <div className="text-center py-24 space-y-5">
        <p className="text-[var(--app-muted)] text-base">Opening book page...</p>
        <button
          type="button"
          onClick={() => navigate('/reading')}
          className="px-4 py-2 rounded-xl bg-[var(--app-card)] border border-[var(--app-border)] text-sm font-bold text-[var(--app-text)]"
        >
          Back to Stories
        </button>
      </div>
    );
  }

  const PARAGRAPHS_PER_PAGE = 2;
  const totalPages = Math.max(1, Math.ceil(story.paragraphs.length / PARAGRAPHS_PER_PAGE));
  const visibleParagraphs = story.paragraphs.slice(
    (currentPage - 1) * PARAGRAPHS_PER_PAGE,
    currentPage * PARAGRAPHS_PER_PAGE,
  );

  const handlePlayFullNarration = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const fullText = visibleParagraphs.map((p) => p.englishText).join(' ');
    speak(fullText, 0.95);
  };

  const handleSelectOption = (qId: string, optIndex: number) => {
    sounds.playClick();
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIndex }));
  };

  const handleSubmitQuiz = () => {
    sounds.playCorrect();
    setShowResults(true);
  };

  const textSizeClass =
    fontSize === 'base'
      ? 'text-[17px] leading-[1.9]'
      : fontSize === 'xl'
      ? 'text-[21px] sm:text-[22px] leading-[2]'
      : 'text-[18px] sm:text-[20px] leading-[1.95]';

  const hasAnyImages = Boolean(
    story.coverImageUrl || story.paragraphs.some((p) => Boolean(p.imageUrl)),
  );

  return (
    <div className="space-y-8 py-2">
      <BookPage
        variant="maplitho"
        chapterLabel={`${story.cefrLevel} Level · ${story.estimatedReadTimeMinutes} min read`}
        title={story.title}
        pageNumber={currentPage}
        totalPages={totalPages}
        onBack={() => navigate('/reading')}
        backLabel="All Stories"
        onPrevPage={
          currentPage > 1
            ? () => {
                setCurrentPage((p) => p - 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            : undefined
        }
        onNextPage={
          currentPage < totalPages
            ? () => {
                setCurrentPage((p) => p + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            : undefined
        }
        headerActions={
          <div className="flex items-center gap-2 flex-wrap">
            {hasAnyImages && (
              <button
                type="button"
                onClick={() => setShowPictures((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                  showPictures
                    ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                    : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#f2e8d0]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Pictures {showPictures ? 'On' : 'Off'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                showNotes
                  ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412]'
                  : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#f2e8d0]'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              Page Summary {showNotes ? 'On' : 'Off'}
            </button>

            <div className="inline-flex items-center rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-0.5 text-xs font-bold">
              <Type className="w-3.5 h-3.5 text-[#7a6b58] mx-1.5" />
              {(['base', 'lg', 'xl'] as const).map((sz, idx) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-1 rounded-lg transition-colors ${
                    fontSize === sz
                      ? 'bg-[#9a3412] text-[#fbf5e6]'
                      : 'text-[#5c4e3d] hover:text-[#1f1912]'
                  }`}
                >
                  {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePlayFullNarration}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold shadow-sm transition-all"
            >
              <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-pulse' : ''}`} />
              {isSpeaking ? 'Stop Audio' : 'Read Page Aloud'}
            </button>
          </div>
        }
      >
        {/* Chapter Opening Illustration (Frontispiece) on Page 1 */}
        {currentPage === 1 && showPictures && story.coverImageUrl && (
          <BookIllustration
            src={story.coverImageUrl}
            alt={story.title}
            caption={story.coverImageCaption || story.summary}
            plateNumber="Chapter Plate"
            layout="full"
            className="mb-2"
          />
        )}

        {/* Story Paragraphs formatted like printed Maplitho book prose */}
        <div className={`font-serif text-[#1f1912] space-y-7 ${textSizeClass}`}>
          {visibleParagraphs.map((p, idx) => (
            <div key={p.id} className="space-y-3">
              <div className="flow-root">
                {showPictures && p.imageUrl && (
                  <BookIllustration
                    src={p.imageUrl}
                    alt={p.imageCaption || `${story.title} — Illustration ${p.paragraphIndex}`}
                    caption={p.imageCaption}
                    plateNumber={`Fig. ${p.paragraphIndex}`}
                    layout={p.imageLayout ?? 'right'}
                  />
                )}

                <div
                  className={
                    currentPage === 1 && idx === 0
                      ? 'first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#9a3412]'
                      : 'indent-6'
                  }
                >
                  <InteractiveText text={p.englishText} />
                </div>
              </div>

              {showNotes && p.hindiTranslation && (
                <p className="font-sans text-xs sm:text-sm text-[#5c4e3d] bg-[#f2e8d0]/80 border-l-2 border-[#9a3412]/60 pl-3.5 py-2 rounded-r-lg">
                  <span className="font-bold text-[#9a3412] mr-1.5">Note:</span>
                  {p.hindiTranslation}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* End of Chapter Comprehension Check on the last page */}
        {currentPage === totalPages && story.comprehensionQuestions.length > 0 && (
          <section className="space-y-5 pt-7 border-t-2 border-double border-[#705634]/25">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="font-serif text-xl font-bold text-[#1f1912] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#9a3412]" />
                <span>Exercise · End of Chapter Check</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#5c4e3d]">
                {story.comprehensionQuestions.length} Questions
              </span>
            </div>

            <div className="space-y-4">
              {story.comprehensionQuestions.map((q, idx) => {
                const selectedOpt = selectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl bg-[#f5edd9] border border-[#cbb793]/70 p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="font-serif font-bold text-base sm:text-lg text-[#1f1912]">
                      {idx + 1}. {q.question}
                    </div>

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selectedOpt === optIdx;
                        const isCorrect = q.correctOptionIndex === optIdx;

                        let btnStyle =
                          'border-[#cbb793]/80 bg-[#fbf5e6] hover:bg-[#efe4cb] text-[#2f261c]';
                        if (showResults) {
                          if (isCorrect) {
                            btnStyle =
                              'border-emerald-700/60 bg-emerald-700/15 text-emerald-950 font-bold';
                          } else if (isSelected && !isCorrect) {
                            btnStyle =
                              'border-red-700/60 bg-red-700/15 text-red-950';
                          }
                        } else if (isSelected) {
                          btnStyle =
                            'border-[#9a3412] bg-[#9a3412]/12 text-[#7c2d12] font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={showResults}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                          >
                            <span>
                              <strong className="mr-2 font-mono text-xs text-[#7a6b58]">
                                {String.fromCharCode(65 + optIdx)}.
                              </strong>
                              {opt}
                            </span>
                            {showResults && isCorrect && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {showResults && (
                      <div className="p-3 rounded-lg bg-[#0f5257]/10 border border-[#0f5257]/25 text-xs sm:text-sm text-[#0f5257]">
                        <strong className="font-bold">Answer Explanation:</strong>{' '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!showResults && (
              <button
                type="button"
                disabled={
                  Object.keys(selectedAnswers).length < story.comprehensionQuestions.length
                }
                onClick={handleSubmitQuiz}
                className="w-full py-3 rounded-xl bg-[#0f5257] hover:bg-[#0b3e42] disabled:opacity-40 disabled:pointer-events-none text-[#fbf5e6] text-sm font-bold shadow-sm transition-all"
              >
                Check Answers
              </button>
            )}
          </section>
        )}
      </BookPage>
    </div>
  );
};

import React, { useState } from 'react';
import { WordItem } from '../../types/vocabulary.types';
import { Volume2, ChevronLeft, ChevronRight, RotateCcw, Bookmark, AlertCircle, CheckCircle, Eye } from 'lucide-react';

interface WordFlashcardProps {
  words: WordItem[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onGotIt: (wordId: string) => void;
  onNeedsReview: (wordId: string) => void;
  onOpenDetail: (word: WordItem) => void;
  onToggleSave: (wordId: string) => void;
}

export const WordFlashcard: React.FC<WordFlashcardProps> = ({
  words, currentIndex, onNext, onPrev, onGotIt, onNeedsReview, onOpenDetail, onToggleSave,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const word = words[currentIndex];

  React.useEffect(() => {
    setIsFlipped(false);
  }, [currentIndex]);

  const speakWord = () => {
    if ('speechSynthesis' in window && word) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!word) return null;

  const progress = ((currentIndex + 1) / words.length) * 100;

  return (
    <div className="theme-book-scope max-w-xl mx-auto space-y-5">
      {/* Progress bar */}
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-bold text-[#5c4e3d]">
          {currentIndex + 1} / {words.length} words
        </span>
        <span className="text-sm font-bold text-[#9a3412]">
          {Math.round(progress)}% done
        </span>
      </div>
      <div className="w-full h-2 bg-[#e8dac0] border border-[#cbb793] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#9a3412] rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Flashcard (Maplitho Cream Index Card) */}
      <div
        className="relative cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          className="relative w-full transition-all duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            minHeight: '300px',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 w-full rounded-2xl bg-[#fbf5e6] border-2 border-[#cbb793]
                       p-8 flex flex-col items-center justify-center gap-4 shadow-md"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-4xl font-bold text-[#1f1912] tracking-tight">
                {word.word}
              </h2>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); speakWord(); }}
                className="w-10 h-10 rounded-full bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] flex items-center justify-center transition-colors"
              >
                <Volume2 size={18} />
              </button>
            </div>
            <p className="text-[#8c3b14] font-hindi font-semibold text-base">
              ({word.hindiPronunciation})
            </p>
            <span className="px-3 py-1 rounded-full bg-[#f2e8d0] border border-[#cbb793] text-[#4e4234] text-xs font-bold uppercase tracking-wider">
              {word.partOfSpeech.replace('_', ' ')} · {word.cefrLevel}
            </span>
            <div className="mt-4 text-center">
              <p className="text-[#7a6b58] text-xs font-semibold">Tap card to flip &amp; see meaning</p>
              <RotateCcw size={16} className="text-[#9a3412] mt-1.5 mx-auto" />
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 w-full rounded-2xl bg-[#f3ead3] border-2 border-[#cbb793]
                       p-6 sm:p-8 flex flex-col justify-center gap-4 shadow-md"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="text-center">
              <p className="font-serif text-[#1f1912] text-xl font-bold leading-relaxed mb-2">
                {word.englishDefinition}
              </p>
              <div className="mt-2 p-3 bg-[#fbf5e6] rounded-xl border border-[#cbb793]">
                <p className="text-[#8c3b14] font-hindi font-bold text-lg">
                  {word.hindiMeaning}
                </p>
                <p className="text-[#5c4e3d] font-hindi text-xs mt-0.5">
                  ({word.hindiPronunciation})
                </p>
              </div>
            </div>

            {word.examples[0] && (
              <div className="p-3 bg-[#fbf5e6] rounded-xl border border-[#cbb793]">
                <p className="font-serif text-[#1f1912] text-sm italic">
                  “{word.examples[0].english}”
                </p>
                <p className="text-[#5c4e3d] font-hindi text-xs mt-1">
                  {word.examples[0].hindi}
                </p>
              </div>
            )}

            {word.synonyms.length > 0 && (
              <div className="flex flex-wrap gap-1.5 justify-center">
                {word.synonyms.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="text-xs bg-[#0f5257]/10 text-[#0f5257] border border-[#0f5257]/25 px-2.5 py-0.5 rounded-lg font-semibold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => { onNeedsReview(word.id); onNext(); }}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#f2e8d0] hover:bg-[#e8dac0]
                     border border-[#cbb793] text-[#9a3412] font-bold text-sm transition-all duration-200"
        >
          <AlertCircle size={16} />
          Needs Review
        </button>
        <button
          type="button"
          onClick={() => { onGotIt(word.id); onNext(); }}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800
                     text-[#fbf5e6] font-bold text-sm shadow-sm transition-all duration-200"
        >
          <CheckCircle size={16} />
          Got It! ✓
        </button>
      </div>

      {/* Secondary actions */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="w-9 h-9 rounded-xl bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#1f1912] flex items-center justify-center
                       disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === words.length - 1}
            className="w-9 h-9 rounded-xl bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#1f1912] flex items-center justify-center
                       disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onToggleSave(word.id)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
              word.isSaved
                ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                : 'bg-[#f2e8d0] hover:bg-[#e5d6b6] border-[#cbb793] text-[#5c4e3d]'
            }`}
          >
            <Bookmark size={15} fill={word.isSaved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => onOpenDetail(word)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] text-xs font-bold transition-colors"
          >
            <Eye size={13} />
            Full Detail
          </button>
        </div>
      </div>
    </div>
  );
};

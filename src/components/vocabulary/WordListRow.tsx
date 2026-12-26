import React from 'react';
import { WordItem } from '../../types/vocabulary.types';
import { Volume2, Bookmark, AlertCircle, ChevronRight } from 'lucide-react';

interface WordListRowProps {
  word: WordItem;
  onOpenDetail: (word: WordItem) => void;
  onToggleSave: (wordId: string) => void;
  onToggleDifficult: (wordId: string) => void;
}

const CEFR_BADGE: Record<string, string> = {
  A1: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
  A2: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
  B1: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
  B2: 'bg-orange-500/20 text-orange-300 border-orange-400/30',
  C1: 'bg-red-500/20 text-red-300 border-red-400/30',
  C2: 'bg-red-600/25 text-red-200 border-red-400/40',
};

export const WordListRow: React.FC<WordListRowProps> = ({
  word, onOpenDetail, onToggleSave, onToggleDifficult,
}) => {
  const speakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      className="fluid-card group flex items-center gap-4 p-5 cursor-pointer hover:border-cyan-400/40"
      onClick={() => onOpenDetail(word)}
    >
      {/* Status dot */}
      <div className="shrink-0">
        {word.isMastered ? (
          <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" title="Mastered" />
        ) : word.isDifficult ? (
          <div className="w-3 h-3 rounded-full bg-red-400 shadow-[0_0_8px_#F87171]" title="Needs Review" />
        ) : word.isSaved ? (
          <div className="w-3 h-3 rounded-full bg-orange-400 shadow-[0_0_8px_#FB923C]" title="Saved" />
        ) : (
          <div className="w-3 h-3 rounded-full bg-white/20" title="New" />
        )}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-white font-extrabold text-base sm:text-lg">{word.word}</span>
          <span className="text-slate-300/80 font-hindi text-xs">({word.hindiPronunciation})</span>
          <span className={`text-[11px] px-2 py-0.5 rounded-full border font-bold ${CEFR_BADGE[word.cefrLevel] || 'bg-white/10 text-white/60 border-white/15'}`}>
            {word.cefrLevel}
          </span>
        </div>
        <p className="text-slate-300 text-sm line-clamp-1">{word.englishDefinition}</p>
        <p className="text-orange-300/90 text-xs font-hindi font-semibold">{word.hindiMeaning}</p>
      </div>

      {/* Quick actions — visible on mobile & desktop */}
      <div className="shrink-0 flex items-center gap-1.5">
        <button
          onClick={speakWord}
          className="w-9 h-9 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 flex items-center justify-center transition-colors"
          title="Pronounce"
          aria-label={`Pronounce ${word.word}`}
        >
          <Volume2 size={15} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(word.id);
          }}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
            word.isSaved ? 'bg-orange-500/25 text-orange-300' : 'bg-white/5 hover:bg-white/10 text-slate-400'
          }`}
          title={word.isSaved ? 'Unsave' : 'Save'}
          aria-label="Toggle save word"
        >
          <Bookmark size={15} fill={word.isSaved ? 'currentColor' : 'none'} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleDifficult(word.id);
          }}
          className={`hidden sm:flex w-9 h-9 rounded-xl items-center justify-center transition-colors ${
            word.isDifficult ? 'bg-red-500/25 text-red-300' : 'bg-white/5 hover:bg-white/10 text-slate-400'
          }`}
          title={word.isDifficult ? 'Unmark difficult' : 'Mark difficult'}
          aria-label="Toggle difficult word"
        >
          <AlertCircle size={15} />
        </button>
        <ChevronRight size={16} className="text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { SentenceExample } from '../../data/tensesData';

type ExampleType = 'positive' | 'negative' | 'interrogative' | 'wh';

interface ExampleCardProps {
  example: SentenceExample;
  type: ExampleType;
  tenseId: string;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  showExplanationDefault?: boolean;
}

const TYPE_BADGE: Record<ExampleType, { label: string; classes: string; cardTint: string }> = {
  positive: {
    label: 'Positive',
    classes: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    cardTint: 'from-emerald-500/[0.12] via-emerald-950/25 to-white/[0.03] border-emerald-400/25 hover:border-emerald-400/50',
  },
  negative: {
    label: 'Negative',
    classes: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
    cardTint: 'from-rose-500/[0.12] via-rose-950/25 to-white/[0.03] border-rose-400/25 hover:border-rose-400/50',
  },
  interrogative: {
    label: 'Yes/No',
    classes: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
    cardTint: 'from-sky-500/[0.12] via-sky-950/25 to-white/[0.03] border-sky-400/25 hover:border-sky-400/50',
  },
  wh: {
    label: 'WH Q',
    classes: 'bg-violet-500/20 text-violet-200 border-violet-400/35',
    cardTint: 'from-violet-500/[0.12] via-violet-950/25 to-white/[0.03] border-violet-400/25 hover:border-violet-400/50',
  },
};

const LEVEL_BADGE: Record<string, string> = {
  beginner:     'bg-emerald-500/10 text-emerald-400',
  intermediate: 'bg-amber-500/10 text-amber-400',
  advanced:     'bg-rose-500/10 text-rose-400',
};

export const ExampleCard: React.FC<ExampleCardProps> = ({
  example,
  type,
  bookmarked,
  onToggleBookmark,
  showExplanationDefault = false,
}) => {
  const [showExplanation, setShowExplanation] = useState(showExplanationDefault);
  const [copied, setCopied] = useState(false);

  const badge = TYPE_BADGE[type];

  const handleCopy = () => {
    navigator.clipboard.writeText(example.english).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`animate-fade-up bg-gradient-to-br backdrop-blur-xl border rounded-3xl p-4 sm:p-5 hover:-translate-y-0.5 transition-all duration-300 group ring-1 ring-inset ring-white/10 ${badge.cardTint}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wide ${badge.classes}`}>
            {badge.label}
          </span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full capitalize ${LEVEL_BADGE[example.level] ?? ''}`}>
            {example.level}
          </span>
          {example.mainVerb && (
            <span className="text-[11px] text-white/30 font-mono">
              {example.helpingVerb ? `${example.helpingVerb} + ` : ''}{example.mainVerb}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/8 transition-all"
            title="Copy sentence"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onToggleBookmark}
            className="p-1.5 rounded-lg text-white/30 hover:text-amber-400 hover:bg-amber-500/8 transition-all"
            title={bookmarked ? 'Remove bookmark' : 'Bookmark example'}
          >
            {bookmarked ? (
              <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* English sentence */}
      <p className="text-white font-medium text-base leading-relaxed mb-2">
        {example.english}
      </p>

      {/* Explanation toggle */}
      <button
        onClick={() => setShowExplanation((v) => !v)}
        className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors mt-2"
      >
        {showExplanation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        {showExplanation ? 'Hide' : 'Show'} explanation
      </button>

      {showExplanation && (
        <div className="mt-3 pt-3 border-t border-white/8 space-y-2">
          {example.explanation && (
            <p className="text-sm text-white/60">{example.explanation}</p>
          )}
          {example.whyStructure && (
            <p className="text-xs text-white/40 italic">{example.whyStructure}</p>
          )}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TenseExample } from '../../types/vocabulary.types';

interface TensePracticeSectionProps {
  tenses: TenseExample[];
}

const SENTENCE_TYPES = [
  { key: 'positive' as const, label: 'Positive', color: 'border-l-emerald-700 bg-emerald-700/[0.06]', labelColor: 'text-emerald-800' },
  { key: 'negative' as const, label: 'Negative', color: 'border-l-red-700 bg-red-700/[0.06]', labelColor: 'text-red-800' },
  { key: 'interrogative' as const, label: 'Interrogative', color: 'border-l-[#0f5257] bg-[#0f5257]/[0.06]', labelColor: 'text-[#0f5257]' },
  { key: 'whQuestion' as const, label: 'WH Question', color: 'border-l-[#9a3412] bg-[#9a3412]/[0.06]', labelColor: 'text-[#9a3412]' },
];

interface TenseCardProps {
  tense: TenseExample;
  index: number;
}

const TenseCard: React.FC<TenseCardProps> = ({ tense, index }) => {
  const [isOpen, setIsOpen] = React.useState(index === 0);

  return (
    <div className="border border-[#cbb793] rounded-xl overflow-hidden bg-[#fbf5e6]">
      {/* Header */}
      <button
        type="button"
        className="w-full flex items-center justify-between p-4 bg-[#f2e8d0] hover:bg-[#e9dcc0] transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-[#9a3412]/12 border border-[#9a3412]/35 text-[#9a3412] text-xs font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <div className="text-left">
            <p className="font-serif text-[#1f1912] font-bold text-sm">{tense.tenseName}</p>
            <p className="text-[#8c3b14] font-hindi text-xs font-semibold">{tense.hindiName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-[#4e4234] bg-[#fbf5e6] border border-[#cbb793] px-2 py-0.5 rounded font-mono">
              {tense.structure}
            </span>
            <span className="text-xs text-[#0f5257] bg-[#0f5257]/10 border border-[#0f5257]/25 px-2 py-0.5 rounded font-mono font-bold">
              {tense.verbForm}
            </span>
          </div>
          {isOpen ? (
            <ChevronUp size={16} className="text-[#5c4e3d]" />
          ) : (
            <ChevronDown size={16} className="text-[#5c4e3d]" />
          )}
        </div>
      </button>

      {/* Body */}
      {isOpen && (
        <div className="p-4 space-y-3 bg-[#fbf5e6]">
          <div className="sm:hidden flex gap-2 mb-2 flex-wrap">
            <span className="text-xs text-[#4e4234] bg-[#f2e8d0] border border-[#cbb793] px-2 py-0.5 rounded font-mono">
              {tense.structure}
            </span>
            <span className="text-xs text-[#0f5257] bg-[#0f5257]/10 border border-[#0f5257]/25 px-2 py-0.5 rounded font-mono font-bold">
              {tense.verbForm}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-[#5c4e3d] font-semibold">Helping Verb:</span>
            <span className="text-xs text-[#9a3412] font-bold bg-[#f2e8d0] border border-[#cbb793] px-2 py-0.5 rounded">
              {tense.helpingVerb}
            </span>
          </div>

          {SENTENCE_TYPES.map(({ key, label, color, labelColor }) => {
            const item = tense[key];
            return (
              <div key={key} className={`border-l-4 pl-3 py-2 rounded-r-lg ${color}`}>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider ${labelColor}`}>
                  {label}
                </span>
                <p className="font-serif text-[#1f1912] text-sm mt-1 leading-relaxed font-medium">
                  {item.sentence}
                </p>
                <p className="text-[#5c4e3d] font-hindi text-xs mt-0.5 leading-relaxed">
                  {item.hindi}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const TensePracticeSection: React.FC<TensePracticeSectionProps> = ({ tenses }) => {
  const [showAll, setShowAll] = React.useState(false);
  const displayTenses = showAll ? tenses : tenses.slice(0, 4);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-serif text-[#1f1912] font-bold">All 12 Tenses Practice</h3>
        <span className="text-xs text-[#5c4e3d] bg-[#f2e8d0] border border-[#cbb793] px-2.5 py-1 rounded-lg font-bold">
          {tenses.length} tenses
        </span>
      </div>

      {displayTenses.map((tense, i) => (
        <TenseCard key={tense.tenseName} tense={tense} index={i} />
      ))}

      {tenses.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="w-full py-2.5 text-xs font-bold text-[#9a3412] bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] rounded-xl transition-all duration-200"
        >
          {showAll ? '↑ Show Less' : `↓ Show All ${tenses.length} Tenses`}
        </button>
      )}
    </div>
  );
};

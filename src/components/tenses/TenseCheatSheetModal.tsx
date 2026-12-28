import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, X } from 'lucide-react';
import { ALL_TENSES } from '../../data/tensesData';

interface TenseCheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export const TenseCheatSheetModal: React.FC<TenseCheatSheetModalProps> = ({
  open,
  onClose,
}) => {
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="12-Tense Complete Cheat Sheet"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-5xl max-h-[86vh] overflow-hidden maplitho-book-sheet flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1f1912]">
              All {ALL_TENSES.length} Tenses Complete Cheat Sheet
            </h3>
            <p className="text-xs text-[#5c4e3d]">
              Tap any row to open its full book lesson
            </p>
          </div>
          <div className="flex items-center gap-2 print-hide">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-xs font-bold text-[#0f5257] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>
            <button
              type="button"
              aria-label="Close cheat sheet"
              onClick={onClose}
              className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-5 sm:p-6">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#705634]/25 bg-[#f2e8d0] text-[#5c4e3d] uppercase text-[11px] tracking-wider">
                <th className="py-2.5 px-3">Tense</th>
                <th className="py-2.5 px-3">Helping Verb</th>
                <th className="py-2.5 px-3">Positive Formula</th>
                <th className="py-2.5 px-3">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#705634]/15">
              {ALL_TENSES.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => {
                    onClose();
                    navigate(`/tenses/${t.id}`);
                  }}
                  className="hover:bg-[#f2e8d0]/70 cursor-pointer transition-colors group"
                >
                  <td className="py-3.5 px-3 align-top">
                    <span className="font-serif font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                      {t.name}
                    </span>
                    <span className="block text-[11px] text-[#8c3b14] font-hindi font-semibold">
                      {t.hindiName}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 align-top text-[#0f5257] font-bold">
                    {t.helpingVerbs.map((hv) => hv.verb).join(', ')}
                  </td>
                  <td className="py-3.5 px-3 align-top font-mono text-xs text-[#1f1912]">
                    {t.formula.positive}
                  </td>
                  <td className="py-3.5 px-3 align-top font-serif italic text-[#0f5257]">
                    “{t.positives[0]?.english}”
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

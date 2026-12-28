import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, CheckCircle2, RotateCcw, Volume2, X, XCircle } from 'lucide-react';
import { WordItem } from '../../types/vocabulary.types';
import { sounds } from '../../utils/soundEffects';
import { markDailyTask } from '../../utils/dailyProgress';

interface QuickVocabCheckModalProps {
  open: boolean;
  words: WordItem[];
  onClose: () => void;
  onSpeak: (text: string, rate?: number) => void;
}

interface QuickQuestion {
  target: WordItem;
  options: string[];
}

function buildQuestions(words: WordItem[], count = 5): QuickQuestion[] {
  if (words.length < 4) return [];
  const shuffled = [...words].sort(() => Math.random() - 0.5).slice(0, Math.min(count, words.length));
  return shuffled.map((target) => {
    const distractors = words
      .filter((w) => w.id !== target.id && w.hindiMeaning !== target.hindiMeaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.hindiMeaning);
    const options = [target.hindiMeaning, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  });
}

export const QuickVocabCheckModal: React.FC<QuickVocabCheckModalProps> = ({
  open,
  words,
  onClose,
  onSpeak,
}) => {
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => buildQuestions(words, 5), [words, seed]);

  useEffect(() => {
    if (open) {
      setIndex(0);
      setSelected(null);
      setScore(0);
      setFinished(false);
    }
  }, [open, seed]);

  if (!open || questions.length === 0) return null;

  const current = questions[index];
  const isAnswered = selected !== null;
  const isCorrect = selected === current.target.hindiMeaning;

  const handleSelect = (opt: string) => {
    if (isAnswered) return;
    setSelected(opt);
    if (opt === current.target.hindiMeaning) {
      sounds.playCorrect();
      setScore((s) => s + 1);
    } else {
      sounds.playIncorrect();
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      markDailyTask('wordsDone');
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick 5-Word Check"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-lg overflow-hidden maplitho-book-sheet flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1f1912]">
              Quick 5-Word Check
            </h3>
            <p className="text-xs text-[#5c4e3d]">
              {finished ? 'Practice complete' : `Word ${index + 1} of ${questions.length}`}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close quick check"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {finished ? (
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 rounded-2xl bg-[#9a3412]/12 border border-[#9a3412]/30 text-[#9a3412] flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-2xl font-bold text-[#1f1912]">
                  {score} / {questions.length} Correct!
                </h4>
                <p className="text-xs text-[#5c4e3d] font-hindi">
                  {score >= 4
                    ? 'Shabaash! Aapki word recall bahut acchi hai.'
                    : 'Accha try! Roz 5 words practice karne se yaad rahega.'}
                </p>
              </div>
              <div className="flex items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] text-xs font-bold text-[#1f1912]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Try 5 New Words
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a3412]">
                    {current.target.partOfSpeech.replace('_', ' ')} · {current.target.cefrLevel}
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-[#1f1912]">
                    {current.target.word}
                  </h4>
                  <p className="text-xs text-[#5c4e3d] font-hindi">
                    ({current.target.hindiPronunciation})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(current.target.word, 0.9)}
                  className="p-2.5 rounded-xl bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#0f5257]"
                  title="Listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                {current.options.map((opt) => {
                  const isRight = opt === current.target.hindiMeaning;
                  const isPicked = selected === opt;
                  let cls = 'bg-[#fbf5e6] hover:bg-[#f2e8d0] border-[#cbb793] text-[#1f1912]';
                  if (isAnswered) {
                    if (isRight) {
                      cls = 'bg-emerald-700/15 border-emerald-700/50 text-emerald-950 font-bold';
                    } else if (isPicked) {
                      cls = 'bg-red-700/15 border-red-700/50 text-red-950';
                    } else {
                      cls = 'bg-[#fbf5e6]/60 border-[#cbb793]/50 text-[#7a6b58]';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(opt)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-hindi transition-all flex items-center justify-between gap-2 ${cls}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                      {isAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 text-red-700 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-3.5 flex items-center justify-between gap-3">
                  <div className="text-xs text-[#3f3528] space-y-0.5 min-w-0">
                    <p className="font-bold text-[#1f1912]">
                      {isCorrect ? 'Sahi jawaab!' : `Sahi meaning: ${current.target.hindiMeaning}`}
                    </p>
                    <p className="truncate">{current.target.englishDefinition}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold shrink-0"
                  >
                    <span>{index + 1 >= questions.length ? 'Finish' : 'Next'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

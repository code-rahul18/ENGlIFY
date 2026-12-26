import React, { useState } from 'react';
import {
  Zap,
  Volume2,
  Mic,
  Bookmark,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { TenseData } from '../../data/tensesData';
import { useTenses } from '../../context/TensesContext';
import { useSpeech } from '../../hooks/useSpeech';
import { sounds } from '../../utils/soundEffects';

interface RevisionSectionProps {
  tense: TenseData;
  showHindi: boolean;
  isCompleted: boolean;
  onCompleteTense: () => void;
  nextTense?: TenseData;
  onGoToNextTense: () => void;
}

export const RevisionSection: React.FC<RevisionSectionProps> = ({
  tense,
  showHindi,
  isCompleted,
  onCompleteTense,
  nextTense,
  onGoToNextTense,
}) => {
  const { getTenseProgress, toggleBookmark } = useTenses();
  const { speak, listen, isSpeaking, isListening, isRecognitionSupported } = useSpeech();
  const tenseProg = getTenseProgress(tense.id);

  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [spokenFeedback, setSpokenFeedback] = useState<Record<number, { transcript: string; score: number }>>({});

  const handleSpeak = (text: string) => {
    speak(text, 0.95);
  };

  const handlePracticeMic = async (idx: number, targetSentence: string) => {
    setSpeakingIdx(idx);
    try {
      const keywords = targetSentence
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 2);
      const res = await listen(keywords);
      setSpokenFeedback((prev) => ({
        ...prev,
        [idx]: { transcript: res.spokenText, score: res.matchPercentage },
      }));
      if (res.matchPercentage >= 60) sounds.playCorrect();
    } catch {
      // ignore microphone cancellation/errors gracefully
    } finally {
      setSpeakingIdx(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* 60-Second Cheat Card */}
      <div className="animate-fade-up relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-emerald-500/15 border border-indigo-400/30 backdrop-blur-xl p-5 sm:p-6 space-y-5 shadow-xl ring-1 ring-inset ring-white/10">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">60-Second Rapid Revision</h3>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/75 font-semibold">
            {tense.cefrLevel} · {tense.name}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-black/30 border border-white/10 p-3.5 space-y-1">
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
              Positive
            </span>
            <p className="font-mono text-white/90">{tense.formula.positive}</p>
          </div>
          <div className="rounded-xl bg-black/30 border border-white/10 p-3.5 space-y-1">
            <span className="text-rose-400 font-bold uppercase tracking-wider text-[10px]">
              Negative
            </span>
            <p className="font-mono text-white/90">{tense.formula.negative}</p>
          </div>
          <div className="rounded-xl bg-black/30 border border-white/10 p-3.5 space-y-1">
            <span className="text-sky-400 font-bold uppercase tracking-wider text-[10px]">
              Yes/No Question
            </span>
            <p className="font-mono text-white/90">{tense.formula.interrogative}</p>
          </div>
          <div className="rounded-xl bg-black/30 border border-white/10 p-3.5 space-y-1">
            <span className="text-violet-400 font-bold uppercase tracking-wider text-[10px]">
              WH Question
            </span>
            <p className="font-mono text-white/90">{tense.formula.wh}</p>
          </div>
        </div>

        {/* Signal Words Recap */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-white/45">
            Key Signal Words
          </p>
          <div className="flex flex-wrap gap-2">
            {tense.keySignalWords.map((word) => (
              <span
                key={word}
                className="text-xs px-2.5 py-1 rounded-lg bg-white/8 text-indigo-200 border border-white/10"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bookmarked Examples */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-400" />
          Bookmarked Examples ({tenseProg.bookmarkedExamples.length})
        </h3>

        {tenseProg.bookmarkedExamples.length === 0 ? (
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-xs text-white/50">
            Bookmark any sentence in the Examples tab to keep it pinned here for quick revision.
          </div>
        ) : (
          <div className="space-y-2">
            {tenseProg.bookmarkedExamples.map((sentence) => (
              <div
                key={sentence}
                className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
              >
                <p className="text-sm text-white/90">{sentence}</p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleSpeak(sentence)}
                    className="p-1.5 rounded-lg text-white/45 hover:text-indigo-300 hover:bg-white/8 transition-colors"
                    title="Listen"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleBookmark(tense.id, sentence)}
                    className="text-xs text-amber-400 hover:text-amber-300 px-2 py-1 rounded-lg hover:bg-white/5"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Speaking Practice Drills */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Mic className="w-4 h-4 text-emerald-400" />
            Speaking Practice Drills
          </h3>
          <p className="text-xs text-white/50 mt-0.5">
            Listen to each sentence and repeat it aloud to build natural fluency.
          </p>
        </div>

        <div className="space-y-3">
          {tense.speakingPractice.map((item, idx) => {
            const fb = spokenFeedback[idx];
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-medium text-white">
                      {item.english}
                    </p>
                    {showHindi && (
                      <p className="text-xs text-amber-200/80 font-hindi">{item.hindi}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(item.english)}
                      disabled={isSpeaking}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                      Listen
                    </button>

                    {isRecognitionSupported && (
                      <button
                        type="button"
                        onClick={() => handlePracticeMic(idx, item.english)}
                        disabled={isListening}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                          speakingIdx === idx && isListening
                            ? 'bg-rose-500 text-white animate-pulse'
                            : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        {speakingIdx === idx && isListening ? 'Listening...' : 'Speak'}
                      </button>
                    )}
                  </div>
                </div>

                {fb && (
                  <div className="text-xs pt-2 border-t border-white/8 flex items-center justify-between gap-2">
                    <span className="text-white/60">
                      Heard: <span className="text-white/90 italic">"{fb.transcript}"</span>
                    </span>
                    <span
                      className={`font-bold ${
                        fb.score >= 70 ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {fb.score}% match
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Completion CTA */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Sparkles className="w-5 h-5 text-indigo-400" />
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              {isCompleted
                ? `${tense.name} Revision Completed!`
                : `Ready to wrap up ${tense.name}?`}
            </p>
            <p className="text-xs text-white/50">
              Mark revision complete to update your mastery progress.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!isCompleted && (
            <button
              onClick={() => {
                sounds.playCorrect();
                onCompleteTense();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-sm font-semibold text-white transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Complete Revision
            </button>
          )}
          {nextTense && (
            <button
              onClick={onGoToNextTense}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-sm font-semibold text-white transition-colors"
            >
              Next: {nextTense.name}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

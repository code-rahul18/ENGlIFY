import React from 'react';
import { Volume2, X, Sparkles } from 'lucide-react';
import { useSmartWord } from '../../context/SmartWordContext';
import { useSpeech } from '../../hooks/useSpeech';
import { Button } from '../common/Button';

export const SentenceInspectorDrawer: React.FC = () => {
  const { selectedSentence, closeInspector, inspectWord } = useSmartWord();
  const { speak, isSpeaking } = useSpeech();

  if (!selectedSentence) return null;

  const words = selectedSentence.english.split(' ');

  return (
    <div className="fixed bottom-20 lg:bottom-4 inset-x-0 z-40 p-4 sm:p-6 pointer-events-none">
      <div className="max-w-3xl mx-auto bg-[#0B0F19]/95 backdrop-blur-2xl border border-cyan-400/35 rounded-3xl p-6 shadow-2xl pointer-events-auto animate-pop-in">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
            <Sparkles className="w-4 h-4" />
            <span>Sentence Breakdown</span>
          </div>
          <button
            onClick={closeInspector}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close breakdown"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="my-4 space-y-2">
          <div className="text-base sm:text-xl font-bold text-white leading-relaxed">
            {words.map((w, i) => (
              <span
                key={i}
                onClick={() => inspectWord(w)}
                className="smart-word-token hover:text-cyan-300 hover:underline mr-1"
                title="Tap to inspect this word"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-400">
            Tap any word above to see meaning & pronunciation.
          </span>
          <Button
            size="sm"
            variant="aqua"
            leftIcon={<Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />}
            onClick={() => speak(selectedSentence.english)}
          >
            Play Sentence
          </Button>
        </div>
      </div>
    </div>
  );
};

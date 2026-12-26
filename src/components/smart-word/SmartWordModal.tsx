import React, { useState } from 'react';
import {
  Volume2,
  Bookmark,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Search,
  Quote,
  ArrowUpRight,
  Lightbulb,
  Languages,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { useSmartWord } from '../../context/SmartWordContext';
import { useVocabulary } from '../../context/VocabularyContext';
import { useTheme } from '../../context/ThemeContext';
import { useSpeech } from '../../hooks/useSpeech';
import { sounds } from '../../utils/soundEffects';
import { cn } from '../../utils/cn';

const CEFR_BADGE_STYLES: Record<string, { dark: string; light: string }> = {
  A1: {
    dark: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
    light: 'bg-emerald-700/10 text-emerald-800 border-emerald-700/25',
  },
  A2: {
    dark: 'bg-teal-500/20 text-teal-300 border-teal-400/35',
    light: 'bg-teal-700/10 text-teal-800 border-teal-700/25',
  },
  B1: {
    dark: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/35',
    light: 'bg-cyan-700/10 text-cyan-800 border-cyan-700/25',
  },
  B2: {
    dark: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/35',
    light: 'bg-indigo-700/10 text-indigo-800 border-indigo-700/25',
  },
  C1: {
    dark: 'bg-purple-500/20 text-purple-300 border-purple-400/35',
    light: 'bg-purple-700/10 text-purple-800 border-purple-700/25',
  },
  C2: {
    dark: 'bg-rose-500/20 text-rose-300 border-rose-400/35',
    light: 'bg-rose-700/10 text-rose-800 border-rose-700/25',
  },
};

function renderHighlightedSentence(sentence: string, word: string, isDark: boolean) {
  const cleanTarget = word.trim();
  if (!cleanTarget) return sentence;

  const escaped = cleanTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(\\b${escaped}\\b)`, 'gi');
  const parts = sentence.split(regex);

  return parts.map((part, i) => {
    if (part.toLowerCase() === cleanTarget.toLowerCase()) {
      return (
        <span
          key={i}
          className={cn(
            'px-1.5 py-0.5 rounded-md font-bold',
            isDark
              ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30'
              : 'bg-emerald-700/12 text-emerald-900 border border-emerald-700/25'
          )}
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const SmartWordModal: React.FC = () => {
  const { activeWord, isModalOpen, closeInspector, inspectWord, updateActiveWord } = useSmartWord();
  const { toggleSaveWord, toggleDifficult, markMastered } = useVocabulary();
  const { isDark } = useTheme();
  const { speak, isSpeaking } = useSpeech();

  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [lookupQuery, setLookupQuery] = useState('');
  const [busyAction, setBusyAction] = useState<'save' | 'difficult' | 'mastered' | null>(null);

  if (!activeWord) return null;

  const cefrStyle = CEFR_BADGE_STYLES[activeWord.cefrLevel] ?? CEFR_BADGE_STYLES.B1;
  const showHindiPronunciation =
    activeWord.hindiPronunciation &&
    activeWord.hindiPronunciation.toLowerCase() !== activeWord.word.toLowerCase() &&
    activeWord.hindiPronunciation !== activeWord.hindiMeaning;

  const handlePlayAudio = (text: string, rate = speechRate) => {
    sounds.playClick();
    speak(text, rate);
  };

  const handleQuickLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupQuery.trim();
    if (!q) return;
    sounds.playClick();
    inspectWord(q);
    setLookupQuery('');
  };

  const handleToggleSave = async () => {
    if (busyAction) return;
    setBusyAction('save');
    try {
      sounds.playClick();
      const updated = await toggleSaveWord(activeWord.id, activeWord);
      updateActiveWord(updated);
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleDifficult = async () => {
    if (busyAction) return;
    setBusyAction('difficult');
    try {
      sounds.playClick();
      const updated = await toggleDifficult(activeWord.id, activeWord);
      updateActiveWord(updated);
    } finally {
      setBusyAction(null);
    }
  };

  const handleMarkMastered = async () => {
    if (busyAction) return;
    setBusyAction('mastered');
    try {
      sounds.playCorrect();
      const updated = await markMastered(activeWord.id, activeWord);
      updateActiveWord(updated);
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onClose={closeInspector}
      size="lg"
      title={
        <div className="flex items-center gap-2.5 flex-wrap">
          <div
            className={cn(
              'w-8 h-8 rounded-xl flex items-center justify-center border',
              isDark
                ? 'bg-gradient-to-br from-purple-500/25 to-cyan-500/20 border-purple-400/35 text-purple-300'
                : 'bg-gradient-to-br from-purple-600/15 to-amber-500/15 border-purple-600/25 text-purple-700'
            )}
          >
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className={cn('font-extrabold tracking-tight', isDark ? 'text-slate-50' : 'text-[#1f1912]')}>
              Smart Word
            </span>
            <span
              className={cn(
                'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border',
                isDark ? cefrStyle.dark : cefrStyle.light
              )}
            >
              {activeWord.cefrLevel}
            </span>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Quick Inline Word Lookup */}
        <form onSubmit={handleQuickLookup} className="relative">
          <Search
            className={cn(
              'w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none',
              isDark ? 'text-cyan-400/80' : 'text-[#7a6b58]'
            )}
          />
          <input
            type="text"
            value={lookupQuery}
            onChange={(e) => setLookupQuery(e.target.value)}
            placeholder="Look up any English word..."
            className={cn(
              'w-full pl-10 pr-20 py-2.5 rounded-2xl border text-sm transition-all focus:outline-none',
              isDark
                ? 'bg-white/[0.04] border-white/10 text-slate-100 placeholder:text-slate-400 focus:border-cyan-400/50 focus:bg-white/[0.06]'
                : 'bg-[#f2e8d0]/65 border-[#705634]/20 text-[#1f1912] placeholder:text-[#7a6b58] focus:border-[#0f5257]/50 focus:bg-[#fbf5e6]'
            )}
          />
          {lookupQuery.trim() && (
            <button
              type="submit"
              className={cn(
                'absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-xl text-xs font-bold transition-all',
                isDark
                  ? 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30 border border-cyan-400/30'
                  : 'bg-[#0f5257] text-[#ffffff] hover:brightness-110'
              )}
            >
              Search
            </button>
          )}
        </form>

        {/* Hero Word Card */}
        <div
          className={cn(
            'relative overflow-hidden rounded-2xl p-5 sm:p-6 border',
            isDark
              ? 'bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent border-white/12'
              : 'bg-gradient-to-br from-[#f6ecd6] via-[#fbf5e6] to-[#f2e8d0]/70 border-[#705634]/20 shadow-sm'
          )}
        >
          {/* Subtle decorative glow */}
          <div
            className={cn(
              'pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl',
              isDark ? 'bg-cyan-500/15' : 'bg-amber-500/15'
            )}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2.5 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2
                  className={cn(
                    'text-3xl sm:text-4xl font-black tracking-tight break-words',
                    isDark ? 'text-slate-50' : 'text-[#1f1912]'
                  )}
                >
                  {activeWord.word}
                </h2>
                <span
                  className={cn(
                    'text-[11px] font-extrabold px-3 py-1 rounded-full border uppercase tracking-wider',
                    isDark
                      ? 'bg-orange-500/20 text-orange-300 border-orange-400/35'
                      : 'bg-amber-700/12 text-amber-900 border-amber-700/25'
                  )}
                >
                  {activeWord.partOfSpeech.replace('_', ' ')}
                </span>
                {activeWord.isMastered && (
                  <span
                    className={cn(
                      'text-[11px] font-bold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1',
                      isDark
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
                        : 'bg-emerald-700/12 text-emerald-800 border-emerald-700/25'
                    )}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    Mastered
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className={cn(
                    'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border',
                    isDark
                      ? 'bg-cyan-500/10 text-cyan-300 border-cyan-400/20'
                      : 'bg-[#0f5257]/10 text-[#0f5257] border-[#0f5257]/20'
                  )}
                >
                  {activeWord.phoneticIpa}
                </span>
                {showHindiPronunciation && (
                  <span
                    className={cn(
                      'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-hindi font-medium border',
                      isDark
                        ? 'bg-white/[0.05] text-slate-300 border-white/10'
                        : 'bg-[#705634]/10 text-[#4e4234] border-[#705634]/20'
                    )}
                  >
                    {activeWord.hindiPronunciation}
                  </span>
                )}
              </div>
            </div>

            {/* Pronunciation Audio Controls */}
            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
              <div
                className={cn(
                  'inline-flex items-center rounded-xl p-1 border',
                  isDark
                    ? 'bg-black/25 border-white/10'
                    : 'bg-[#e6dac2]/75 border-[#705634]/20'
                )}
                role="group"
                aria-label="Speech speed"
              >
                {[0.75, 1.0].map((rate) => {
                  const selected = speechRate === rate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => {
                        setSpeechRate(rate);
                        handlePlayAudio(activeWord.word, rate);
                      }}
                      className={cn(
                        'px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all',
                        selected
                          ? isDark
                            ? 'bg-white/15 text-slate-50 shadow-sm'
                            : 'bg-[#fbf5e6] text-[#1f1912] shadow-sm'
                          : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-[#5c4e3d] hover:text-[#1f1912]'
                      )}
                      title={rate === 0.75 ? 'Slow pronunciation (0.75x)' : 'Normal speed (1.0x)'}
                    >
                      {rate === 0.75 ? '0.75x' : '1x'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handlePlayAudio(activeWord.word, speechRate)}
                className={cn(
                  'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-sm transition-all active:scale-95 border',
                  isDark
                    ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 border-cyan-300/50 shadow-glow-aqua hover:brightness-110'
                    : 'bg-gradient-to-r from-[#0f5257] to-[#0e7490] text-[#ffffff] border-[#0f5257]/40 shadow-md hover:brightness-110'
                )}
              >
                <Volume2 className={cn('w-4 h-4', isSpeaking && 'animate-pulse')} />
                <span>{isSpeaking ? 'Speaking' : 'Listen'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Meaning & Definition Card */}
        <div
          className={cn(
            'rounded-2xl p-5 border border-l-4 space-y-3',
            isDark
              ? 'bg-gradient-to-br from-purple-500/15 via-indigo-500/10 to-transparent border-purple-400/25 border-l-purple-400'
              : 'bg-gradient-to-br from-purple-700/[0.07] via-[#f6ecd6]/80 to-[#f2e8d0]/60 border-purple-700/20 border-l-purple-700'
          )}
        >
          <div
            className={cn(
              'text-[11px] font-extrabold uppercase tracking-widest flex items-center gap-1.5',
              isDark ? 'text-purple-300' : 'text-purple-800'
            )}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Meaning & Definition</span>
          </div>

          <p
            className={cn(
              'text-base sm:text-[17px] font-semibold leading-relaxed',
              isDark ? 'text-slate-100' : 'text-[#1f1912]'
            )}
          >
            {activeWord.englishDefinition || 'Looking up English definition & Hindi meaning...'}
          </p>

          {activeWord.detailedDefinition && (
            <p
              className={cn(
                'text-sm leading-relaxed',
                isDark ? 'text-slate-300' : 'text-[#4e4234]'
              )}
            >
              {activeWord.detailedDefinition}
            </p>
          )}

          {activeWord.hindiMeaning && (
            <div
              className={cn(
                'pt-3 border-t flex items-center gap-2.5 flex-wrap',
                isDark ? 'border-purple-300/15' : 'border-purple-700/15'
              )}
            >
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-md border',
                  isDark
                    ? 'bg-orange-500/15 text-orange-300 border-orange-400/30'
                    : 'bg-amber-700/12 text-amber-900 border-amber-700/25'
                )}
              >
                <Languages className="w-3 h-3" />
                हिंदी
              </span>
              <span
                className={cn(
                  'text-sm sm:text-base font-bold font-hindi',
                  isDark ? 'text-orange-200' : 'text-[#9a3412]'
                )}
              >
                {activeWord.hindiMeaning}
              </span>
            </div>
          )}
        </div>

        {/* Optional Usage Note */}
        {activeWord.usageNotes && (
          <div
            className={cn(
              'rounded-2xl p-4 border flex items-start gap-3',
              isDark
                ? 'bg-amber-500/10 border-amber-400/25 text-amber-100'
                : 'bg-amber-700/8 border-amber-700/20 text-[#4e4234]'
            )}
          >
            <Lightbulb
              className={cn(
                'w-4 h-4 shrink-0 mt-0.5',
                isDark ? 'text-amber-300' : 'text-amber-700'
              )}
            />
            <div className="space-y-0.5 text-sm">
              <div
                className={cn(
                  'text-[11px] font-extrabold uppercase tracking-wider',
                  isDark ? 'text-amber-300' : 'text-amber-800'
                )}
              >
                Usage Tip
              </div>
              <p className="leading-relaxed">{activeWord.usageNotes}</p>
            </div>
          </div>
        )}

        {/* Verb Forms Strip (when available) */}
        {activeWord.verbForms && (
          <div>
            <h4
              className={cn(
                'text-[11px] font-extrabold uppercase tracking-widest mb-2.5',
                isDark ? 'text-slate-400' : 'text-[#5c4e3d]'
              )}
            >
              Verb Forms
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: 'V1 (Base)', value: activeWord.verbForms.v1 },
                { label: 'V2 (Past)', value: activeWord.verbForms.v2 },
                { label: 'V3 (Participle)', value: activeWord.verbForms.v3 },
                { label: 'V-ing', value: activeWord.verbForms.ving },
              ].map((vf) => (
                <div
                  key={vf.label}
                  className={cn(
                    'rounded-xl px-3 py-2.5 border',
                    isDark
                      ? 'bg-white/[0.04] border-white/10'
                      : 'bg-[#f2e8d0]/60 border-[#705634]/20'
                  )}
                >
                  <div
                    className={cn(
                      'text-[10px] font-bold uppercase tracking-wider',
                      isDark ? 'text-slate-400' : 'text-[#7a6b58]'
                    )}
                  >
                    {vf.label}
                  </div>
                  <div
                    className={cn(
                      'text-sm font-bold mt-0.5',
                      isDark ? 'text-slate-100' : 'text-[#1f1912]'
                    )}
                  >
                    {vf.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contextual Examples */}
        {activeWord.examples.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4
                className={cn(
                  'text-[11px] font-extrabold uppercase tracking-widest flex items-center gap-1.5',
                  isDark ? 'text-slate-400' : 'text-[#5c4e3d]'
                )}
              >
                <Quote className="w-3.5 h-3.5" />
                <span>Example Sentences</span>
              </h4>
              <span
                className={cn(
                  'text-[11px] font-bold px-2 py-0.5 rounded-full',
                  isDark ? 'bg-white/10 text-slate-300' : 'bg-[#705634]/12 text-[#5c4e3d]'
                )}
              >
                {activeWord.examples.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {activeWord.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'p-4 rounded-2xl border flex items-start justify-between gap-3 transition-colors',
                    isDark
                      ? 'bg-white/[0.035] border-white/10 hover:border-emerald-400/30'
                      : 'bg-[#f6ecd6]/65 border-[#705634]/20 hover:border-[#0f5257]/35'
                  )}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={cn(
                        'w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5',
                        isDark
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/25'
                          : 'bg-emerald-700/12 text-emerald-800 border border-emerald-700/20'
                      )}
                    >
                      {idx + 1}
                    </span>
                    <div className="space-y-1.5 min-w-0">
                      <p
                        className={cn(
                          'text-sm sm:text-[15px] font-semibold leading-relaxed',
                          isDark ? 'text-slate-100' : 'text-[#1f1912]'
                        )}
                      >
                        “{renderHighlightedSentence(ex.english, activeWord.word, isDark)}”
                      </p>
                      {ex.hindi && (
                        <p
                          className={cn(
                            'text-xs sm:text-sm font-hindi leading-relaxed',
                            isDark ? 'text-slate-400' : 'text-[#5c4e3d]'
                          )}
                        >
                          {ex.hindi}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlayAudio(ex.english, speechRate)}
                    className={cn(
                      'p-2 rounded-xl border shrink-0 transition-colors',
                      isDark
                        ? 'bg-white/[0.05] border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/30'
                        : 'bg-[#fbf5e6] border-[#705634]/20 text-[#5c4e3d] hover:text-[#0f5257] hover:border-[#0f5257]/35'
                    )}
                    title="Listen to sentence"
                    aria-label="Listen to example sentence"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Synonyms & Antonyms */}
        {(activeWord.synonyms.length > 0 || activeWord.antonyms.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {activeWord.synonyms.length > 0 && (
              <div
                className={cn(
                  'p-4 rounded-2xl border',
                  isDark
                    ? 'bg-emerald-500/[0.06] border-emerald-400/20'
                    : 'bg-emerald-700/[0.06] border-emerald-700/20'
                )}
              >
                <h5
                  className={cn(
                    'text-[11px] font-extrabold uppercase tracking-widest mb-2.5',
                    isDark ? 'text-emerald-300' : 'text-emerald-800'
                  )}
                >
                  Synonyms
                </h5>
                <div className="flex flex-wrap gap-2">
                  {activeWord.synonyms.map((syn, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        inspectWord(syn);
                      }}
                      className={cn(
                        'group inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all active:scale-95',
                        isDark
                          ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30 hover:bg-emerald-500/25'
                          : 'bg-[#fbf5e6] text-emerald-900 border-emerald-700/25 hover:bg-emerald-700/10'
                      )}
                      title={`Inspect "${syn}"`}
                    >
                      <span>{syn}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeWord.antonyms.length > 0 && (
              <div
                className={cn(
                  'p-4 rounded-2xl border',
                  isDark
                    ? 'bg-rose-500/[0.06] border-rose-400/20'
                    : 'bg-rose-700/[0.06] border-rose-700/20'
                )}
              >
                <h5
                  className={cn(
                    'text-[11px] font-extrabold uppercase tracking-widest mb-2.5',
                    isDark ? 'text-rose-300' : 'text-rose-800'
                  )}
                >
                  Antonyms
                </h5>
                <div className="flex flex-wrap gap-2">
                  {activeWord.antonyms.map((ant, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        inspectWord(ant);
                      }}
                      className={cn(
                        'group inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all active:scale-95',
                        isDark
                          ? 'bg-rose-500/15 text-rose-200 border-rose-400/30 hover:bg-rose-500/25'
                          : 'bg-[#fbf5e6] text-rose-900 border-rose-700/25 hover:bg-rose-700/10'
                      )}
                      title={`Inspect "${ant}"`}
                    >
                      <span>{ant}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action Controls Footer */}
        <div
          className={cn(
            'pt-4 border-t flex flex-wrap items-center justify-between gap-3',
            isDark ? 'border-white/10' : 'border-[#705634]/20'
          )}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handleToggleSave}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95 disabled:opacity-60',
                activeWord.isSaved
                  ? isDark
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-[#ffffff] border-orange-400/40 shadow-glow-orange'
                    : 'bg-amber-600 text-[#ffffff] border-amber-700/40 shadow-sm'
                  : isDark
                    ? 'bg-white/[0.05] text-slate-200 border-white/15 hover:bg-white/[0.1]'
                    : 'bg-[#f2e8d0] text-[#29221a] border-[#705634]/25 hover:bg-[#e6dac2]'
              )}
            >
              <Bookmark className="w-3.5 h-3.5" fill={activeWord.isSaved ? 'currentColor' : 'none'} />
              <span>{activeWord.isSaved ? 'Saved' : 'Save Word'}</span>
            </button>

            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handleToggleDifficult}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95 disabled:opacity-60',
                activeWord.isDifficult
                  ? isDark
                    ? 'bg-gradient-to-r from-rose-600 to-red-600 text-[#ffffff] border-rose-400/40 shadow-glow-red'
                    : 'bg-rose-700 text-[#ffffff] border-rose-800/40 shadow-sm'
                  : isDark
                    ? 'bg-white/[0.05] text-slate-200 border-white/15 hover:bg-white/[0.1]'
                    : 'bg-[#f2e8d0] text-[#29221a] border-[#705634]/25 hover:bg-[#e6dac2]'
              )}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{activeWord.isDifficult ? 'Difficult' : 'Mark Difficult'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleMarkMastered}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold border transition-all active:scale-95 disabled:opacity-60',
              activeWord.isMastered
                ? isDark
                  ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                  : 'bg-emerald-700/15 text-emerald-900 border-emerald-700/35'
                : isDark
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-[#ffffff] border-emerald-400/40 shadow-glow-emerald hover:brightness-110'
                  : 'bg-emerald-700 text-[#ffffff] border-emerald-800/40 shadow-sm hover:brightness-110'
            )}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{activeWord.isMastered ? 'Mastered ✓' : 'Mark Mastered'}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

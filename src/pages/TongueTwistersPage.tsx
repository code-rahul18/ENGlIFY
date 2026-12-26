import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Flag,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Timer,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  MOST_STUCK_WORDS,
  StuckWordItem,
  TONGUE_TWISTER_CATEGORIES,
  TONGUE_TWISTERS,
  TongueTwisterItem,
  TwisterCategoryId,
  TwisterDifficulty,
} from '../data/tongueTwistersData';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';
import { LocalStorageService } from '../services/storage/localStorageService';
import { BookPage } from '../components/common/BookPage';
import { InteractiveText } from '../components/smart-word/InteractiveText';

type StudioTab = 'twisters' | 'stuck-words';
type TrapFilter = 'all' | StuckWordItem['trapTag'];

interface StuckRecord {
  word: string;
  count: number;
  phonetic?: string;
  hindiTip?: string;
  source?: string;
}

interface TwisterProgressState {
  masteredIds: string[];
  bestTimeMs: Record<string, number>;
  stuckWords: Record<string, StuckRecord>;
}

const STORAGE_KEY = 'englify_tongue_twisters_v1';

const DEFAULT_PROGRESS: TwisterProgressState = {
  masteredIds: [],
  bestTimeMs: {},
  stuckWords: {},
};

const DIFFICULTY_META: Record<
  TwisterDifficulty,
  { label: string; cls: string }
> = {
  easy: {
    label: 'Warm-up',
    cls: 'bg-emerald-700/12 text-emerald-900 border-emerald-700/30',
  },
  medium: {
    label: 'Tricky',
    cls: 'bg-amber-700/12 text-amber-900 border-amber-700/30',
  },
  hard: {
    label: 'Pro Speed',
    cls: 'bg-red-700/12 text-red-900 border-red-700/30',
  },
};

function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function evaluateSpokenWords(targetText: string, spokenText: string) {
  const targetTokens = targetText.split(/\s+/).filter(Boolean);
  const spokenSet = new Set(
    spokenText
      .split(/\s+/)
      .map(normalizeToken)
      .filter(Boolean),
  );

  const wordResults = targetTokens.map((raw) => {
    const clean = normalizeToken(raw);
    const matched = Boolean(clean) && spokenSet.has(clean);
    return { raw, clean, matched };
  });

  const validTotal = wordResults.filter((w) => w.clean.length > 0).length;
  const matchedCount = wordResults.filter((w) => w.matched).length;
  const accuracy =
    validTotal > 0 ? Math.round((matchedCount / validTotal) * 100) : 0;

  const missedWords = wordResults
    .filter((w) => w.clean.length >= 3 && !w.matched)
    .map((w) => w.clean);

  return { wordResults, accuracy, missedWords };
}

export const TongueTwistersPage: React.FC = () => {
  const {
    speak,
    stopSpeaking,
    isSpeaking,
    listen,
    stopListening,
    isListening,
    isRecognitionSupported,
  } = useSpeech();

  const [progress, setProgress] = useState<TwisterProgressState>(() =>
    LocalStorageService.getItem<TwisterProgressState>(
      STORAGE_KEY,
      DEFAULT_PROGRESS,
    ),
  );

  useEffect(() => {
    LocalStorageService.setItem(STORAGE_KEY, progress);
  }, [progress]);

  const [activeTab, setActiveTab] = useState<StudioTab>('twisters');
  const [selectedCategory, setSelectedCategory] = useState<'all' | TwisterCategoryId>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | TwisterDifficulty>('all');

  // Active Practice Studio twister (View B) or null (Index View A)
  const [activeTwisterId, setActiveTwisterId] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<0.7 | 1.0 | 1.25>(1.0);
  const [roundCount, setRoundCount] = useState<number>(0);

  // Mic evaluation state for active twister
  const [micTranscript, setMicTranscript] = useState<string>('');
  const [micFeedback, setMicFeedback] = useState<string>('');
  const [micAccuracy, setMicAccuracy] = useState<number | null>(null);
  const [wordEval, setWordEval] = useState<
    { raw: string; clean: string; matched: boolean }[]
  >([]);

  // Speed timer state
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerStartRef = useRef<number>(0);

  // Stuck Words tab filters & per-word mic check
  const [stuckSearch, setStuckSearch] = useState('');
  const [trapFilter, setTrapFilter] = useState<TrapFilter>('all');
  const [wordTestResult, setWordTestResult] = useState<
    Record<string, { spoken: string; passed: boolean }>
  >({});
  const [testingWordId, setTestingWordId] = useState<string | null>(null);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - timerStartRef.current);
    }, 50);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const filteredTwisters = useMemo(() => {
    return TONGUE_TWISTERS.filter((item) => {
      const catOk =
        selectedCategory === 'all' || item.category === selectedCategory;
      const diffOk =
        selectedDifficulty === 'all' || item.difficulty === selectedDifficulty;
      return catOk && diffOk;
    });
  }, [selectedCategory, selectedDifficulty]);

  const activeTwisterIndex = useMemo(() => {
    if (!activeTwisterId) return -1;
    const inFiltered = filteredTwisters.findIndex((t) => t.id === activeTwisterId);
    return inFiltered >= 0
      ? inFiltered
      : TONGUE_TWISTERS.findIndex((t) => t.id === activeTwisterId);
  }, [activeTwisterId, filteredTwisters]);

  const activeTwisterList = useMemo(() => {
    if (!activeTwisterId) return filteredTwisters;
    return filteredTwisters.some((t) => t.id === activeTwisterId)
      ? filteredTwisters
      : TONGUE_TWISTERS;
  }, [activeTwisterId, filteredTwisters]);

  const activeTwister: TongueTwisterItem | null =
    activeTwisterId !== null
      ? activeTwisterList[activeTwisterIndex] ??
        TONGUE_TWISTERS.find((t) => t.id === activeTwisterId) ??
        null
      : null;

  const personalStuckList = useMemo(
    () =>
      Object.values(progress.stuckWords).sort((a, b) => b.count - a.count),
    [progress.stuckWords],
  );

  const filteredStuckWords = useMemo(() => {
    const q = stuckSearch.trim().toLowerCase();
    return MOST_STUCK_WORDS.filter((w) => {
      const trapOk = trapFilter === 'all' || w.trapTag === trapFilter;
      const queryOk =
        !q ||
        w.word.toLowerCase().includes(q) ||
        w.hindiMeaning.toLowerCase().includes(q) ||
        w.phoneticGuide.toLowerCase().includes(q);
      return trapOk && queryOk;
    });
  }, [stuckSearch, trapFilter]);

  const resetStudioRunState = () => {
    stopSpeaking();
    stopListening();
    setMicTranscript('');
    setMicFeedback('');
    setMicAccuracy(null);
    setWordEval([]);
    setRoundCount(0);
    setTimerRunning(false);
    setElapsedMs(0);
  };

  const openTwisterStudio = (item: TongueTwisterItem) => {
    resetStudioRunState();
    setActiveTwisterId(item.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const recordStuckWordsBatch = (
    words: string[],
    sourceTitle: string,
    trickyNotes: TongueTwisterItem['trickyWords'] = [],
  ) => {
    if (words.length === 0) return;
    setProgress((prev) => {
      const nextStuck = { ...prev.stuckWords };
      for (const rawWord of words) {
        const key = normalizeToken(rawWord);
        if (!key) continue;
        const note = trickyNotes.find(
          (n) => normalizeToken(n.word) === key,
        );
        const existing = nextStuck[key];
        nextStuck[key] = {
          word: existing?.word ?? rawWord,
          count: (existing?.count ?? 0) + 1,
          phonetic: existing?.phonetic ?? note?.phonetic,
          hindiTip: existing?.hindiTip ?? note?.hindiTip,
          source: existing?.source ?? sourceTitle,
        };
      }
      return { ...prev, stuckWords: nextStuck };
    });
  };

  const toggleFlagWord = (
    rawWord: string,
    phonetic?: string,
    hindiTip?: string,
    sourceTitle?: string,
  ) => {
    const key = normalizeToken(rawWord);
    if (!key) return;
    sounds.playClick();
    setProgress((prev) => {
      const nextStuck = { ...prev.stuckWords };
      if (nextStuck[key]) {
        delete nextStuck[key];
      } else {
        nextStuck[key] = {
          word: rawWord,
          count: 1,
          phonetic,
          hindiTip,
          source: sourceTitle,
        };
      }
      return { ...prev, stuckWords: nextStuck };
    });
  };

  const removeStuckWord = (wordKey: string) => {
    sounds.playCorrect();
    setProgress((prev) => {
      const nextStuck = { ...prev.stuckWords };
      delete nextStuck[wordKey];
      return { ...prev, stuckWords: nextStuck };
    });
  };

  const toggleMastered = (twisterId: string) => {
    sounds.playClick();
    setProgress((prev) => {
      const exists = prev.masteredIds.includes(twisterId);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((id) => id !== twisterId)
          : [...prev.masteredIds, twisterId],
      };
    });
  };

  const handleMicPractice = async () => {
    if (!activeTwister) return;
    if (isListening) {
      stopListening();
      return;
    }

    const expected = activeTwister.text
      .split(/\s+/)
      .map(normalizeToken)
      .filter(Boolean);

    const res = await listen(expected);
    if (!res.spokenText) {
      setMicTranscript('');
      setMicFeedback(res.feedback || 'Could not hear audio. Please try again.');
      setMicAccuracy(null);
      setWordEval([]);
      return;
    }

    const evalRes = evaluateSpokenWords(activeTwister.text, res.spokenText);
    setMicTranscript(res.spokenText);
    setWordEval(evalRes.wordResults);
    setMicAccuracy(evalRes.accuracy);

    if (evalRes.accuracy >= 80) {
      sounds.playCorrect();
      setMicFeedback('Awesome clarity! You nailed almost every word.');
      const nextRound = Math.min(3, roundCount + 1);
      setRoundCount(nextRound);
      if (nextRound >= 3 && !progress.masteredIds.includes(activeTwister.id)) {
        setProgress((prev) => ({
          ...prev,
          masteredIds: [...prev.masteredIds, activeTwister.id],
        }));
      }
    } else {
      sounds.playIncorrect();
      setMicFeedback(
        'Watch the highlighted words below — try them once at 0.7x slow speed!',
      );
      if (evalRes.missedWords.length > 0) {
        recordStuckWordsBatch(
          evalRes.missedWords.slice(0, 4),
          activeTwister.title,
          activeTwister.trickyWords,
        );
      }
    }
  };

  const handleToggleTimer = () => {
    if (!activeTwister) return;
    if (!timerRunning) {
      timerStartRef.current = Date.now();
      setElapsedMs(0);
      setTimerRunning(true);
      sounds.playClick();
      return;
    }

    const finalMs = Date.now() - timerStartRef.current;
    setTimerRunning(false);
    setElapsedMs(finalMs);
    sounds.playCorrect();

    setProgress((prev) => {
      const prevBest = prev.bestTimeMs[activeTwister.id];
      const nextBest =
        prevBest === undefined ? finalMs : Math.min(prevBest, finalMs);
      return {
        ...prev,
        bestTimeMs: { ...prev.bestTimeMs, [activeTwister.id]: nextBest },
      };
    });
  };

  const handleLogManualRound = () => {
    if (!activeTwister) return;
    const next = Math.min(3, roundCount + 1);
    setRoundCount(next);
    if (next >= 3) {
      sounds.playCorrect();
      if (!progress.masteredIds.includes(activeTwister.id)) {
        setProgress((prev) => ({
          ...prev,
          masteredIds: [...prev.masteredIds, activeTwister.id],
        }));
      }
    } else {
      sounds.playClick();
    }
  };

  const handleTestStuckWordMic = async (item: StuckWordItem) => {
    if (isListening) {
      stopListening();
      setTestingWordId(null);
      return;
    }
    setTestingWordId(item.id);
    const keywords = item.word
      .split('/')
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);
    const res = await listen(keywords);
    setTestingWordId(null);

    const spokenLower = res.spokenText.toLowerCase();
    const passed =
      Boolean(res.spokenText) &&
      keywords.some((k) => spokenLower.includes(k));

    if (passed) {
      sounds.playCorrect();
    } else {
      sounds.playIncorrect();
      recordStuckWordsBatch([item.word.split('/')[0].trim()], 'Most-Stuck Words Drill', [
        {
          word: item.word.split('/')[0].trim(),
          phonetic: item.phoneticGuide,
          hindiTip: item.whyPeopleStuck,
        },
      ]);
    }

    setWordTestResult((prev) => ({
      ...prev,
      [item.id]: {
        spoken: res.spokenText || res.feedback || 'No speech detected',
        passed,
      },
    }));
  };

  const activeCategoryMeta = TONGUE_TWISTER_CATEGORIES.find(
    (c) => c.id === selectedCategory,
  );

  return (
    <div className="w-full py-2">
      {activeTwister ? (
        /* ── VIEW B: ACTIVE TONGUE TWISTER PRACTICE STUDIO ── */
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-4xl"
          runningBookTitle={`TONGUE TWISTER STUDIO · ${activeTwister.focusSounds.join(' / ')}`}
          chapterLabel={`${DIFFICULTY_META[activeTwister.difficulty].label} · Focus Sounds: ${activeTwister.focusSounds.join(', ')}`}
          title={activeTwister.title}
          hindiTitle={activeTwister.hindiMeaning}
          subtitle="First listen at 0.7x slow speed, drill the tricky words below, then try speaking 3 times clearly!"
          pageNumber={activeTwisterIndex >= 0 ? activeTwisterIndex + 1 : 1}
          totalPages={activeTwisterList.length}
          onBack={() => {
            resetStudioRunState();
            setActiveTwisterId(null);
          }}
          backLabel="All Tongue Twisters"
          onPrevPage={
            activeTwisterIndex > 0
              ? () => openTwisterStudio(activeTwisterList[activeTwisterIndex - 1])
              : undefined
          }
          onNextPage={
            activeTwisterIndex >= 0 &&
            activeTwisterIndex < activeTwisterList.length - 1
              ? () => openTwisterStudio(activeTwisterList[activeTwisterIndex + 1])
              : undefined
          }
          headerActions={
            <button
              type="button"
              onClick={() => toggleMastered(activeTwister.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                progress.masteredIds.includes(activeTwister.id)
                  ? 'bg-emerald-700 text-[#fbf5e6] border-emerald-800 shadow-sm'
                  : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#f2e8d0]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {progress.masteredIds.includes(activeTwister.id)
                ? 'Mastered'
                : 'Mark Mastered'}
            </button>
          }
        >
          {/* Main Twister Display Box */}
          <div className="rounded-2xl bg-[#f3ead3] border border-[#cbb793] p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                {activeTwister.focusSounds.map((snd) => (
                  <span
                    key={snd}
                    className="px-2.5 py-0.5 rounded-full bg-[#9a3412]/12 border border-[#9a3412]/30 text-[#9a3412] text-[11px] font-extrabold"
                  >
                    Sound: {snd}
                  </span>
                ))}
              </div>
              {progress.bestTimeMs[activeTwister.id] !== undefined && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f5257]">
                  <Award className="w-3.5 h-3.5" />
                  Best Time:{' '}
                  {(progress.bestTimeMs[activeTwister.id] / 1000).toFixed(2)}s
                </span>
              )}
            </div>

            {/* Word-by-word highlight if mic was evaluated, otherwise InteractiveText */}
            {wordEval.length > 0 ? (
              <div className="font-serif text-2xl sm:text-3xl font-bold leading-relaxed flex flex-wrap gap-x-2 gap-y-1.5">
                {wordEval.map((w, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-lg border ${
                      w.matched
                        ? 'bg-emerald-700/15 border-emerald-700/35 text-emerald-950'
                        : 'bg-red-700/15 border-red-700/35 text-red-950 underline decoration-wavy'
                    }`}
                    title={w.matched ? 'Clear!' : 'Stuck / Missed — click to flag'}
                  >
                    {w.raw}
                  </span>
                ))}
              </div>
            ) : (
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1912] leading-relaxed">
                <InteractiveText text={activeTwister.text} />
              </div>
            )}

            {/* Hindi Mouth Placement / Tongue Tip */}
            <div className="p-3.5 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm text-[#4e4234] font-hindi">
              <strong className="text-[#9a3412] mr-1.5">Speaking Tip:</strong>
              {activeTwister.tipHindi}
            </div>

            {/* Speed & Audio + Mic + Timer Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-0.5 text-xs font-bold">
                {([0.7, 1.0, 1.25] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                      playbackRate === rate
                        ? 'bg-[#9a3412] text-[#fbf5e6]'
                        : 'text-[#5c4e3d] hover:text-[#1f1912]'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) stopSpeaking();
                  else speak(activeTwister.text, playbackRate);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold shadow-sm transition-all"
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-3.5 h-3.5" />
                    Stop Audio
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen ({playbackRate}x)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleMicPractice}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all ${
                  isListening
                    ? 'bg-red-700 text-[#fbf5e6] animate-pulse'
                    : 'bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6]'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    Listening... Tap to Stop
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" />
                    Speak &amp; Check Stuck Words
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleTimer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] text-xs font-bold transition-all"
              >
                <Timer className="w-3.5 h-3.5 text-[#9a3412]" />
                {timerRunning
                  ? `Stop (${(elapsedMs / 1000).toFixed(1)}s)`
                  : elapsedMs > 0
                  ? `Last: ${(elapsedMs / 1000).toFixed(2)}s · Retry`
                  : 'Speed Timer'}
              </button>
            </div>

            {!isRecognitionSupported && (
              <p className="text-[11px] text-[#6e5d49]">
                Note: Live mic speech recognition works best in Chrome / Edge. You can still use Listen (0.7x / 1.25x), Speed Timer, and manual Stuck Word flagging!
              </p>
            )}

            {/* Mic Result Feedback Box */}
            {(micTranscript || micFeedback) && (
              <div className="p-4 rounded-xl bg-[#fbf5e6] border border-[#cbb793] space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#9a3412]">
                    Speech Check Result
                  </span>
                  {micAccuracy !== null && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${
                        micAccuracy >= 80
                          ? 'bg-emerald-700/15 border-emerald-700/35 text-emerald-900'
                          : 'bg-amber-700/15 border-amber-700/35 text-amber-900'
                      }`}
                    >
                      {micAccuracy}% Clarity
                    </span>
                  )}
                </div>
                {micTranscript && (
                  <p className="text-sm font-serif text-[#1f1912]">
                    <strong>You said:</strong> “{micTranscript}”
                  </p>
                )}
                <p className="text-xs text-[#5c4e3d]">{micFeedback}</p>
              </div>
            )}
          </div>

          {/* 3x Repetition Challenge Tracker */}
          <div className="rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1f1912]">
                <Flame className="w-4 h-4 text-[#9a3412]" />
                <span>3-Times Smooth Challenge ({roundCount}/3)</span>
              </div>
              <p className="text-xs text-[#5c4e3d]">
                Say the full twister 3 times smoothly without stumbling on any word.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLogManualRound}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {roundCount >= 3 ? 'Completed 3x ✓' : `Complete Round ${roundCount + 1}`}
              </button>
              {roundCount > 0 && (
                <button
                  type="button"
                  onClick={() => setRoundCount(0)}
                  className="p-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] text-[#4e4234]"
                  title="Reset round counter"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Tricky Words Breakdown inside this Twister */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="font-serif text-lg font-bold text-[#1f1912] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#9a3412]" />
                Words Where Most Learners Get Stuck
              </h3>
              <span className="text-xs text-[#5c4e3d]">
                Flag any word to add it to your personal drill list
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeTwister.trickyWords.map((tw) => {
                const key = normalizeToken(tw.word);
                const isFlagged = Boolean(progress.stuckWords[key]);

                return (
                  <div
                    key={tw.word}
                    className="rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif text-lg font-bold text-[#1f1912]">
                          {tw.word}
                        </h4>
                        <span className="font-mono text-xs font-bold text-[#0f5257]">
                          /{tw.phonetic}/
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => speak(tw.word, 0.7)}
                          className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                          title={`Hear "${tw.word}" slowly`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            toggleFlagWord(
                              tw.word,
                              tw.phonetic,
                              tw.hindiTip,
                              activeTwister.title,
                            )
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${
                            isFlagged
                              ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                              : 'bg-[#f2e8d0] border-[#cbb793] text-[#4e4234] hover:bg-[#e8dac0]'
                          }`}
                        >
                          <Flag className="w-3 h-3" />
                          {isFlagged ? 'Flagged' : 'I Stuck Here'}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#5c4e3d] font-hindi">
                      {tw.hindiTip}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </BookPage>
      ) : (
        /* ── VIEW A: TONGUE TWISTERS & MOST-STUCK WORDS HANDBOOK INDEX ── */
        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          runningBookTitle={
            activeTab === 'twisters'
              ? 'ENGLIFY · TONGUE TWISTER & FLUENCY LAB'
              : 'ENGLIFY · MOST-STUCK WORDS PRONUNCIATION GUIDE'
          }
          chapterLabel={
            activeTab === 'twisters'
              ? `Pronunciation Gym · ${TONGUE_TWISTERS.length} Twisters · ${progress.masteredIds.length}/${TONGUE_TWISTERS.length} Mastered`
              : `Tricky Words Drill · ${MOST_STUCK_WORDS.length} High-Trap Words · ${personalStuckList.length} Flagged`
          }
          title={
            activeTab === 'twisters'
              ? activeCategoryMeta
                ? activeCategoryMeta.name
                : 'English Tongue Twisters Gym'
              : 'Words Where Most People Get Stuck'
          }
          hindiTitle={
            activeTab === 'twisters'
              ? activeCategoryMeta
                ? activeCategoryMeta.hindiName
                : 'ज़ीभ की फ्लुएंसी और साफ़ उच्चारण का अभ्यास (Twisters + Stuck Words)'
              : 'वो इंग्लिश शब्द जहाँ ज़्यादातर लोग बोलते समय अटक जाते हैं'
          }
          subtitle={
            activeTab === 'twisters'
              ? activeCategoryMeta
                ? activeCategoryMeta.focusTip
                : 'Train tongue speed, fix S/SH and V/W slips, and catch the exact words where your speech hesitates.'
              : 'Master silent letters, syllable stress, and tricky consonant clusters with slow audio and mic checks.'
          }
          pageNumber={1}
          totalPages={1}
          headerActions={
            personalStuckList.length > 0 ? (
              <button
                type="button"
                onClick={() => setActiveTab('stuck-words')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#9a3412] text-[#fbf5e6] text-xs font-bold shadow-sm"
              >
                <Flag className="w-3.5 h-3.5" />
                {personalStuckList.length} My Stuck Words
              </button>
            ) : undefined
          }
        >
          {/* Section Switcher: Tongue Twisters vs Most-Stuck Words */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-[#f3ead3] border border-[#c5b08a]">
            <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#fbf5e6] border border-[#cbb793] self-start">
              <button
                type="button"
                onClick={() => setActiveTab('twisters')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all ${
                  activeTab === 'twisters'
                    ? 'bg-[#9a3412] text-[#fbf5e6] shadow-sm'
                    : 'text-[#4e4234] hover:bg-[#f2e8d0]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Tongue Twisters ({TONGUE_TWISTERS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('stuck-words')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all ${
                  activeTab === 'stuck-words'
                    ? 'bg-[#0f5257] text-[#fbf5e6] shadow-sm'
                    : 'text-[#4e4234] hover:bg-[#f2e8d0]'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Most-Stuck Words ({MOST_STUCK_WORDS.length})</span>
              </button>
            </div>

            <p className="text-xs font-medium text-[#5c4e3d]">
              {activeTab === 'twisters'
                ? 'Tap "Open Studio" on any twister for 0.7x–1.25x audio, timer & live mic check.'
                : 'Drill individual words where learners commonly hesitate or mispronounce.'}
            </p>
          </div>

          {activeTab === 'twisters' ? (
            <>
              {/* Category + Difficulty Filters */}
              <div className="space-y-3 pb-4 border-b border-[#705634]/20">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      selectedCategory === 'all'
                        ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                        : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                    }`}
                  >
                    All Sounds ({TONGUE_TWISTERS.length})
                  </button>
                  {TONGUE_TWISTER_CATEGORIES.map((cat) => {
                    const count = TONGUE_TWISTERS.filter(
                      (t) => t.category === cat.id,
                    ).length;
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                          active
                            ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                            : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                        }`}
                      >
                        {cat.name} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7a6b58]">
                    Speed Level:
                  </span>
                  {(
                    [
                      { id: 'all', label: 'All Levels' },
                      { id: 'easy', label: 'Warm-up' },
                      { id: 'medium', label: 'Tricky' },
                      { id: 'hard', label: 'Pro Speed' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDifficulty(d.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
                        selectedDifficulty === d.id
                          ? 'bg-[#0f5257] text-[#fbf5e6] border-[#0f5257]'
                          : 'bg-[#fbf5e6] text-[#5c4e3d] border-[#cbb793] hover:bg-[#f2e8d0]'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tongue Twisters Book List */}
              <div className="divide-y divide-[#705634]/15">
                {filteredTwisters.map((item, idx) => {
                  const mastered = progress.masteredIds.includes(item.id);
                  const diff = DIFFICULTY_META[item.difficulty];

                  return (
                    <div
                      key={item.id}
                      onClick={() => openTwisterStudio(item)}
                      className="group py-5 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/65 -mx-3 px-3 rounded-xl transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#7a6b58]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                              {item.title}
                            </h2>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${diff.cls}`}
                            >
                              {diff.label}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speak(item.text, 0.9);
                              }}
                              className="p-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                              title="Listen to tongue twister"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            {mastered && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/30">
                                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                                Mastered
                              </span>
                            )}
                          </div>

                          <p className="font-serif text-base sm:text-lg font-semibold text-[#1f1912] pl-3 border-l-2 border-[#9a3412]/50">
                            “{item.text}”
                          </p>
                          <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi">
                            {item.hindiMeaning}
                          </p>

                          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                            <span className="text-[11px] font-bold text-[#6e5d49]">
                              Stuck spots:
                            </span>
                            {item.trickyWords.map((tw) => (
                              <button
                                key={tw.word}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speak(tw.word, 0.7);
                                }}
                                className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f2e8d0] hover:bg-[#e8dac0] border border-[#cbb793] text-[#0f5257]"
                                title={`Click to hear "${tw.word}" slowly`}
                              >
                                {tw.word} ({tw.phonetic})
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="shrink-0 self-start md:self-center">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                            <Play className="w-3.5 h-3.5" />
                            Open Studio
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* ── TAB 2: MOST-STUCK WORDS & PERSONAL STUCK WORDS ── */
            <div className="space-y-6">
              {/* Personal Flagged / Mic-Caught Stuck Words */}
              <div className="rounded-xl bg-[#f3ead3] border border-[#c5b08a] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Flag className="w-4 h-4 text-[#9a3412]" />
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#1f1912]">
                      Your Personal Stuck Words ({personalStuckList.length})
                    </h3>
                  </div>
                  <span className="text-xs text-[#5c4e3d]">
                    Auto-saved from Mic checks &amp; manual flags
                  </span>
                </div>

                {personalStuckList.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#5c4e3d]">
                    No stuck words flagged yet! Practice any Tongue Twister with the mic or click{' '}
                    <strong>“I Stuck Here”</strong> on tricky words to build your custom drill list.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {personalStuckList.map((rec) => {
                      const key = normalizeToken(rec.word);
                      return (
                        <div
                          key={key}
                          className="rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-3 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-serif font-bold text-sm text-[#1f1912] truncate">
                                {rec.word}
                              </span>
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#9a3412]/12 text-[#9a3412]">
                                {rec.count}x
                              </span>
                            </div>
                            {rec.phonetic && (
                              <span className="text-[11px] font-mono text-[#0f5257] block">
                                /{rec.phonetic}/
                              </span>
                            )}
                            {rec.source && (
                              <span className="text-[10px] text-[#7a6b58] block truncate">
                                From: {rec.source}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => speak(rec.word, 0.7)}
                              className="p-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257]"
                              title="Listen 0.7x slow"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeStuckWord(key)}
                              className="p-1.5 rounded-lg bg-emerald-700/12 hover:bg-emerald-700/20 border border-emerald-700/30 text-emerald-900"
                              title="Mark cleared & remove"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Search & Trap Type Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#705634]/20">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#7a6b58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={stuckSearch}
                    onChange={(e) => setStuckSearch(e.target.value)}
                    placeholder="Search word (e.g. Comfortable, Receipt)..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs sm:text-sm text-[#1f1912] placeholder:text-[#7a6b58] focus:outline-none focus:border-[#9a3412]"
                  />
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {(
                    [
                      'all',
                      'Silent Letter',
                      'Syllable Stress',
                      'Consonant Cluster',
                      'Sound Shift',
                    ] as const
                  ).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setTrapFilter(tag)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all ${
                        trapFilter === tag
                          ? 'bg-[#0f5257] text-[#fbf5e6] border-[#0f5257]'
                          : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                      }`}
                    >
                      {tag === 'all' ? 'All Traps' : tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Most-Stuck Words List */}
              <div className="divide-y divide-[#705634]/15">
                {filteredStuckWords.map((item, idx) => {
                  const res = wordTestResult[item.id];
                  const isTesting = isListening && testingWordId === item.id;
                  const firstWord = item.word.split('/')[0].trim();
                  const isFlagged = Boolean(
                    progress.stuckWords[normalizeToken(firstWord)],
                  );

                  return (
                    <div key={item.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#7a6b58]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912]">
                              {item.word}
                            </h3>
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#0f5257]/10 border border-[#0f5257]/25 text-[#0f5257]">
                              /{item.phoneticGuide}/
                            </span>
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#9a3412]/10 border border-[#9a3412]/25 text-[#9a3412]">
                              {item.trapTag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold">
                            उच्चारण: {item.hindiPronunciation} · अर्थ: {item.hindiMeaning}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                          <button
                            type="button"
                            onClick={() => speak(firstWord, 0.72)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[#0f5257] text-xs font-bold"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            0.7x Slow
                          </button>
                          <button
                            type="button"
                            onClick={() => speak(item.practiceSentence, 0.95)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            Sentence
                          </button>
                          <button
                            type="button"
                            onClick={() => handleTestStuckWordMic(item)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                              isTesting
                                ? 'bg-red-700 text-[#fbf5e6] animate-pulse'
                                : 'bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6]'
                            }`}
                          >
                            <Mic className="w-3.5 h-3.5" />
                            {isTesting ? 'Listening...' : 'Test Mic'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              toggleFlagWord(
                                firstWord,
                                item.phoneticGuide,
                                item.whyPeopleStuck,
                                'Most-Stuck Words',
                              )
                            }
                            className={`p-1.5 rounded-lg border ${
                              isFlagged
                                ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                                : 'bg-[#f2e8d0] border-[#cbb793] text-[#5c4e3d]'
                            }`}
                            title={isFlagged ? 'Remove from personal stuck list' : 'Bookmark to personal stuck list'}
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg bg-red-700/10 border border-red-700/25 text-red-950">
                          <strong className="mr-1.5">✗ Common Wrong Way:</strong>
                          <span className="line-through">{item.commonWrongWay}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-emerald-700/10 border border-emerald-700/25 text-emerald-950">
                          <strong className="mr-1.5">✓ Smooth Drill Phrase:</strong>
                          <span className="font-bold">{item.practicePhrase}</span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#4e4234] font-hindi">
                        <strong className="text-[#9a3412] mr-1">Why people get stuck:</strong>
                        {item.whyPeopleStuck}
                      </p>

                      <div className="font-serif text-sm sm:text-base text-[#1f1912] pl-3 border-l-2 border-[#0f5257]/50">
                        <InteractiveText text={item.practiceSentence} />
                      </div>

                      {res && (
                        <div
                          className={`p-2.5 rounded-lg border text-xs font-semibold ${
                            res.passed
                              ? 'bg-emerald-700/12 border-emerald-700/30 text-emerald-950'
                              : 'bg-amber-700/12 border-amber-700/30 text-amber-950'
                          }`}
                        >
                          {res.passed
                            ? `✓ Nailed it! Heard: "${res.spoken}"`
                            : `Try once more at 0.7x slow speed — Heard: "${res.spoken}"`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </BookPage>
      )}
    </div>
  );
};

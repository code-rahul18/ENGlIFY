import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Eraser,
  Globe,
  History,
  Languages,
  Lightbulb,
  Loader2,
  Mic,
  MicOff,
  Scale,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  COMMON_DESI_MISTAKES,
  TRANSLATOR_SAMPLES,
} from '../data/translatorData';
import {
  CompareCheckResult,
  TranslationDirection,
  TranslationResult,
  TranslatorHistoryItem,
  TranslatorMode,
} from '../types/translator.types';
import {
  checkEnglishSentence,
  compareHinglishAndEnglish,
  translateEnglishToHinglish,
  translateHinglishToEnglish,
} from '../utils/translatorEngine';
import {
  checkEnglishWithLanguageTool,
  enhanceEnglishToHinglishOnline,
  enhanceHinglishToEnglishOnline,
} from '../utils/onlineTranslator';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { InteractiveText } from '../components/smart-word/InteractiveText';
import { TopTabBar } from '../components/common/TopTabBar';

const HISTORY_STORAGE_KEY = 'englify_translator_history';

function loadHistory(): TranslatorHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const TranslatorPage: React.FC = () => {
  const {
    speak,
    isSpeaking,
    listen,
    stopListening,
    isListening,
    isRecognitionSupported,
  } = useSpeech();

  const [mode, setMode] = useState<TranslatorMode>('translate');
  const [direction, setDirection] = useState<TranslationDirection>('hinglish-to-en');
  const [inputText, setInputText] = useState('Mai aaj office nhi aajuga.');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState<'standard' | 'casual' | 'polite'>('standard');
  const [onlineBoost, setOnlineBoost] = useState<boolean>(true);
  const [sampleFilter, setSampleFilter] = useState<'all' | 'hinglish-to-en' | 'en-to-hinglish'>('all');
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [enhancedResult, setEnhancedResult] = useState<TranslationResult | null>(null);

  // Compare Mode state ("Mera English Sahi Hai?")
  const [compareHinglish, setCompareHinglish] = useState('Mujhe kal office jana hai');
  const [compareEnglish, setCompareEnglish] = useState('I have to went office tomorrow');
  const [compareResult, setCompareResult] = useState<CompareCheckResult | null>(() =>
    compareHinglishAndEnglish('Mujhe kal office jana hai', 'I have to went office tomorrow'),
  );

  // History
  const [history, setHistory] = useState<TranslatorHistoryItem[]>(() => loadHistory());

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  // Instant local translation / check result
  const localResult: TranslationResult = useMemo(() => {
    if (direction === 'hinglish-to-en') {
      return translateHinglishToEnglish(inputText);
    }
    return translateEnglishToHinglish(inputText);
  }, [direction, inputText]);

  // Debounced Online Enhancement (falls back cleanly to localResult when offline)
  useEffect(() => {
    setEnhancedResult(null);
    const trimmed = inputText.trim();
    if (!onlineBoost || !trimmed || mode !== 'translate') {
      setIsEnhancing(false);
      return;
    }

    let cancelled = false;
    setIsEnhancing(true);

    const timer = setTimeout(async () => {
      try {
        if (direction === 'hinglish-to-en') {
          const online = await enhanceHinglishToEnglishOnline(trimmed);
          if (cancelled || !online) return;

          const checked = checkEnglishSentence(online.english);
          setEnhancedResult({
            ...localResult,
            primaryOutput: online.english,
            hindiOutput: online.hindiForm,
            tones: {
              standard: online.english,
              casual: checked.naturalUpgrade || online.english,
              polite:
                localResult.sourceMethod === 'phrase-match' && localResult.tones
                  ? localResult.tones.polite
                  : online.english,
            },
            detectedTense: checked.detectedTense || localResult.detectedTense,
            sourceMethod: 'online-assisted',
          });
        } else {
          const [onlineTrans, ltCheck] = await Promise.all([
            enhanceEnglishToHinglishOnline(localResult.englishCheck?.corrected || trimmed),
            checkEnglishWithLanguageTool(trimmed),
          ]);
          if (cancelled) return;

          const baseCheck = localResult.englishCheck;
          let mergedCheck = baseCheck;

          if (baseCheck && ltCheck) {
            const existingRules = new Set(
              baseCheck.issues.map((i) => i.wrongSegment.toLowerCase()),
            );
            const extraIssues = ltCheck.issues.filter(
              (i) => !existingRules.has(i.wrongSegment.toLowerCase()),
            );
            const allIssues = [...baseCheck.issues, ...extraIssues];
            const errCount = allIssues.filter((i) => i.severity === 'error').length;
            const warnCount = allIssues.filter((i) => i.severity !== 'error').length;
            const mergedScore =
              allIssues.length === 0 ? 100 : Math.max(25, 100 - errCount * 20 - warnCount * 8);
            const mergedCorrected =
              baseCheck.issues.length === 0 && ltCheck.corrected !== trimmed
                ? ltCheck.corrected
                : baseCheck.corrected;

            mergedCheck = {
              ...baseCheck,
              corrected: mergedCorrected,
              isCorrect: errCount === 0,
              score: mergedScore,
              verdictLabel:
                errCount > 0
                  ? 'Needs Grammar Fix'
                  : warnCount > 0
                  ? 'Almost Correct (Minor Polish)'
                  : 'Perfect English!',
              verdictHinglish:
                errCount > 0
                  ? `Is sentence mein ${errCount} zaroori grammar galti${errCount > 1 ? 'yan' : ''} mili — neeche sahi version dekhein.`
                  : warnCount > 0
                  ? 'Meaning sahi hai! Bas chhota sa polish karke sentence aur natural ban jayega.'
                  : 'Shabaash! Aapka English sentence grammatically bilkul sahi hai.',
              issues: allIssues,
              hinglishMeaning: onlineTrans?.hinglish || baseCheck.hinglishMeaning,
              onlineChecked: true,
            };
          }

          if (onlineTrans || ltCheck) {
            setEnhancedResult({
              ...localResult,
              primaryOutput: onlineTrans?.hinglish || localResult.primaryOutput,
              hindiOutput: onlineTrans?.hindi,
              englishCheck: mergedCheck,
              sourceMethod: 'online-assisted',
            });
          }
        }
      } finally {
        if (!cancelled) setIsEnhancing(false);
      }
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inputText, direction, onlineBoost, mode, localResult]);

  const result: TranslationResult = enhancedResult ?? localResult;

  const activeEnglishOutput = useMemo(() => {
    if (direction === 'hinglish-to-en') {
      if (result.tones) return result.tones[selectedTone];
      return result.primaryOutput;
    }
    return result.englishCheck?.corrected || '';
  }, [direction, result, selectedTone]);

  const handleSwapDirection = () => {
    const nextDirection: TranslationDirection =
      direction === 'hinglish-to-en' ? 'en-to-hinglish' : 'hinglish-to-en';
    const nextInput =
      direction === 'hinglish-to-en'
        ? activeEnglishOutput || inputText
        : result.primaryOutput || inputText;
    setDirection(nextDirection);
    setInputText(nextInput);
    sounds.playClick();
  };

  const handleCopy = async (text: string, id: string) => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      sounds.playClick();
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const saveToHistory = () => {
    if (!inputText.trim() || !result.primaryOutput.trim()) return;
    const item: TranslatorHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
      direction,
      input: inputText.trim(),
      output: result.primaryOutput.trim(),
      score: result.englishCheck?.score,
    };
    setHistory((prev) => {
      const filtered = prev.filter(
        (h) => !(h.input.toLowerCase() === item.input.toLowerCase() && h.direction === item.direction),
      );
      return [item, ...filtered].slice(0, 10);
    });
    sounds.playCorrect();
  };

  const handleMicToggle = async () => {
    if (isListening) {
      stopListening();
      return;
    }
    const speech = await listen();
    if (speech.spokenText) {
      setDirection('en-to-hinglish');
      setInputText(speech.spokenText);
      sounds.playClick();
    }
  };

  const handleCompareCheck = async () => {
    const res = compareHinglishAndEnglish(compareHinglish, compareEnglish);
    setCompareResult(res);
    if (res.englishCheck.isCorrect && res.meaningMatchPercent >= 70) {
      sounds.playCorrect();
    } else {
      sounds.playClick();
    }

    if (onlineBoost && compareHinglish.trim()) {
      const online = await enhanceHinglishToEnglishOnline(compareHinglish);
      if (online?.english) {
        setCompareResult((prev) =>
          prev
            ? {
                ...prev,
                expectedEnglish: online.english,
                tones: {
                  ...prev.tones,
                  standard: online.english,
                },
              }
            : prev,
        );
      }
    }
  };

  const checkData = result.englishCheck;

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-10 animate-fade-up">
      {/* Top Mode Switcher Bar */}
      <TopTabBar
        activeId={mode}
        onChange={(id) => setMode(id as TranslatorMode)}
        maxWidthClass="max-w-5xl"
        items={[
          { id: 'translate', label: 'Translate & Check', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
          { id: 'compare', label: 'Verify My English', icon: <Scale className="w-3.5 h-3.5" />, tone: 'teal' },
        ]}
      />

      {/* Simple Header */}
      <div className="rounded-2xl border border-[var(--app-border)] bg-[var(--app-card-strong)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--book-accent-text)]">
              <Languages className="w-3.5 h-3.5" />
              Hinglish ↔ English
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--app-text)]">
              Translator &amp; Sentence Checker
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--book-teal-soft)] border border-[var(--book-teal-border)] text-[var(--book-teal-text)] text-xs font-bold self-start sm:self-center">
            <ShieldCheck className="w-3.5 h-3.5" />
            Instant Grammar Check
          </span>
        </div>
      </div>

      {mode === 'translate' ? (
        <>
          {/* Direction Bar + Quick Samples */}
          <Card variant="elevated" className="p-4 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setDirection('hinglish-to-en')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                    direction === 'hinglish-to-en'
                      ? 'bg-orange-500/20 text-orange-200 border-orange-400/40'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  Hinglish → English
                </button>

                <button
                  type="button"
                  onClick={handleSwapDirection}
                  className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-cyan-500/20 border border-white/15 text-cyan-300 transition-all active:scale-95"
                  title="Swap languages & check output"
                  aria-label="Swap translation direction"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setDirection('en-to-hinglish')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                    direction === 'en-to-hinglish'
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  English → Hinglish (Check)
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setOnlineBoost((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    onlineBoost
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                      : 'bg-white/[0.04] text-slate-400 border-white/10'
                  }`}
                  title="Online smart translation & LanguageTool grammar boost (auto-fallback to offline engine)"
                >
                  {isEnhancing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Globe className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {onlineBoost
                      ? isEnhancing
                        ? 'Refining...'
                        : result.sourceMethod === 'online-assisted'
                        ? 'Online Enhanced'
                        : 'Smart Mode ON'
                      : 'Offline Mode'}
                  </span>
                </button>
                {isRecognitionSupported && (
                  <Button
                    size="sm"
                    variant={isListening ? 'danger' : 'outline'}
                    onClick={handleMicToggle}
                    leftIcon={
                      isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />
                    }
                  >
                    {isListening ? 'Listening...' : 'Speak English'}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setInputText('')}
                  leftIcon={<Eraser className="w-3.5 h-3.5" />}
                >
                  Clear
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={saveToHistory}
                  disabled={!inputText.trim()}
                  leftIcon={<BookOpenCheck className="w-3.5 h-3.5" />}
                >
                  Save
                </Button>
              </div>
            </div>

            {/* Dual Input / Output Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Input Panel */}
              <div className="flex flex-col rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    {direction === 'hinglish-to-en'
                      ? 'Aapka Hinglish Sentence'
                      : 'Aapka English Sentence (Check Karein)'}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {inputText.trim() ? `${inputText.trim().split(/\s+/).length} words` : '0 words'}
                  </span>
                </div>

                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  rows={5}
                  placeholder={
                    direction === 'hinglish-to-en'
                      ? 'Jaise: Mujhe kal office jana hai / Kya tum abhi free ho?'
                      : 'Jaise: I did not went to market yesterday / Why you are late?'
                  }
                  className="w-full resize-none bg-transparent text-base sm:text-lg font-medium text-white placeholder:text-slate-500 focus:outline-none leading-relaxed"
                />

                {direction === 'en-to-hinglish' && inputText.trim() && (
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[11px] text-slate-400">
                      Apna likha English bolkar sunne ke liye click karein
                    </span>
                    <button
                      type="button"
                      onClick={() => speak(inputText)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Listen Input
                    </button>
                  </div>
                )}
              </div>

              {/* Output Panel */}
              <div className="flex flex-col rounded-2xl bg-[var(--book-surface)] border border-[var(--book-border)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--book-teal-text)]">
                    {direction === 'hinglish-to-en'
                      ? 'Natural English Translation'
                      : 'Hinglish Meaning'}
                  </span>

                  <div className="flex items-center gap-2">
                    {result.detectedTense && (
                      <Badge variant="primary" size="sm">
                        {result.detectedTense}
                      </Badge>
                    )}
                    {activeEnglishOutput && (
                      <button
                        type="button"
                        onClick={() => speak(activeEnglishOutput)}
                        className="p-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 transition-colors"
                        title="Listen English pronunciation"
                      >
                        <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                      </button>
                    )}
                    {result.primaryOutput && (
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            direction === 'hinglish-to-en'
                              ? activeEnglishOutput
                              : result.primaryOutput,
                            'main-output',
                          )
                        }
                        className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 transition-colors"
                        title="Copy result"
                      >
                        {copiedId === 'main-output' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Tone pills when Hinglish -> English */}
                {direction === 'hinglish-to-en' && result.tones && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(
                      [
                        { id: 'standard', label: 'Standard' },
                        { id: 'casual', label: 'Casual / Friends' },
                        { id: 'polite', label: 'Polite / Office' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTone(t.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                          selectedTone === t.id
                            ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/45'
                            : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="min-h-[104px] flex flex-col justify-center">
                  {!inputText.trim() ? (
                    <p className="text-sm text-slate-400 italic">
                      Result yahan turant dikhega...
                    </p>
                  ) : direction === 'hinglish-to-en' ? (
                    <div className="space-y-2">
                      <InteractiveText
                        text={activeEnglishOutput}
                        className="text-lg sm:text-xl font-bold text-[var(--app-text)] leading-relaxed"
                      />
                      {result.hindiOutput && (
                        <p className="text-xs text-[var(--app-muted)] font-hindi">
                          Hindi sense: <span className="text-[var(--app-text)]">{result.hindiOutput}</span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                        {result.primaryOutput}
                      </p>
                      {result.hindiOutput && (
                        <p className="text-xs text-slate-300 font-hindi">
                          Hindi: <span className="text-slate-100">{result.hindiOutput}</span>
                        </p>
                      )}
                      {checkData && (
                        <p className="text-xs text-slate-300">
                          Sahi English:{' '}
                          <span className="font-bold text-emerald-300">
                            <InteractiveText text={checkData.corrected} className="inline" />
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Grammar Tip & Formula */}
                <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-xs text-slate-300">
                  <Lightbulb className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{result.grammarTipHinglish}</p>
                    {result.grammarFormula && (
                      <p className="text-[11px] font-mono text-cyan-300/90">
                        Formula: {result.grammarFormula}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Try Samples */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  1-Click Try Examples
                </div>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'hinglish-to-en', label: 'Hinglish → EN' },
                      { id: 'en-to-hinglish', label: 'Check My English' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSampleFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                        sampleFilter === f.id
                          ? 'bg-[var(--book-accent)] text-[var(--book-accent-ink)] border-[var(--book-accent-border)]'
                          : 'bg-[var(--app-card-strong)] text-[var(--app-muted)] border-[var(--app-border)] hover:text-[var(--app-text)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRANSLATOR_SAMPLES.filter(
                  (s) => sampleFilter === 'all' || s.direction === sampleFilter,
                ).map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setDirection(sample.direction);
                      setInputText(sample.input);
                      sounds.playClick();
                    }}
                    className="text-left px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-slate-200 transition-all flex items-center gap-2"
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        sample.direction === 'hinglish-to-en' ? 'bg-orange-400' : 'bg-cyan-400'
                      }`}
                    />
                    <span className="truncate max-w-[260px]">{sample.input}</span>
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* English Sentence Checker Detailed Report */}
          {direction === 'en-to-hinglish' && checkData && inputText.trim() && (
            <Card variant="elevated" className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base border ${
                      checkData.score >= 90
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        : checkData.score >= 70
                        ? 'bg-orange-500/20 text-orange-300 border-orange-400/40'
                        : 'bg-red-500/20 text-red-300 border-red-400/40'
                    }`}
                  >
                    {checkData.score}%
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base sm:text-lg font-black text-white">
                        {checkData.verdictLabel}
                      </h2>
                      <Badge
                        variant={
                          checkData.score >= 90
                            ? 'secondary'
                            : checkData.score >= 70
                            ? 'amber'
                            : 'rose'
                        }
                        size="sm"
                      >
                        {checkData.issues.length === 0
                          ? '0 Mistakes'
                          : `${checkData.issues.length} Fix${checkData.issues.length > 1 ? 'es' : ''} Found`}
                      </Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      {checkData.verdictHinglish}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="aqua"
                  onClick={() => speak(checkData.naturalUpgrade || checkData.corrected)}
                  leftIcon={<Volume2 className="w-4 h-4" />}
                >
                  Hear Correct English
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct English (Sahi Sentence)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(checkData.corrected, 'corrected')}
                      className="text-xs text-emerald-200 hover:text-white flex items-center gap-1"
                    >
                      {copiedId === 'corrected' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      Copy
                    </button>
                  </div>
                  <InteractiveText
                    text={checkData.corrected}
                    className="text-base sm:text-lg font-bold text-white"
                  />
                </div>

                <div className="rounded-2xl bg-purple-500/10 border border-purple-400/30 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Fluent / Natural Upgrade
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(checkData.naturalUpgrade, 'natural')}
                      className="text-xs text-purple-200 hover:text-white flex items-center gap-1"
                    >
                      {copiedId === 'natural' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      Copy
                    </button>
                  </div>
                  <InteractiveText
                    text={checkData.naturalUpgrade}
                    className="text-base sm:text-lg font-bold text-white"
                  />
                </div>
              </div>

              {checkData.issues.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Kya Sudhar Kiya Gaya (Mistake Explanations)
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {checkData.issues.map((issue) => (
                      <div
                        key={issue.id}
                        className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-orange-300 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {issue.rule}
                          </span>
                          <Badge
                            variant={
                              issue.severity === 'error'
                                ? 'rose'
                                : issue.severity === 'warning'
                                ? 'amber'
                                : 'primary'
                            }
                            size="sm"
                          >
                            {issue.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {issue.hinglishExplanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Word-by-Word Breakdown */}
          {result.wordBreakdown.length > 0 && inputText.trim() && (
            <Card className="p-5 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Word-by-Word Breakdown
              </div>
              <div className="flex flex-wrap gap-2">
                {result.wordBreakdown.map((item, idx) => (
                  <div
                    key={`${item.source}-${idx}`}
                    className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs flex items-center gap-2"
                  >
                    <span className="font-bold text-slate-200">{item.source}</span>
                    <span className="text-cyan-400">→</span>
                    <span className="font-bold text-cyan-200">{item.target}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </>
      ) : (
        /* ── COMPARE / VERIFY MY ENGLISH MODE ── */
        <Card variant="elevated" className="p-5 sm:p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-purple-400" />
              Mera English Sahi Hai? (Side-by-Side Check)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Left box mein likhein ki aap Hinglish mein kya bolna chahte hain, aur Right box mein apni banayi hui English likhein — hum check karenge ki grammar aur meaning dono sahi hain ya nahi!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/[0.04] border border-orange-400/25 p-4 space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-orange-300 block">
                1. Aap Hinglish mein kya bolna chahte hain?
              </label>
              <textarea
                value={compareHinglish}
                onChange={(e) => setCompareHinglish(e.target.value)}
                rows={4}
                placeholder="Jaise: Mujhe kal office jana hai"
                className="w-full resize-none bg-transparent text-base font-medium text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-cyan-400/25 p-4 space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 block">
                2. Aapne English mein kya likha?
              </label>
              <textarea
                value={compareEnglish}
                onChange={(e) => setCompareEnglish(e.target.value)}
                rows={4}
                placeholder="Jaise: I have to went office tomorrow"
                className="w-full resize-none bg-transparent text-base font-medium text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={handleCompareCheck}
              leftIcon={<ShieldCheck className="w-4 h-4" />}
            >
              Check Meri English Sahi Hai?
            </Button>
          </div>

          {compareResult && (
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                  <div className="text-xs font-bold text-slate-400">Grammar Accuracy</div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-white">
                      {compareResult.englishCheck.score}%
                    </span>
                    <Badge
                      variant={
                        compareResult.englishCheck.score >= 90
                          ? 'secondary'
                          : compareResult.englishCheck.score >= 70
                          ? 'amber'
                          : 'rose'
                      }
                    >
                      {compareResult.englishCheck.verdictLabel}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-300 pt-1">
                    {compareResult.englishCheck.verdictHinglish}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                  <div className="text-xs font-bold text-slate-400">
                    Meaning Match (Hinglish vs English)
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-white">
                      {compareResult.meaningMatchPercent}%
                    </span>
                    <Badge
                      variant={
                        compareResult.meaningVerdict === 'Exact Match!'
                          ? 'secondary'
                          : compareResult.meaningVerdict === 'Close Match'
                          ? 'amber'
                          : 'rose'
                      }
                    >
                      {compareResult.meaningVerdict}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-300 pt-1">
                    {compareResult.meaningFeedbackHinglish}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-4 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    Aapki Corrected English
                  </div>
                  <InteractiveText
                    text={compareResult.englishCheck.corrected}
                    className="text-base font-bold text-white"
                  />
                  <div className="text-xs text-slate-300">
                    Iska Hinglish matlab:{' '}
                    <span className="font-semibold text-white">
                      {compareResult.englishCheck.hinglishMeaning}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/30 p-4 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                    Recommended Natural English
                  </div>
                  <InteractiveText
                    text={compareResult.expectedEnglish}
                    className="text-base font-bold text-white"
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => speak(compareResult.expectedEnglish)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200 hover:text-white"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Listen Recommended
                    </button>
                  </div>
                </div>
              </div>

              {compareResult.englishCheck.issues.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Detected Grammar Mistakes
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {compareResult.englishCheck.issues.map((issue) => (
                      <div
                        key={issue.id}
                        className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1"
                      >
                        <div className="text-xs font-extrabold text-orange-300">
                          {issue.rule}
                        </div>
                        <p className="text-xs text-slate-300">{issue.hinglishExplanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      {/* Bottom Grid: Recent History + Common Desi Mistakes Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Saved / Recent History */}
        <Card variant="glass" className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <History className="w-4 h-4 text-cyan-400" />
              Saved Checks ({history.length})
            </h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs text-slate-400 hover:text-red-300 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="text-xs text-slate-400 leading-relaxed">
              Abhi koi sentence save nahi hai. Kisi bhi translation ya check ke baad &ldquo;Save&rdquo; dabayein taaki aap baad mein revise kar sakein.
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode('translate');
                    setDirection(item.direction);
                    setInputText(item.input);
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
                      {item.direction === 'hinglish-to-en'
                        ? 'Hinglish → EN'
                        : 'EN → Hinglish'}
                    </span>
                    {item.score !== undefined && (
                      <span className="text-[10px] font-bold text-emerald-300">
                        Score: {item.score}%
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-white truncate">{item.input}</div>
                  <div className="text-xs text-slate-300 truncate">{item.output}</div>
                </button>
              ))}
            </div>
          )}
        </Card>

        {/* Common Desi English Mistakes Cheat Sheet */}
        <Card variant="glass" className="lg:col-span-7 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-orange-400" />
              Common Hinglish-to-English Mistakes (Zaroor Padhein)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMMON_DESI_MISTAKES.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white/[0.035] border border-white/10 space-y-1.5"
              >
                <div className="text-xs text-red-300 line-through">{item.wrong}</div>
                <div className="text-xs font-bold text-emerald-300">{item.right}</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{item.whyHinglish}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

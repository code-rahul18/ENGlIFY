import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  MessageSquare,
  Play,
  Sparkles,
  Square,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { ConversationScenario } from '../../types/conversion.types';
import { CONVERSATION_CATEGORIES_MAP } from '../../data/conversionData';
import { useConversion } from '../../context/ConversionContext';
import { useSpeech } from '../../hooks/useSpeech';
import { getTenseTheme } from '../../utils/tenseTheme';
import { sounds } from '../../utils/soundEffects';

interface ConversationDetailModalProps {
  scenario: ConversationScenario | null;
  onClose: () => void;
}

const SPEAKER_BADGE_COLORS: Record<'A' | 'B' | 'C' | 'D', string> = {
  A: 'bg-amber-500/25 text-amber-200 border-amber-400/45',
  B: 'bg-cyan-500/25 text-cyan-200 border-cyan-400/45',
  C: 'bg-violet-500/25 text-violet-200 border-violet-400/45',
  D: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/45',
};

export const ConversationDetailModal: React.FC<ConversationDetailModalProps> = ({
  scenario,
  onClose,
}) => {
  const {
    isScenarioCompleted,
    toggleScenarioCompleted,
    isPhraseBookmarked,
    togglePhraseBookmark,
    recordRoleplayAttempt,
  } = useConversion();
  const { speak, stopSpeaking } = useSpeech();

  const [showHindi, setShowHindi] = useState(true);
  const [practiceHideUser, setPracticeHideUser] = useState(false);
  const [revealedTurnIds, setRevealedTurnIds] = useState<Record<string, boolean>>({});
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [playingTurnId, setPlayingTurnId] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [selectedRoleplayIndex, setSelectedRoleplayIndex] = useState<number | null>(
    null,
  );
  const cancelPlaybackRef = useRef(false);

  useEffect(() => {
    setRevealedTurnIds({});
    setSelectedRoleplayIndex(null);
    cancelPlaybackRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setPlayingTurnId(null);
  }, [scenario?.id, stopSpeaking]);

  if (!scenario) return null;

  const category = CONVERSATION_CATEGORIES_MAP[scenario.typeId];
  const theme = getTenseTheme(scenario.color);
  const completed = isScenarioCompleted(scenario.id);

  const handleClose = () => {
    cancelPlaybackRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setPlayingTurnId(null);
    onClose();
  };

  const handlePlaySingle = async (turnId: string, text: string) => {
    cancelPlaybackRef.current = true;
    setIsPlayingAll(false);
    setPlayingTurnId(turnId);
    try {
      await speak(text, speechRate);
    } finally {
      setPlayingTurnId(null);
    }
  };

  const handlePlayAll = async () => {
    if (isPlayingAll) {
      cancelPlaybackRef.current = true;
      stopSpeaking();
      setIsPlayingAll(false);
      setPlayingTurnId(null);
      return;
    }

    cancelPlaybackRef.current = false;
    setIsPlayingAll(true);
    try {
      for (const turn of scenario.turns) {
        if (cancelPlaybackRef.current) break;
        setPlayingTurnId(turn.id);
        await speak(turn.english, speechRate);
      }
    } finally {
      setIsPlayingAll(false);
      setPlayingTurnId(null);
    }
  };

  const handleRoleplaySelect = (idx: number, isBest: boolean) => {
    if (selectedRoleplayIndex !== null) return;
    setSelectedRoleplayIndex(idx);
    if (isBest) sounds.playCorrect();
    else sounds.playIncorrect();
    recordRoleplayAttempt(isBest);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      onClick={handleClose}
    >
      <div
        className="animate-pop-in w-full max-w-4xl max-h-[92vh] rounded-3xl bg-[#0b101d] border border-white/15 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topAccent}`} />

        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${theme.badge}`}
              >
                {category.title}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15 inline-flex items-center gap-1">
                <Users className="w-3 h-3" />
                {scenario.participantsLabel}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-white/75">
                {scenario.level}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {scenario.title}
            </h2>
            <p className="text-xs text-white/60 font-hindi">
              {scenario.hindiTitle} — {scenario.setting}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                toggleScenarioCompleted(scenario.id);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                completed
                  ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/45'
                  : 'bg-white/10 text-white/80 border-white/15 hover:bg-white/15'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completed ? 'Practiced' : 'Mark Practiced'}
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close conversation"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Controls Bar */}
        <div className="px-6 py-3 border-b border-white/10 bg-white/[0.02] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handlePlayAll}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                isPlayingAll
                  ? 'bg-rose-500/25 border-rose-400/50 text-rose-200'
                  : 'bg-gradient-to-r from-cyan-500 to-indigo-500 border-cyan-400/40 text-white shadow'
              }`}
            >
              {isPlayingAll ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  Stop Playback
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  Play Full Conversation
                </>
              )}
            </button>

            <div className="inline-flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5 text-[11px] font-bold">
              {[
                { rate: 0.85, label: '0.85x' },
                { rate: 1.0, label: '1x' },
                { rate: 1.15, label: '1.15x' },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSpeechRate(s.rate)}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    speechRate === s.rate
                      ? 'bg-white/15 text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowHindi((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                showHindi
                  ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/35'
                  : 'bg-white/5 text-white/65 border-white/10'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              Hindi {showHindi ? 'On' : 'Off'}
            </button>

            {scenario.turns.some((t) => t.isUserRole) && (
              <button
                type="button"
                onClick={() => {
                  setPracticeHideUser((v) => !v);
                  setRevealedTurnIds({});
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  practiceHideUser
                    ? 'bg-amber-500/25 text-amber-200 border-amber-400/45'
                    : 'bg-white/5 text-white/70 border-white/15 hover:text-white'
                }`}
              >
                {practiceHideUser ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
                Roleplay Mode (Hide My Lines)
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Dialogue & Practice Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Dialogue Script */}
          <div className="space-y-3.5">
            {scenario.turns.map((turn) => {
              const isActive = playingTurnId === turn.id;
              const isHidden =
                practiceHideUser && turn.isUserRole && !revealedTurnIds[turn.id];
              const badgeCls = SPEAKER_BADGE_COLORS[turn.speakerBadge];

              return (
                <div
                  key={turn.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_24px_rgba(6,182,212,0.22)]'
                      : turn.isUserRole
                      ? 'bg-emerald-500/[0.08] border-emerald-400/25'
                      : 'bg-white/[0.03] border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-extrabold border flex items-center justify-center ${badgeCls}`}
                      >
                        {turn.speakerBadge}
                      </span>
                      <span className="text-xs font-extrabold text-white">
                        {turn.speaker}
                      </span>
                      {turn.isUserRole && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/35">
                          Your Part
                        </span>
                      )}
                      {turn.phraseHighlight && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-cyan-200 border border-white/10">
                          Phrase: {turn.phraseHighlight}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlaySingle(turn.id, turn.english)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/85 shrink-0 transition-colors"
                      title="Listen to this line"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {isHidden ? (
                    <div className="rounded-xl bg-black/35 border border-dashed border-amber-400/40 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-amber-200">
                          Aapki turn! Hindi padh kar pehle khud English me bolne ki koshish karein:
                        </p>
                        <p className="text-xs text-white/80 font-hindi">
                          “{turn.hindi}”
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedTurnIds((prev) => ({
                            ...prev,
                            [turn.id]: true,
                          }))
                        }
                        className="px-3 py-1.5 rounded-lg bg-amber-500/25 hover:bg-amber-500/35 border border-amber-400/45 text-xs font-bold text-amber-100 shrink-0"
                      >
                        Reveal Line
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                        {turn.english}
                      </p>
                      {showHindi && (
                        <p className="text-xs text-white/60 font-hindi mt-1.5">
                          {turn.hindi}
                        </p>
                      )}
                      {turn.naturalAlternative && (
                        <p className="text-[11px] text-cyan-200/80 mt-1.5">
                          <span className="font-bold text-cyan-300 mr-1">
                            Simpler option:
                          </span>
                          {turn.naturalAlternative}
                        </p>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key Phrases in This Conversation */}
          {scenario.keyPhrases.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                <Sparkles className="w-4 h-4" />
                Useful Expressions From This Conversation
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {scenario.keyPhrases.map((kp) => {
                  const bookmarked = isPhraseBookmarked(kp.id);
                  return (
                    <div
                      key={kp.id}
                      className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-extrabold text-white">
                            {kp.phrase}
                          </p>
                          <p className="text-xs text-amber-200/90 font-hindi mt-0.5">
                            {kp.hindiMeaning}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speak(kp.example, speechRate)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => togglePhraseBookmark(kp.id)}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              bookmarked
                                ? 'bg-amber-500/25 border-amber-400/45 text-amber-200'
                                : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] text-white/60">{kp.whenToUse}</p>
                      <p className="text-xs text-emerald-200/90 italic">
                        “{kp.example}”
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Roleplay Reply Check */}
          {scenario.roleplayCheck && (
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500/15 to-violet-500/10 border border-indigo-400/30 p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-300">
                <MessageSquare className="w-4 h-4" />
                Quick Reply Practice · How would you respond?
              </div>

              <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5 space-y-1">
                <span className="text-[11px] font-bold text-cyan-300">
                  {scenario.roleplayCheck.promptSpeaker} says:
                </span>
                <p className="text-sm font-bold text-white">
                  “{scenario.roleplayCheck.promptLine}”
                </p>
                <p className="text-xs text-white/60 font-hindi">
                  {scenario.roleplayCheck.promptHindi}
                </p>
              </div>

              <div className="space-y-2">
                {scenario.roleplayCheck.options.map((opt, idx) => {
                  const picked = selectedRoleplayIndex === idx;
                  const answered = selectedRoleplayIndex !== null;
                  let cls =
                    'bg-white/[0.04] border-white/10 text-white/85 hover:bg-white/10';
                  if (answered) {
                    if (opt.isBest) {
                      cls =
                        'bg-emerald-500/20 border-emerald-400/55 text-emerald-100';
                    } else if (picked) {
                      cls = 'bg-rose-500/20 border-rose-400/55 text-rose-100';
                    } else {
                      cls = 'bg-white/[0.02] border-white/5 text-white/40';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleRoleplaySelect(idx, opt.isBest)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-all space-y-1 ${cls}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold">
                          {opt.text}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 shrink-0">
                          {opt.tone}
                        </span>
                      </div>
                      {answered && (picked || opt.isBest) && (
                        <p className="text-xs text-white/80 pt-1">
                          {opt.feedback}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

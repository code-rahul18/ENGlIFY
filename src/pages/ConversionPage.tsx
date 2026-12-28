import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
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
import {
  CONVERSATION_CATEGORIES,
} from '../data/conversionData';
import { ConversationTypeId } from '../types/conversion.types';
import { useConversion } from '../context/ConversionContext';
import { useAdmin } from '../context/AdminContext';
import { useSpeech } from '../hooks/useSpeech';
import { sounds } from '../utils/soundEffects';
import { BookPage } from '../components/common/BookPage';
import { TopTabBar } from '../components/common/TopTabBar';
import { InteractiveText } from '../components/smart-word/InteractiveText';

type SituationFilter = 'all' | 'daily' | 'office' | 'travel';

const SITUATION_GROUPS: { id: SituationFilter; label: string; ids?: ConversationTypeId[] }[] = [
  { id: 'all', label: 'All Situations' },
  { id: 'daily', label: 'Daily & Friends', ids: ['daily_life', 'friends_group', 'storytelling'] },
  { id: 'office', label: 'Office & Interview', ids: ['office_work', 'interview', 'opinions_debate'] },
  { id: 'travel', label: 'Travel & Calls', ids: ['travel_dining', 'phone_calls'] },
];

const SPEAKER_INK_BADGE: Record<'A' | 'B' | 'C' | 'D', string> = {
  A: 'bg-[#9a3412]/12 text-[#9a3412] border-[#9a3412]/35',
  B: 'bg-[#0f5257]/12 text-[#0f5257] border-[#0f5257]/35',
  C: 'bg-[#5b21b6]/12 text-[#5b21b6] border-[#5b21b6]/35',
  D: 'bg-[#166534]/12 text-[#166534] border-[#166534]/35',
};

export const ConversionPage: React.FC = () => {
  const {
    isScenarioCompleted,
    toggleScenarioCompleted,
    isPhraseBookmarked,
    togglePhraseBookmark,
    recordRoleplayAttempt,
  } = useConversion();
  const { speak, stopSpeaking } = useSpeech();
  const { allConversations } = useAdmin();

  const [selectedTypeId, setSelectedTypeId] = useState<ConversationTypeId | null>(null);
  const [situationFilter, setSituationFilter] = useState<SituationFilter>('all');
  const [scenarioPageIdx, setScenarioPageIdx] = useState<number>(0);
  const [showStartersModal, setShowStartersModal] = useState(false);

  // Book page interactive dialogue controls
  const [showHindi, setShowHindi] = useState(true);
  const [practiceHideUser, setPracticeHideUser] = useState(false);
  const [revealedTurnIds, setRevealedTurnIds] = useState<Record<string, boolean>>({});
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [playingTurnId, setPlayingTurnId] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [selectedRoleplayIndex, setSelectedRoleplayIndex] = useState<number | null>(null);
  const cancelPlaybackRef = useRef(false);

  const activeTopic = useMemo(
    () => CONVERSATION_CATEGORIES.find((c) => c.id === selectedTypeId) ?? null,
    [selectedTypeId],
  );

  const topicScenarios = useMemo(() => {
    if (!selectedTypeId) return [];
    return allConversations.filter((s) => s.typeId === selectedTypeId);
  }, [selectedTypeId, allConversations]);

  const activeScenario = topicScenarios[scenarioPageIdx] ?? null;

  useEffect(() => {
    setRevealedTurnIds({});
    setSelectedRoleplayIndex(null);
    cancelPlaybackRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setPlayingTurnId(null);
  }, [activeScenario?.id, stopSpeaking]);

  const openTopicBook = (typeId: ConversationTypeId, pageIdx = 0) => {
    setSelectedTypeId(typeId);
    setScenarioPageIdx(pageIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToIndex = () => {
    cancelPlaybackRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setPlayingTurnId(null);
    setSelectedTypeId(null);
    setScenarioPageIdx(0);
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
    if (!activeScenario) return;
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
      for (const turn of activeScenario.turns) {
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

  const totalPracticed = allConversations.filter((s) =>
    isScenarioCompleted(s.id),
  ).length;

  return (
    <div className="w-full py-2">
      {activeTopic && activeScenario ? (
        /* ── OPEN CONVERSATION BOOK PAGE (Maplitho Paper) ── */
        <BookPage
          variant="maplitho"
          runningBookTitle={`SPOKEN ENGLISH BOOK · ${activeTopic.title.toUpperCase()}`}
          chapterLabel={`${activeTopic.toneLabel} · ${activeScenario.level} Level`}
          title={activeScenario.title}
          hindiTitle={`${activeScenario.hindiTitle} — ${activeScenario.setting}`}
          pageNumber={scenarioPageIdx + 1}
          totalPages={topicScenarios.length}
          onBack={handleBackToIndex}
          backLabel="Book Contents"
          onPrevPage={
            scenarioPageIdx > 0
              ? () => {
                  setScenarioPageIdx((p) => p - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          onNextPage={
            scenarioPageIdx < topicScenarios.length - 1
              ? () => {
                  setScenarioPageIdx((p) => p + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          headerActions={
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                toggleScenarioCompleted(activeScenario.id);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                isScenarioCompleted(activeScenario.id)
                  ? 'bg-emerald-700 text-[#fbf5e6] border-emerald-800 shadow-sm'
                  : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#f2e8d0]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isScenarioCompleted(activeScenario.id) ? 'Practiced' : 'Mark Practiced'}
            </button>
          }
        >
          {/* Chapter Dialogue Tabs (when topic has multiple pages) */}
          {topicScenarios.length > 1 && (
            <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-[#705634]/20">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7a6b58] mr-1">
                Pages in Chapter:
              </span>
              {topicScenarios.map((sc, idx) => {
                const isCurrent = idx === scenarioPageIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioPageIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                      isCurrent
                        ? 'bg-[#9a3412] text-[#fbf5e6] border-[#9a3412] shadow-sm'
                        : 'bg-[#f2e8d0] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                    }`}
                  >
                    <span>
                      {idx + 1}. {sc.title}
                    </span>
                    {isScenarioCompleted(sc.id) && (
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Printed Book Dialogue Controls & Cast Strip */}
          <div className="rounded-xl bg-[#f2e8d0] border border-[#cbb793]/80 p-3.5 sm:p-4 space-y-3">
            <div className="flex items-center justify-between gap-3 flex-wrap text-xs text-[#4e4234]">
              <span className="inline-flex items-center gap-3 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#9a3412]" />
                  {activeScenario.participantsLabel}
                </span>
                <span className="text-[#bba681]">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0f5257]" />
                  {activeScenario.durationMinutes} min
                </span>
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-[#705634]/15">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handlePlayAll}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    isPlayingAll
                      ? 'bg-[#9a3412] border-[#7c2d12] text-[#fbf5e6]'
                      : 'bg-[#0f5257] border-[#0b3e42] text-[#fbf5e6] hover:bg-[#0b3e42]'
                  }`}
                >
                  {isPlayingAll ? (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      Stop Reading
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Listen Full Dialogue
                    </>
                  )}
                </button>

                <div className="inline-flex items-center rounded-lg bg-[#fbf5e6] border border-[#cbb793] p-0.5 text-[11px] font-bold">
                  {[
                    { rate: 0.85, label: '0.85x' },
                    { rate: 1.0, label: '1x' },
                    { rate: 1.15, label: '1.15x' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSpeechRate(s.rate)}
                      className={`px-2 py-1 rounded-md transition-colors ${
                        speechRate === s.rate
                          ? 'bg-[#9a3412] text-[#fbf5e6]'
                          : 'text-[#5c4e3d] hover:text-[#1f1912]'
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
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    showHindi
                      ? 'bg-[#9a3412]/15 text-[#7c2d12] border-[#9a3412]/40'
                      : 'bg-[#fbf5e6] text-[#5c4e3d] border-[#cbb793]'
                  }`}
                >
                  <Languages className="w-3.5 h-3.5" />
                  Hindi {showHindi ? 'On' : 'Off'}
                </button>

                {activeScenario.turns.some((t) => t.isUserRole) && (
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeHideUser((v) => !v);
                      setRevealedTurnIds({});
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      practiceHideUser
                        ? 'bg-amber-700 text-[#fbf5e6] border-amber-800'
                        : 'bg-[#fbf5e6] text-[#4e4234] border-[#cbb793] hover:bg-[#e8dac0]'
                    }`}
                  >
                    {practiceHideUser ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    Roleplay (Hide My Lines)
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Printed Book Play-Script Dialogue Lines */}
          <div className="divide-y divide-[#705634]/15">
            {activeScenario.turns.map((turn) => {
              const isActive = playingTurnId === turn.id;
              const isHidden =
                practiceHideUser && turn.isUserRole && !revealedTurnIds[turn.id];
              const badgeCls = SPEAKER_INK_BADGE[turn.speakerBadge];

              return (
                <div
                  key={turn.id}
                  className={`py-4 px-3 -mx-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#0f5257]/10 ring-1 ring-[#0f5257]/35'
                      : turn.isUserRole
                      ? 'bg-[#166534]/[0.05]'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-extrabold border flex items-center justify-center ${badgeCls}`}
                      >
                        {turn.speakerBadge}
                      </span>
                      <span className="font-serif text-sm font-bold text-[#1f1912]">
                        {turn.speaker}:
                      </span>
                      {turn.isUserRole && (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#166534]/15 text-[#166534] border border-[#166534]/30">
                          Your Part
                        </span>
                      )}
                      {turn.phraseHighlight && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#9a3412]/10 text-[#9a3412] border border-[#9a3412]/25">
                          Phrase: {turn.phraseHighlight}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlaySingle(turn.id, turn.english)}
                      className="p-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e6d7b8] border border-[#cbb793] text-[#4e4234] shrink-0 transition-colors"
                      title="Listen to this line"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {isHidden ? (
                    <div className="rounded-xl bg-[#f2e8d0] border border-dashed border-[#9a3412]/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-[#9a3412]">
                          Aapki turn! Hindi padh kar pehle khud English me bolne ki koshish karein:
                        </p>
                        <p className="text-sm text-[#1f1912] font-hindi">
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
                        className="px-3.5 py-1.5 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-xs font-bold text-[#fbf5e6] shrink-0"
                      >
                        Reveal Line
                      </button>
                    </div>
                  ) : (
                    <div className="pl-8 space-y-1.5">
                      <div className="font-serif text-base sm:text-[18px] font-medium text-[#1f1912] leading-[1.75]">
                        <InteractiveText text={turn.english} />
                      </div>
                      {showHindi && (
                        <p className="text-xs sm:text-sm text-[#6e4e2e] font-hindi">
                          {turn.hindi}
                        </p>
                      )}
                      {turn.naturalAlternative && (
                        <p className="text-xs text-[#0f5257] pt-0.5">
                          <span className="font-bold mr-1">Simpler option:</span>
                          {turn.naturalAlternative}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Printed Textbook "Key Expressions" Box */}
          {activeScenario.keyPhrases.length > 0 && (
            <section className="space-y-4 pt-6 border-t-2 border-double border-[#705634]/25">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9a3412]">
                <Sparkles className="w-4 h-4" />
                Useful Expressions From This Page
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeScenario.keyPhrases.map((kp) => {
                  const bookmarked = isPhraseBookmarked(kp.id);
                  return (
                    <div
                      key={kp.id}
                      className="rounded-xl bg-[#f3ead3] border border-[#cbb793]/80 p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-base font-bold text-[#1f1912]">
                            {kp.phrase}
                          </p>
                          <p className="text-xs text-[#8c3b14] font-hindi font-semibold mt-0.5">
                            {kp.hindiMeaning}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => speak(kp.example, speechRate)}
                            className="p-1.5 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#4e4234]"
                            title="Listen to example"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => togglePhraseBookmark(kp.id)}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              bookmarked
                                ? 'bg-[#9a3412] border-[#9a3412] text-[#fbf5e6]'
                                : 'bg-[#fbf5e6] border-[#cbb793] text-[#6e5d49] hover:text-[#1f1912]'
                            }`}
                            title="Bookmark expression"
                          >
                            <Bookmark
                              className="w-3.5 h-3.5"
                              fill={bookmarked ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#5c4e3d]">{kp.whenToUse}</p>
                      <p className="font-serif text-xs sm:text-sm text-[#0f5257] italic">
                        “{kp.example}”
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Quick Roleplay Reply Check Exercise */}
          {activeScenario.roleplayCheck && (
            <section className="rounded-xl bg-[#f2e8d0] border border-[#cbb793] p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0f5257]">
                <MessageSquare className="w-4 h-4" />
                Practice Exercise · How would you respond?
              </div>

              <div className="rounded-lg bg-[#fbf5e6] border border-[#cbb793]/80 p-3.5 space-y-1">
                <span className="text-[11px] font-bold text-[#9a3412]">
                  {activeScenario.roleplayCheck.promptSpeaker} says:
                </span>
                <p className="font-serif text-sm sm:text-base font-bold text-[#1f1912]">
                  “{activeScenario.roleplayCheck.promptLine}”
                </p>
                <p className="text-xs text-[#5c4e3d] font-hindi">
                  {activeScenario.roleplayCheck.promptHindi}
                </p>
              </div>

              <div className="space-y-2">
                {activeScenario.roleplayCheck.options.map((opt, idx) => {
                  const picked = selectedRoleplayIndex === idx;
                  const answered = selectedRoleplayIndex !== null;
                  let cls =
                    'bg-[#fbf5e6] border-[#cbb793]/80 text-[#1f1912] hover:bg-[#e9dcc0]';
                  if (answered) {
                    if (opt.isBest) {
                      cls =
                        'bg-emerald-700/15 border-emerald-700/55 text-emerald-950';
                    } else if (picked) {
                      cls = 'bg-red-700/15 border-red-700/55 text-red-950';
                    } else {
                      cls = 'bg-[#fbf5e6]/60 border-[#cbb793]/40 text-[#7a6b58]';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleRoleplaySelect(idx, opt.isBest)}
                      className={`w-full text-left rounded-lg border p-3.5 transition-all space-y-1 ${cls}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold">
                          {opt.text}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f2e8d0] border border-[#cbb793] text-[#5c4e3d] shrink-0">
                          {opt.tone}
                        </span>
                      </div>
                      {answered && (picked || opt.isBest) && (
                        <p className="text-xs text-[#4e4234] pt-1 font-medium">
                          {opt.feedback}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </BookPage>
      ) : (
        /* ── CONVERSATION BOOK TABLE OF CONTENTS (Maplitho Paper) ── */
        <div className="space-y-5">
          <TopTabBar
            activeId={situationFilter}
            onChange={(id) => setSituationFilter(id as SituationFilter)}
            maxWidthClass="max-w-5xl"
            wrap
            items={SITUATION_GROUPS.map((g) => ({
              id: g.id,
              label: g.label,
              badge: g.ids
                ? CONVERSATION_CATEGORIES.filter((c) => g.ids!.includes(c.id)).length
                : CONVERSATION_CATEGORIES.length,
            }))}
          />

        <BookPage
          variant="maplitho"
          maxWidthClass="max-w-5xl"
          chapterLabel={`${CONVERSATION_CATEGORIES.length} Chapters · ${totalPracticed}/${allConversations.length} Practiced`}
          title="Spoken English Conversations"
          hindiTitle="इंग्लिश बोलचाल"
          headerActions={
            <button
              type="button"
              onClick={() => setShowStartersModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] hover:bg-[#f2e8d0] border border-[#cbb793] text-xs font-bold text-[#9a3412] transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Starters Guide
            </button>
          }
        >
          <div className="divide-y divide-[#705634]/15">
            {CONVERSATION_CATEGORIES.filter((cat) => {
              const activeGroup = SITUATION_GROUPS.find((g) => g.id === situationFilter);
              return !activeGroup?.ids || activeGroup.ids.includes(cat.id);
            }).map((cat, idx) => {
              const catScenarios = allConversations.filter(
                (s) => s.typeId === cat.id,
              );
              const practicedCount = catScenarios.filter((s) =>
                isScenarioCompleted(s.id),
              ).length;

              return (
                <div
                  key={cat.id}
                  onClick={() => openTopicBook(cat.id, 0)}
                  className="group py-5 first:pt-1 last:pb-1 cursor-pointer hover:bg-[#f2e8d0]/60 -mx-3 px-3 rounded-xl transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-serif italic text-xs font-bold text-[#9a3412]">
                          Chapter {idx + 1}
                        </span>
                        <span className="text-[#cbb793]">·</span>
                        <span className="px-2 py-0.5 rounded border border-[#0f5257]/30 bg-[#0f5257]/10 text-[#0f5257] text-[11px] font-bold">
                          {cat.cefrRange}
                        </span>
                        <span className="text-xs font-semibold text-[#6e5d49]">
                          {cat.toneLabel}
                        </span>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1912] group-hover:text-[#9a3412] transition-colors">
                        {cat.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-[#8c3b14] font-hindi font-semibold">
                        {cat.hindiTitle}
                      </p>

                      <p className="text-sm text-[#4e4234] leading-relaxed">
                        {cat.tagline}
                      </p>

                      {/* Mini list of dialogue pages inside this chapter */}
                      <div className="flex items-center gap-2 flex-wrap pt-1">
                        {catScenarios.map((sc, sIdx) => (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openTopicBook(cat.id, sIdx);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#f2e8d0] hover:bg-[#e5d6b6] border border-[#cbb793] text-[11px] font-semibold text-[#3f3528] transition-colors"
                          >
                            <span>
                              p.{sIdx + 1}: {sc.title}
                            </span>
                            {isScenarioCompleted(sc.id) && (
                              <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2">
                      <span className="text-xs font-bold text-[#6e5d49]">
                        {practicedCount}/{catScenarios.length} practiced
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] text-[#fbf5e6] text-xs font-bold group-hover:bg-[#7c2d12] transition-colors shadow-sm">
                        <BookOpen className="w-3.5 h-3.5" />
                        Open Chapter
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </BookPage>
        </div>
      )}

      {/* Starters Guide Modal on Maplitho Paper */}
      {showStartersModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowStartersModal(false)}
        >
          <div
            className="animate-pop-in w-full max-w-4xl max-h-[88vh] maplitho-book-sheet overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#705634]/20 flex items-center justify-between bg-[#f2e8d0]">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#9a3412]" />
                <h2 className="font-serif text-lg font-bold text-[#1f1912]">
                  Conversation Starters Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowStartersModal(false)}
                className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONVERSATION_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl bg-[#f3ead3] border border-[#cbb793] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-sm font-bold text-[#1f1912]">
                      {cat.title}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fbf5e6] border border-[#cbb793] text-[#0f5257]">
                      {cat.toneLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#8c3b14] font-hindi font-semibold">
                    {cat.hindiTitle}
                  </p>
                  {cat.starterTips.map((tip, i) => (
                    <p
                      key={i}
                      className="text-xs text-[#2f261c] bg-[#fbf5e6] border border-[#cbb793]/60 rounded-lg px-3 py-2"
                    >
                      {tip}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

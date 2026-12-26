import React, { useState } from 'react';
import { Plus, Trash2, Check, X, MessageCircle } from 'lucide-react';
import {
  ConversationScenario,
  ConversationTypeId,
  DialogueTurn,
} from '../../types/conversion.types';
import { CONVERSATION_CATEGORIES } from '../../data/conversionData';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

interface TurnDraft {
  speaker: string;
  speakerBadge: 'A' | 'B' | 'C' | 'D';
  english: string;
  hindi: string;
}

export const AdminConversationsTab: React.FC = () => {
  const { allConversations, cms, saveConversation, deleteConversation } = useAdmin();
  const { isDark } = useTheme();

  const [showForm, setShowForm] = useState(false);
  const [typeId, setTypeId] = useState<ConversationTypeId>('daily_life');
  const [title, setTitle] = useState('');
  const [hindiTitle, setHindiTitle] = useState('');
  const [setting, setSetting] = useState('');
  const [level, setLevel] = useState<'A2' | 'B1' | 'B2'>('B1');
  const [turns, setTurns] = useState<TurnDraft[]>([
    { speaker: 'Rohan', speakerBadge: 'A', english: '', hindi: '' },
    { speaker: 'Ananya', speakerBadge: 'B', english: '', hindi: '' },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const customIds = new Set(cms.customConversations.map((c) => c.id));

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validTurns = turns.filter((t) => t.english.trim());
    if (!title.trim() || validTurns.length === 0) return;

    const id = `adm-conv-${Date.now()}`;
    const builtTurns: DialogueTurn[] = validTurns.map((t, idx) => ({
      id: `${id}-t${idx + 1}`,
      speaker: t.speaker.trim() || `Speaker ${t.speakerBadge}`,
      speakerBadge: t.speakerBadge,
      isUserRole: t.speakerBadge === 'B',
      english: t.english.trim(),
      hindi: t.hindi.trim() || t.english.trim(),
    }));

    const uniqueSpeakers = new Set(builtTurns.map((t) => t.speaker));
    const scenario: ConversationScenario = {
      id,
      typeId,
      title: title.trim(),
      hindiTitle: hindiTitle.trim() || title.trim(),
      setting: setting.trim() || 'Everyday English conversation',
      level,
      participantsCount: uniqueSpeakers.size,
      participantsLabel: Array.from(uniqueSpeakers).join(' & '),
      durationMinutes: Math.max(2, Math.ceil(builtTurns.length / 2)),
      color: 'cyan',
      turns: builtTurns,
      keyPhrases: [],
    };

    saveConversation(scenario);
    setTitle('');
    setHindiTitle('');
    setSetting('');
    setTurns([
      { speaker: 'Rohan', speakerBadge: 'A', english: '', hindi: '' },
      { speaker: 'Ananya', speakerBadge: 'B', english: '', hindi: '' },
    ]);
    setShowForm(false);
    notify(`Conversation "${scenario.title}" added to Conversations Studio!`);
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div
          className={cn(
            'px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-2',
            isDark
              ? 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200'
              : 'bg-emerald-700/12 border-emerald-700/30 text-emerald-900'
          )}
        >
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className={adminCardClass(isDark, 'p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3')}>
        <div>
          <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-cyan-400" />
            <span>Conversations & Roleplay Scenarios ({allConversations.length})</span>
          </h3>
          <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
            Create real-life English-Hindi dialogues for Daily Life, Office, Interviews, and Travel.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className={adminPrimaryBtnClass(isDark)}
        >
          <Plus className="w-4 h-4" />
          <span>Add Conversation</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4 animate-pop-in')}>
          <div className="flex items-center justify-between pb-3 border-b border-[var(--app-border)]">
            <h4 className="text-base font-extrabold">New Conversation Scenario</h4>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className={adminLabelClass(isDark)}>Topic Category</label>
              <select
                value={typeId}
                onChange={(e) => setTypeId(e.target.value as ConversationTypeId)}
                className={adminInputClass(isDark)}
              >
                {CONVERSATION_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Asking for a Deadline Extension"
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Hindi Title</label>
              <input
                value={hindiTitle}
                onChange={(e) => setHindiTitle(e.target.value)}
                placeholder="समय सीमा बढ़ाने का अनुरोध"
                className={adminInputClass(isDark, 'font-hindi')}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>CEFR Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as 'A2' | 'B1' | 'B2')}
                className={adminInputClass(isDark)}
              >
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
              </select>
            </div>
          </div>

          <div>
            <label className={adminLabelClass(isDark)}>Setting / Context</label>
            <input
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
              placeholder="e.g. Morning standup meeting with team lead"
              className={adminInputClass(isDark)}
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className={adminLabelClass(isDark)}>Dialogue Turns</label>
              <button
                type="button"
                onClick={() =>
                  setTurns([
                    ...turns,
                    {
                      speaker: turns.length % 2 === 0 ? 'Rohan' : 'Ananya',
                      speakerBadge: turns.length % 2 === 0 ? 'A' : 'B',
                      english: '',
                      hindi: '',
                    },
                  ])
                }
                className={adminSecondaryBtnClass(isDark, 'py-1 px-2.5 text-[11px]')}
              >
                <Plus className="w-3 h-3" />
                Add Turn
              </button>
            </div>

            {turns.map((turn, idx) => (
              <div key={idx} className={adminSubCardClass(isDark, 'p-3 space-y-2')}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <select
                    value={turn.speakerBadge}
                    onChange={(e) => {
                      const next = [...turns];
                      next[idx] = { ...next[idx], speakerBadge: e.target.value as 'A' | 'B' | 'C' | 'D' };
                      setTurns(next);
                    }}
                    className={adminInputClass(isDark)}
                  >
                    <option value="A">Speaker A</option>
                    <option value="B">Speaker B (User)</option>
                    <option value="C">Speaker C</option>
                    <option value="D">Speaker D</option>
                  </select>
                  <input
                    value={turn.speaker}
                    onChange={(e) => {
                      const next = [...turns];
                      next[idx] = { ...next[idx], speaker: e.target.value };
                      setTurns(next);
                    }}
                    placeholder="Speaker name"
                    className={adminInputClass(isDark)}
                  />
                  <input
                    required={idx === 0}
                    value={turn.english}
                    onChange={(e) => {
                      const next = [...turns];
                      next[idx] = { ...next[idx], english: e.target.value };
                      setTurns(next);
                    }}
                    placeholder="English line..."
                    className={adminInputClass(isDark, 'col-span-2')}
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    value={turn.hindi}
                    onChange={(e) => {
                      const next = [...turns];
                      next[idx] = { ...next[idx], hindi: e.target.value };
                      setTurns(next);
                    }}
                    placeholder="Hindi meaning..."
                    className={adminInputClass(isDark, 'font-hindi')}
                  />
                  {turns.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setTurns(turns.filter((_, i) => i !== idx))}
                      className="px-2.5 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/15"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className={adminSecondaryBtnClass(isDark)}>
              Cancel
            </button>
            <button type="submit" className={adminPrimaryBtnClass(isDark)}>
              <Check className="w-4 h-4" />
              <span>Publish Conversation</span>
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {allConversations.map((sc) => {
          const isCustom = customIds.has(sc.id);
          return (
            <div key={sc.id} className={adminCardClass(isDark, 'p-4 flex items-start justify-between gap-3')}>
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-cyan-400/30 text-cyan-400">
                    {sc.level}
                  </span>
                  <span className="text-[11px] opacity-70 capitalize">
                    {sc.typeId.replace('_', ' ')} · {sc.turns.length} turns
                  </span>
                  {isCustom && (
                    <span
                      className={cn(
                        'text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border',
                        isDark
                          ? 'bg-purple-500/20 text-purple-200 border-purple-400/35'
                          : 'bg-purple-700/12 text-purple-800 border-purple-700/25'
                      )}
                    >
                      CUSTOM
                    </span>
                  )}
                </div>
                <h4 className="font-extrabold text-sm">{sc.title}</h4>
                <p className={cn('text-xs font-hindi font-semibold', isDark ? 'text-orange-300' : 'text-[#9a3412]')}>
                  {sc.hindiTitle}
                </p>
                <p className="text-xs opacity-70 truncate">{sc.setting}</p>
              </div>
              {isCustom && (
                <button
                  type="button"
                  onClick={() => {
                    deleteConversation(sc.id);
                    notify(`Conversation "${sc.title}" deleted.`);
                  }}
                  className="p-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

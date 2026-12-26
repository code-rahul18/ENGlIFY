import React, { useRef, useState } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Target,
  Flame,
  Zap,
  Check,
  AlertTriangle,
  Megaphone,
  Trash2,
} from 'lucide-react';
import { LearningGoal } from '../../types/user.types';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
} from './adminTheme';

export const AdminSettingsTab: React.FC = () => {
  const { cms, setAnnouncement, exportBackupJson, importBackupJson, resetAllCustomContent } =
    useAdmin();
  const { user, updateGoal, addXp, checkInToday, resetProgress } = useAuth();
  const { isDark } = useTheme();

  const [dailyWords, setDailyWords] = useState(user?.goal.dailyWordsTarget ?? 10);
  const [dailyMinutes, setDailyMinutes] = useState(user?.goal.dailyMinutesTarget ?? 20);
  const [primaryFocus, setPrimaryFocus] = useState<LearningGoal['primaryFocus']>(
    user?.goal.primaryFocus ?? 'speaking'
  );
  const [note, setNote] = useState(cms.announcement);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (text: string, ok = true) => {
    setStatusMsg({ ok, text });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleSaveGoals = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateGoal({
      dailyWordsTarget: Number(dailyWords),
      dailyMinutesTarget: Number(dailyMinutes),
      primaryFocus,
    });
    notify('Daily learner goals updated!');
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `englify-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Backup JSON downloaded!');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await importBackupJson(text);
    notify(res.message, res.ok);
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      {statusMsg && (
        <div
          className={cn(
            'px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-2',
            statusMsg.ok
              ? isDark
                ? 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200'
                : 'bg-emerald-700/12 border-emerald-700/30 text-emerald-900'
              : isDark
                ? 'bg-rose-500/20 border-rose-400/35 text-rose-200'
                : 'bg-rose-700/12 border-rose-700/30 text-rose-900'
          )}
        >
          {statusMsg.ok ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Daily Goals & Learner Controls */}
        <form onSubmit={handleSaveGoals} className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base font-extrabold">Learner Goals & XP Controls</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={adminLabelClass(isDark)}>Daily Words Target</label>
              <input
                type="number"
                min={1}
                max={200}
                value={dailyWords}
                onChange={(e) => setDailyWords(Number(e.target.value))}
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Daily Minutes</label>
              <input
                type="number"
                min={5}
                max={300}
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(Number(e.target.value))}
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Primary Focus</label>
              <select
                value={primaryFocus}
                onChange={(e) => setPrimaryFocus(e.target.value as LearningGoal['primaryFocus'])}
                className={adminInputClass(isDark)}
              >
                <option value="speaking">Speaking</option>
                <option value="grammar">Grammar</option>
                <option value="reading">Reading</option>
                <option value="career">Career</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  await addXp(50);
                  notify('+50 XP added to profile!');
                }}
                className={adminSecondaryBtnClass(isDark)}
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>+50 XP</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await checkInToday();
                  notify('Streak incremented!');
                }}
                className={adminSecondaryBtnClass(isDark)}
              >
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>+1d Streak</span>
              </button>
            </div>

            <button type="submit" className={adminPrimaryBtnClass(isDark)}>
              <Check className="w-4 h-4" />
              <span>Save Targets</span>
            </button>
          </div>
        </form>

        {/* Study Announcement / Daily Notice */}
        <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
          <div className="flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-purple-400" />
            <h3 className="text-base font-extrabold">Admin Study Notice / Focus Note</h3>
          </div>
          <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
            Save a custom focus note, batch announcement, or daily reminder in your CMS backup.
          </p>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Today's focus: Master 10 Office Verbs + Read 1 Story!"
            className={adminInputClass(isDark)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setAnnouncement(note.trim());
                notify('Admin study notice saved!');
              }}
              className={adminPrimaryBtnClass(isDark)}
            >
              <Check className="w-4 h-4" />
              <span>Save Notice</span>
            </button>
          </div>
        </div>
      </div>

      {/* JSON Backup & Restore + Reset */}
      <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
        <div>
          <h3 className="text-base font-extrabold">Backup, Import & Data Reset</h3>
          <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
            Download all custom vocab, modules, stories, and conversations as JSON or restore on another device.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={handleExport} className={adminPrimaryBtnClass(isDark)}>
            <Download className="w-4 h-4" />
            <span>Export Content Backup (.json)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={adminSecondaryBtnClass(isDark)}
          >
            <Upload className="w-4 h-4" />
            <span>Import JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={async () => {
              await resetProgress();
              notify('Learner XP/streak progress reset.');
            }}
            className={adminSecondaryBtnClass(isDark)}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset User Progress</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-rose-500/35 text-rose-400 hover:bg-rose-500/15 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Custom CMS Content</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await resetAllCustomContent();
                  setConfirmReset(false);
                  notify('All custom CMS content & stories reset to defaults.');
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-rose-600 text-[#ffffff] hover:brightness-110"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className={adminSecondaryBtnClass(isDark)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

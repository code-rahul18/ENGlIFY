import React, { useState } from 'react';
import {
  ShieldCheck,
  Library,
  Layers,
  BookOpen,
  MessageCircle,
  Settings,
  LayoutDashboard,
  Plus,
  Sparkles,
  ArrowRight,
  Database,
  Target,
  Wand2,
  Languages,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';
import { adminCardClass, adminSubCardClass, adminPrimaryBtnClass, adminSecondaryBtnClass } from '../components/admin/adminTheme';
import { AdminVocabTab } from '../components/admin/AdminVocabTab';
import { AdminModulesTab } from '../components/admin/AdminModulesTab';
import { AdminStoriesTab } from '../components/admin/AdminStoriesTab';
import { AdminConversationsTab } from '../components/admin/AdminConversationsTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import { AdminBulkImportTab } from '../components/admin/AdminBulkImportTab';
import { AdminTensesTab } from '../components/admin/AdminTensesTab';
import { getAllHindiSentences } from '../data/tenseHindiSentences';

type AdminTabId = 'overview' | 'tenses' | 'bulk' | 'vocabulary' | 'modules' | 'stories' | 'conversations' | 'settings';

const ADMIN_TABS: { id: AdminTabId; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'tenses', label: 'Tense Sentences', icon: Languages },
  { id: 'bulk', label: 'Bulk Smart Import', icon: Wand2 },
  { id: 'vocabulary', label: 'Vocabulary', icon: Library },
  { id: 'modules', label: 'Modules & Modals', icon: Layers },
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'conversations', label: 'Conversations', icon: MessageCircle },
  { id: 'settings', label: 'Settings & Backup', icon: Settings },
];

export const AdminPage: React.FC = () => {
  const { allVocabWords, allVocabCategories, allModals, stories, allConversations, cms } = useAdmin();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');

  const totalTenseSentences = getAllHindiSentences(cms.customTenseSentences).length;

  const kpis = [
    {
      label: 'Hindi Tense Sentences',
      value: totalTenseSentences,
      sub: `+${cms.customTenseSentences.length} custom added`,
      icon: Languages,
      accent: isDark ? 'text-amber-300 bg-amber-500/15 border-amber-400/25' : 'text-[#9a3412] bg-[#9a3412]/10 border-[#9a3412]/25',
      tab: 'tenses' as AdminTabId,
    },
    {
      label: 'Vocabulary Words',
      value: allVocabWords.length,
      sub: `+${cms.customWords.length} custom added`,
      icon: Library,
      accent: isDark ? 'text-orange-300 bg-orange-500/15 border-orange-400/25' : 'text-[#9a3412] bg-[#9a3412]/10 border-[#9a3412]/25',
      tab: 'vocabulary' as AdminTabId,
    },
    {
      label: 'Modules & Modals',
      value: allVocabCategories.length + allModals.length,
      sub: `${allVocabCategories.length} chapters · ${allModals.length} modals`,
      icon: Layers,
      accent: isDark ? 'text-purple-300 bg-purple-500/15 border-purple-400/25' : 'text-purple-800 bg-purple-700/10 border-purple-700/25',
      tab: 'modules' as AdminTabId,
    },
    {
      label: 'Reading Stories',
      value: stories.length,
      sub: 'Bilingual + quizzes',
      icon: BookOpen,
      accent: isDark ? 'text-emerald-300 bg-emerald-500/15 border-emerald-400/25' : 'text-emerald-800 bg-emerald-700/10 border-emerald-700/25',
      tab: 'stories' as AdminTabId,
    },
    {
      label: 'Conversations',
      value: allConversations.length,
      sub: `+${cms.customConversations.length} custom dialogues`,
      icon: MessageCircle,
      accent: isDark ? 'text-cyan-300 bg-cyan-500/15 border-cyan-400/25' : 'text-[#0f5257] bg-[#0f5257]/10 border-[#0f5257]/25',
      tab: 'conversations' as AdminTabId,
    },
  ];

  return (
    <div className="maplitho-book-sheet p-5 sm:p-8 lg:p-10 space-y-6 animate-fade-up pb-10">
      {/* Executive Admin Header */}
      <div
        className={adminCardClass(
          isDark,
          'p-5 sm:p-7 relative overflow-hidden'
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl',
            isDark ? 'bg-purple-500/15' : 'bg-amber-500/15'
          )}
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#9a3412]">
              <ShieldCheck className="w-4 h-4" />
              <span>Englify Content Studio · Admin CMS</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1f1912]">
              Manage Learning Content & Controls
            </h1>
            <p className={cn('text-xs sm:text-sm max-w-2xl', isDark ? 'text-slate-300' : 'text-[#4e4234]')}>
              Add new vocabulary words, custom topic modules, modal lessons, bilingual stories with quizzes,
              conversation scenarios, and export/restore JSON backups — changes reflect live across the app.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('tenses')}
              className={adminPrimaryBtnClass(isDark)}
            >
              <Languages className="w-4 h-4" />
              <span>Add Hindi Sentences</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bulk')}
              className={adminSecondaryBtnClass(isDark)}
            >
              <Wand2 className="w-4 h-4" />
              <span>Bulk Smart Import</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('vocabulary')}
              className={adminSecondaryBtnClass(isDark)}
            >
              <Plus className="w-4 h-4" />
              <span>Add Vocab</span>
            </button>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {ADMIN_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border whitespace-nowrap transition-all',
                active
                  ? isDark
                    ? 'bg-gradient-to-r from-purple-600/90 to-cyan-600/90 text-[#ffffff] border-purple-400/40 shadow-glow-purple'
                    : 'bg-[#0f5257] text-[#ffffff] border-[#0f5257] shadow-sm'
                  : isDark
                    ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                    : 'bg-[#fbf5e6] border-[#705634]/20 text-[#4e4234] hover:bg-[#f2e8d0]'
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => setActiveTab(kpi.tab)}
                  className={adminCardClass(
                    isDark,
                    'p-5 text-left hover:translate-y-[-2px] transition-all group'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className={cn('w-10 h-10 rounded-xl border flex items-center justify-center', kpi.accent)}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="mt-4">
                    <div className="text-2xl sm:text-3xl font-black">{kpi.value}</div>
                    <div className="text-xs font-bold mt-0.5">{kpi.label}</div>
                    <div className="text-[11px] opacity-70 mt-1">{kpi.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Admin Capabilities & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#9a3412]" />
                <h2 className="font-serif text-base font-bold text-[#1f1912]">Quick Content Actions</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    title: 'Add Hindi Tense Sentences',
                    desc: 'Add Hindi -> English sentences for any of the 12 tenses.',
                    tab: 'tenses' as AdminTabId,
                  },
                  {
                    title: 'Add Vocabulary Word',
                    desc: 'English + Hindi meaning, IPA, examples & synonyms.',
                    tab: 'vocabulary' as AdminTabId,
                  },
                  {
                    title: 'Create Vocab / Modal Module',
                    desc: 'Add custom chapters or new modal grammar lessons.',
                    tab: 'modules' as AdminTabId,
                  },
                  {
                    title: 'Publish Bilingual Story',
                    desc: 'Multi-paragraph reading story + comprehension quiz.',
                    tab: 'stories' as AdminTabId,
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveTab(item.tab)}
                    className={adminSubCardClass(
                      isDark,
                      'p-4 text-left hover:border-cyan-400/40 transition-colors space-y-1'
                    )}
                  >
                    <div className="font-extrabold text-sm flex items-center justify-between">
                      <span>{item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </div>
                    <p className="text-xs opacity-75">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#0f5257]" />
                <h2 className="font-serif text-base font-bold text-[#1f1912]">System & Learner Snapshot</h2>
              </div>

              <div className="space-y-3">
                <div className={adminSubCardClass(isDark, 'p-3.5 flex items-center justify-between')}>
                  <div className="flex items-center gap-2.5">
                    <Target className="w-4 h-4 text-emerald-700" />
                    <div>
                      <div className="text-xs font-bold">Daily Target</div>
                      <div className="text-[11px] opacity-70">
                        {user?.goal.dailyWordsTarget ?? 10} words/day · {user?.goal.dailyMinutesTarget ?? 20} mins/day
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={adminSecondaryBtnClass(isDark, 'py-1.5 px-3 text-[11px]')}
                  >
                    Edit Goals
                  </button>
                </div>

                <div className={adminSubCardClass(isDark, 'p-3.5 space-y-1')}>
                  <div className="text-xs font-bold">Admin Notice</div>
                  <p className="text-xs opacity-75">
                    {cms.announcement || 'No active notice set. Add one in Settings & Backup.'}
                  </p>
                </div>

                <div className={adminSubCardClass(isDark, 'p-3.5 flex items-center justify-between')}>
                  <div>
                    <div className="text-xs font-bold">JSON Backup & Restore</div>
                    <div className="text-[11px] opacity-70">
                      Export custom words, modules, stories & dialogues anytime.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={adminSecondaryBtnClass(isDark, 'py-1.5 px-3 text-[11px]')}
                  >
                    Open Backup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tenses' && <AdminTensesTab />}
      {activeTab === 'bulk' && <AdminBulkImportTab />}
      {activeTab === 'vocabulary' && <AdminVocabTab />}
      {activeTab === 'modules' && <AdminModulesTab />}
      {activeTab === 'stories' && <AdminStoriesTab />}
      {activeTab === 'conversations' && <AdminConversationsTab />}
      {activeTab === 'settings' && <AdminSettingsTab />}
    </div>
  );
};

export default AdminPage;

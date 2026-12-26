import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  BarChart3,
  ClipboardCheck,
  ShieldCheck,
  Mic,
  X,
  Flame,
} from 'lucide-react';
import { MAIN_NAV_ITEMS, NavItem } from '../../config/navigation';
import { APP_NAME, APP_TAGLINE } from '../../config/constants';
import { useAuth } from '../../context/AuthContext';

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  BarChart3,
  ClipboardCheck,
  ShieldCheck,
  Mic,
};

const NAV_ACCENTS: Record<string, { activeBg: string; dot: string; badge: string }> = {
  vocabulary: {
    activeBg: 'bg-gradient-to-r from-orange-600/90 to-red-600/90 text-white shadow-glow-orange border-orange-400/40',
    dot: 'bg-orange-400',
    badge: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  },
  reading: {
    activeBg: 'bg-gradient-to-r from-emerald-600/90 to-cyan-600/90 text-white shadow-glow-emerald border-emerald-400/40',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  tenses: {
    activeBg: 'bg-gradient-to-r from-cyan-600/90 to-purple-600/90 text-white shadow-glow-aqua border-cyan-400/40',
    dot: 'bg-cyan-400',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  },
  modals: {
    activeBg: 'bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 text-white shadow-glow-purple border-purple-400/40',
    dot: 'bg-purple-400',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
  conversion: {
    activeBg: 'bg-gradient-to-r from-red-700/90 to-orange-600/90 text-white shadow-glow-red border-red-400/40',
    dot: 'bg-red-400',
    badge: 'bg-red-500/20 text-red-300 border-red-500/30',
  },
  'tongue-twisters': {
    activeBg: 'bg-gradient-to-r from-amber-600/90 to-rose-600/90 text-white shadow-glow-orange border-amber-400/40',
    dot: 'bg-amber-400',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  },
  translator: {
    activeBg: 'bg-gradient-to-r from-cyan-600/90 to-teal-600/90 text-white shadow-glow-aqua border-cyan-400/40',
    dot: 'bg-cyan-400',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  },
  progress: {
    activeBg: 'bg-gradient-to-r from-cyan-600/90 to-emerald-600/90 text-white shadow-glow-aqua border-cyan-400/40',
    dot: 'bg-cyan-400',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  },
  'weekly-test': {
    activeBg: 'bg-gradient-to-r from-purple-600/90 to-orange-500/90 text-white shadow-glow-purple border-purple-400/40',
    dot: 'bg-purple-400',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
  admin: {
    activeBg: 'bg-gradient-to-r from-purple-600/90 to-cyan-600/90 text-white shadow-glow-purple border-purple-400/40',
    dot: 'bg-purple-400',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[var(--app-surface)]/95 backdrop-blur-2xl border-r border-[var(--app-border)] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-6 border-b border-[var(--app-border)]">
          <NavLink to="/" onClick={onClose} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 via-orange-500 via-emerald-400 via-cyan-400 to-purple-500 p-[2px] shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[var(--app-bg)] rounded-[14px] flex items-center justify-center">
                <span className="text-xl font-black bg-gradient-to-r from-orange-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  E
                </span>
              </div>
            </div>
            <div>
              <div className="font-black text-lg tracking-tight text-white flex items-center gap-1.5">
                {APP_NAME}
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              </div>
              <div className="text-[11px] text-slate-400 font-medium tracking-tight">
                {APP_TAGLINE}
              </div>
            </div>
          </NavLink>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {[
            { key: 'sequence', title: 'English Book' },
            { key: 'evaluate', title: 'Track & Test' },
            { key: 'system', title: 'Manage & Admin' },
          ].map((section) => {
            const items = MAIN_NAV_ITEMS.filter((i) => i.group === section.key);
            if (items.length === 0) return null;
            return (
              <div key={section.key}>
                <div className="px-3 mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  {section.title}
                </div>
                <div className="space-y-2">
                  {items.map((item: NavItem) => {
                    const Icon = ICON_MAP[item.iconName] || BookOpen;
                    const accent = NAV_ACCENTS[item.id] ?? NAV_ACCENTS.modals;

                    return (
                      <NavLink
                        key={item.id}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-3 rounded-2xl text-sm transition-all duration-200 border group ${
                            isActive
                              ? `${accent.activeBg} font-bold`
                              : 'border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white font-medium'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <div className="flex items-center gap-3 min-w-0">
                              <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                              <span className="truncate">{item.label}</span>
                            </div>
                            {item.badge ? (
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider shrink-0 border ${
                                  isActive
                                    ? 'bg-white/20 text-white border-white/30'
                                    : accent.badge
                                }`}
                              >
                                {item.badge}
                              </span>
                            ) : (
                              <span
                                className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                                  isActive ? 'bg-white' : `${accent.dot} opacity-40 group-hover:opacity-100`
                                }`}
                              />
                            )}
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {user && (
          <div className="p-4 m-3 rounded-2xl bg-white/[0.04] border border-[var(--app-border)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-9 h-9 rounded-full object-cover border border-purple-400/40 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-cyan-300/80 font-semibold">
                    Level {user.stats.currentLevel} • {user.stats.cefrLevel}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-[11px] font-extrabold shrink-0">
                <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />
                {user.streak.currentStreak}d
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

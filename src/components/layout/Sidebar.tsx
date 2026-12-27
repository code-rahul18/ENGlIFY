import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  ClipboardCheck,
  ShieldCheck,
  Mic,
  X,
  Flame,
} from 'lucide-react';
import { MAIN_NAV_ITEMS, NavItem } from '../../config/navigation';
import { APP_NAME } from '../../config/constants';
import { useAuth } from '../../context/AuthContext';

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  ClipboardCheck,
  ShieldCheck,
  Mic,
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
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[var(--app-surface)] border-r border-[var(--app-border)] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-[var(--app-border)]">
          <NavLink to="/" onClick={onClose} className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[var(--book-accent)] text-[var(--book-accent-ink)] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-lg font-black">E</span>
            </div>
            <div className="font-black text-lg tracking-tight text-[var(--app-text)]">
              {APP_NAME}
            </div>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[var(--app-muted)] hover:text-[var(--app-text)] hover:bg-[var(--book-surface)] lg:hidden"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-5">
          {[
            { key: 'sequence', title: 'Learning' },
            { key: 'evaluate', title: 'Practice Test' },
            { key: 'system', title: 'Manage' },
          ].map((section) => {
            const items = MAIN_NAV_ITEMS.filter((i) => i.group === section.key);
            if (items.length === 0) return null;
            return (
              <div key={section.key}>
                <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-widest text-[var(--app-muted)]">
                  {section.title}
                </div>
                <div className="space-y-1.5">
                  {items.map((item: NavItem) => {
                    const Icon = ICON_MAP[item.iconName] || BookOpen;

                    return (
                      <NavLink
                        key={item.id}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all duration-200 border group ${
                            isActive
                              ? 'animate-active-pill bg-[var(--book-accent)] text-[var(--book-accent-ink)] border-[var(--book-accent-border)] font-bold shadow-md'
                              : 'border-transparent text-[var(--app-muted)] hover:bg-[var(--book-surface)] hover:text-[var(--app-text)] font-medium'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <div className="flex items-center gap-3 min-w-0">
                              <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
                              <span className="truncate">{item.label}</span>
                            </div>
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                                isActive
                                  ? 'bg-current opacity-95'
                                  : 'bg-[var(--book-accent)] opacity-0 group-hover:opacity-60'
                              }`}
                            />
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
          <div className="p-3.5 m-3 rounded-2xl bg-[var(--app-card-strong)] border border-[var(--app-border)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-[var(--app-border)] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--app-text)] truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-[var(--app-muted)] font-semibold">
                    Level {user.stats.currentLevel} · {user.stats.cefrLevel}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--book-accent-soft)] border border-[var(--book-accent-border)] text-[var(--book-accent-text)] text-[11px] font-bold shrink-0">
                <Flame className="w-3 h-3" />
                {user.streak.currentStreak}d
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

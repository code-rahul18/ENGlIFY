import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Flame, Sparkles, Palette, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSmartWord } from '../../context/SmartWordContext';
import { APP_THEMES, useTheme } from '../../context/ThemeContext';

interface HeaderProps {
  onMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { user } = useAuth();
  const { inspectWord } = useSmartWord();
  const { activeThemeId, setTheme } = useTheme();
  const [quickQuery, setQuickQuery] = useState('');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickQuery.trim()) {
      inspectWord(quickQuery.trim());
      setQuickQuery('');
    }
  };

  const currentTheme = APP_THEMES.find((t) => t.id === activeThemeId) ?? APP_THEMES[0];

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--app-surface)]/85 backdrop-blur-xl border-b border-[var(--app-border)] flex items-center justify-between px-4 sm:px-8 lg:px-12 gap-3">
      {/* Left: Mobile Menu & Quick Word Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onMenuToggle}
          className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 lg:hidden hover:bg-white/10 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Search any English word..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400/60 transition-all"
          />
        </form>
      </div>

      {/* Right: Streak, Theme Picker & Smart Word */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {user && (
          <div
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-extrabold"
            title="Daily Streak"
          >
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400 animate-flame" />
            <span>{user.streak.currentStreak}d</span>
          </div>
        )}

        {/* Multi-Theme Switcher */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setThemeMenuOpen((o) => !o)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white transition-all"
            title="Change Reading Theme"
          >
            <span
              className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
              style={{ backgroundColor: currentTheme.accent }}
            />
            <Palette className="w-3.5 h-3.5 text-purple-300 hidden sm:block" />
            <span className="hidden md:inline">{currentTheme.label}</span>
          </button>

          {themeMenuOpen && (
            <div className="animate-pop-in absolute right-0 mt-2 w-64 rounded-2xl bg-[var(--app-card-strong)] border border-[var(--app-border)] shadow-2xl p-2 z-50 space-y-1">
              <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--app-muted)]">
                Choose Reading Theme
              </div>
              {APP_THEMES.map((t) => {
                const selected = t.id === activeThemeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTheme(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                      selected
                        ? 'bg-[var(--book-accent-soft)] text-[var(--app-text)] font-bold border border-[var(--book-accent-border)]'
                        : 'text-[var(--app-muted)] hover:bg-[var(--app-card)] hover:text-[var(--app-text)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-5 h-5 rounded-lg border border-white/25 shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: t.swatch }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: t.accent }}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{t.label}</div>
                        <div className="text-[10px] text-[var(--app-muted)] font-hindi truncate">
                          {t.hindiLabel}
                        </div>
                      </div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-emerald-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (quickQuery.trim()) {
              inspectWord(quickQuery.trim());
              setQuickQuery('');
            } else {
              inspectWord('resilient');
            }
          }}
          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-red-600 to-orange-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg hover:brightness-110 transition-all active:scale-95"
          title="Instant Smart Word Lookup"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Smart Word</span>
        </button>
      </div>
    </header>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Search, Sparkles, Palette, Check, HelpCircle } from 'lucide-react';
import { useSmartWord } from '../../context/SmartWordContext';
import { APP_THEMES, useTheme } from '../../context/ThemeContext';
import { MAIN_NAV_ITEMS } from '../../config/navigation';
import { getTenseById } from '../../data/tensesData';
import { openQuickGuide } from '../../utils/dailyProgress';

interface HeaderProps {
  onMenuToggle: () => void;
}

function getCurrentPageLabel(pathname: string): string {
  if (pathname.startsWith('/tenses/')) {
    const id = pathname.replace('/tenses/', '').split('/')[0];
    const tense = getTenseById(id);
    return tense ? `Tenses · ${tense.name}` : 'Tenses & Grammar';
  }
  if (pathname.startsWith('/reading/')) {
    return 'Reading Story';
  }
  if (pathname === '/conversations') {
    return 'Conversations';
  }
  const match = MAIN_NAV_ITEMS.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
  );
  return match?.label ?? 'Vocabulary Hub';
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { pathname } = useLocation();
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
  const currentPageLabel = getCurrentPageLabel(pathname);

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--app-surface)]/95 backdrop-blur-md border-b border-[var(--app-border)] flex items-center justify-between px-4 sm:px-8 lg:px-10 gap-3">
      {/* Left: Mobile Menu, Active Page Pill & Quick Word Search */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <button
          type="button"
          onClick={onMenuToggle}
          className="p-2.5 rounded-xl bg-[var(--app-card-strong)] border border-[var(--app-border)] text-[var(--app-text)] lg:hidden hover:bg-[var(--book-surface)] transition-colors shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Clear Active Page Pill (never miss which page you are on) */}
        <div
          key={pathname}
          className="animate-active-pill hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[var(--book-accent)] text-[var(--book-accent-ink)] text-xs font-bold shadow-sm shrink-0"
          title="Current Page"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-85" />
          <span className="truncate max-w-[190px]">{currentPageLabel}</span>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xs sm:max-w-sm">
          <Search className="w-4 h-4 text-[var(--app-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Search any English word..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--app-card-strong)] border border-[var(--app-border)] text-sm text-[var(--app-text)] placeholder:text-[var(--app-muted)] focus:outline-none focus:border-[var(--book-accent)] transition-colors"
          />
        </form>
      </div>

      {/* Right: Guide, Theme Picker & Smart Word */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={openQuickGuide}
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-[var(--app-card-strong)] hover:bg-[var(--book-surface)] border border-[var(--app-border)] text-xs font-bold text-[var(--app-text)] transition-colors"
          title="How to Start Guide"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[var(--book-accent-text)]" />
          <span className="hidden sm:inline">Guide</span>
        </button>

        {/* Theme Switcher */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setThemeMenuOpen((o) => !o)}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl bg-[var(--app-card-strong)] hover:bg-[var(--book-surface)] border border-[var(--app-border)] text-xs font-bold text-[var(--app-text)] transition-colors"
            title="Change Reading Theme"
          >
            <span
              className="w-3.5 h-3.5 rounded-full border border-[var(--app-border)] shrink-0"
              style={{ backgroundColor: currentTheme.accent }}
            />
            <Palette className="w-3.5 h-3.5 text-[var(--app-muted)] hidden sm:block" />
            <span className="text-[11px] sm:text-xs truncate max-w-[78px] sm:max-w-none">
              {currentTheme.label}
            </span>
          </button>

          {themeMenuOpen && (
            <div className="animate-pop-in absolute right-0 mt-2 w-60 rounded-2xl bg-[var(--app-card-strong)] border border-[var(--app-border)] shadow-xl p-2 z-50 space-y-1">
              <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--app-muted)]">
                Reading Theme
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
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                      selected
                        ? 'bg-[var(--book-accent-soft)] text-[var(--app-text)] font-bold border border-[var(--book-accent-border)]'
                        : 'text-[var(--app-muted)] hover:bg-[var(--book-surface)] hover:text-[var(--app-text)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-5 h-5 rounded-lg border border-[var(--app-border)] shrink-0 flex items-center justify-center"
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
                    {selected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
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
          className="px-3.5 py-2 rounded-xl bg-[var(--book-accent)] hover:bg-[var(--book-accent-hover)] text-[var(--book-accent-ink)] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
          title="Instant Smart Word Lookup"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Smart Word</span>
        </button>
      </div>
    </header>
  );
};

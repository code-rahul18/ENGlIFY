import { cn } from '../../utils/cn';

/**
 * Shared theme-aware styling for Admin Studio & CMS forms:
 * - Paper Book theme (isDark === false): Maplitho cream paper & terracotta ink
 * - Dark themes (isDark === true): follows active theme's CSS design tokens
 */
export function adminCardClass(isDark: boolean, extra?: string) {
  return cn(
    'rounded-2xl border transition-colors shadow-sm',
    isDark
      ? 'bg-[var(--book-surface)] border-[var(--book-border)] text-[var(--book-ink)]'
      : 'bg-[#fbf5e6] border-[#705634]/25 text-[#1f1912]',
    extra
  );
}

export function adminSubCardClass(isDark: boolean, extra?: string) {
  return cn(
    'rounded-xl border transition-colors',
    isDark
      ? 'bg-[var(--book-surface-alt)] border-[var(--book-border)] text-[var(--book-ink)]'
      : 'bg-[#f2e8d0]/75 border-[#705634]/20 text-[#1f1912]',
    extra
  );
}

export function adminInputClass(isDark: boolean, extra?: string) {
  return cn(
    'w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-none',
    isDark
      ? 'bg-[var(--book-bg)] border-[var(--book-border-strong)] text-[var(--book-ink)] placeholder:text-[var(--book-muted)] focus:border-[var(--book-accent)]'
      : 'bg-[#fffdf7] border-[#cbb793] text-[#1f1912] placeholder:text-[#7a6b58] focus:border-[#9a3412]',
    extra
  );
}

export function adminLabelClass(isDark: boolean) {
  return cn(
    'block text-[11px] font-extrabold uppercase tracking-wider mb-1.5',
    isDark ? 'text-[var(--book-muted)]' : 'text-[#5c4e3d]'
  );
}

export function adminPrimaryBtnClass(isDark: boolean, extra?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition-all active:scale-95 disabled:opacity-50 shadow-sm',
    isDark
      ? 'bg-[var(--book-accent)] text-[var(--book-accent-ink)] border-[var(--book-accent-border)] hover:bg-[var(--book-accent-hover)]'
      : 'bg-[#9a3412] text-[#fbf5e6] border-[#7c2d12] hover:bg-[#7c2d12]',
    extra
  );
}

export function adminSecondaryBtnClass(isDark: boolean, extra?: string) {
  return cn(
    'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95',
    isDark
      ? 'bg-[var(--book-bg)] border-[var(--book-border-strong)] text-[var(--book-ink)] hover:bg-[var(--book-surface-hover)]'
      : 'bg-[#f2e8d0] border-[#cbb793] text-[#29221a] hover:bg-[#e6dac2]',
    extra
  );
}

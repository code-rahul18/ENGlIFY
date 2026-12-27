import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface TopTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  done?: boolean;
  tone?: 'accent' | 'teal';
}

interface TopTabBarProps {
  items: TopTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  maxWidthClass?: string;
  wrap?: boolean;
  className?: string;
}

/**
 * Unified top pill navigation bar used across pages.
 * Automatically scrolls the active tab into center view and applies a subtle zoom-pop highlight
 * so the active page or section is always immediately clear without neon colors.
 */
export const TopTabBar: React.FC<TopTabBarProps> = ({
  items,
  activeId,
  onChange,
  maxWidthClass = 'max-w-5xl',
  wrap = false,
  className,
}) => {
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeEl = buttonRefs.current[activeId];
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeId]);

  return (
    <div className={cn(maxWidthClass, 'mx-auto w-full', className)}>
      <div
        role="tablist"
        className={cn(
          'inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--app-card-strong)] border border-[var(--app-border)] shadow-sm max-w-full',
          wrap ? 'flex-wrap' : 'overflow-x-auto scrollbar-hide flex-nowrap w-full sm:w-auto',
        )}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          const isTeal = item.tone === 'teal';

          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 shrink-0',
                isActive
                  ? cn(
                      'animate-active-pill shadow-md ring-1',
                      isTeal
                        ? 'bg-[var(--book-teal)] text-[#fbf5e6] ring-[var(--book-teal-border)]'
                        : 'bg-[var(--book-accent)] text-[var(--book-accent-ink)] ring-[var(--book-accent-border)]',
                    )
                  : item.done
                  ? 'bg-[var(--book-teal-soft)] text-[var(--book-teal-text)] hover:scale-[1.02]'
                  : 'text-[var(--app-muted)] hover:text-[var(--app-text)] hover:bg-[var(--book-surface)] hover:scale-[1.02]',
              )}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    'text-[11px] font-bold',
                    isActive ? 'opacity-95' : 'opacity-75',
                  )}
                >
                  ({item.badge})
                </span>
              )}
              {item.done && !isActive && (
                <Check className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

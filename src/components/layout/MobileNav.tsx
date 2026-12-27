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
} from 'lucide-react';
import { MOBILE_DOCK_ITEMS } from '../../config/navigation';

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  ClipboardCheck,
};

export const MobileNav: React.FC = () => {
  return (
    <nav className="fixed bottom-3 inset-x-3 z-30 bg-[var(--app-surface)]/95 backdrop-blur-md border border-[var(--app-border)] rounded-2xl lg:hidden py-1.5 px-2 shadow-lg">
      <div className="flex items-center justify-around gap-1">
        {MOBILE_DOCK_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.iconName] || BookOpen;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2 px-2 rounded-xl border transition-all duration-200 flex-1 min-w-0 ${
                  isActive
                    ? 'animate-active-pill bg-[var(--book-accent)] text-[var(--book-accent-ink)] border-[var(--book-accent-border)] font-bold shadow-sm'
                    : 'border-transparent text-[var(--app-muted)] font-medium hover:text-[var(--app-text)]'
                }`
              }
            >
              <Icon className="w-4 h-4 mb-0.5 shrink-0" />
              <span className="text-[10px] tracking-tight truncate w-full text-center">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Library, GraduationCap, Layers, MessageCircle, Languages, BarChart3 } from 'lucide-react';
import { MOBILE_DOCK_ITEMS } from '../../config/navigation';

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Library,
  GraduationCap,
  Layers,
  MessageCircle,
  Languages,
  BarChart3,
};

const ACTIVE_COLOR_MAP: Record<string, string> = {
  vocabulary: 'text-orange-400 bg-orange-500/15 border-orange-500/30',
  reading: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
  tenses: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
  modals: 'text-purple-400 bg-purple-500/15 border-purple-500/30',
  conversion: 'text-red-400 bg-red-500/15 border-red-500/30',
  translator: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
  progress: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
};

export const MobileNav: React.FC = () => {
  return (
    <nav className="fixed bottom-3 inset-x-3 z-30 bg-[var(--app-surface)]/92 backdrop-blur-2xl border border-[var(--app-border)] rounded-2xl lg:hidden py-1.5 px-2 shadow-2xl">
      <div className="flex items-center justify-around gap-1">
        {MOBILE_DOCK_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.iconName] || BookOpen;
          const activeColor = ACTIVE_COLOR_MAP[item.id] ?? 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30';

          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2 px-2.5 rounded-xl border transition-all duration-200 flex-1 ${
                  isActive
                    ? `${activeColor} font-bold scale-[1.03]`
                    : 'border-transparent text-slate-400 font-medium hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] tracking-tight truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

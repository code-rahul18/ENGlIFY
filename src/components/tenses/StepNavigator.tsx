import React from 'react';
import { Check } from 'lucide-react';
import { LearningSection, SECTION_ORDER, SECTION_LABELS } from '../../types/tenses.types';

interface StepNavigatorProps {
  currentSection: LearningSection;
  completedSections: LearningSection[];
  onSelectSection: (section: LearningSection) => void;
  variant?: 'sidebar' | 'tabs';
}

const SECTION_ICONS: Record<LearningSection, string> = {
  introduction: '📖',
  formula: '🔣',
  examples: '💡',
  sentences: '✍️',
  practice: '✏️',
  test: '🎯',
  mistakes: '🔁',
  revision: '⚡',
};

export const StepNavigator: React.FC<StepNavigatorProps> = ({
  currentSection,
  completedSections,
  onSelectSection,
  variant = 'sidebar',
}) => {
  const isCompleted = (s: LearningSection) => completedSections.includes(s);
  const isCurrent = (s: LearningSection) => s === currentSection;

  if (variant === 'tabs') {
    return (
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
        {SECTION_ORDER.map((section) => (
          <button
            key={section}
            onClick={() => onSelectSection(section)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
              isCurrent(section)
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                : isCompleted(section)
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/25'
                : 'text-white/50 hover:text-white hover:bg-white/8 bg-white/5'
            }`}
          >
            <span>{SECTION_ICONS[section]}</span>
            <span>{SECTION_LABELS[section]}</span>
            {isCompleted(section) && !isCurrent(section) && (
              <Check className="w-3 h-3 text-emerald-400" />
            )}
          </button>
        ))}
      </div>
    );
  }

  // Sidebar variant
  return (
    <nav className="space-y-1">
      {SECTION_ORDER.map((section, idx) => {
        const done = isCompleted(section);
        const active = isCurrent(section);
        // Sections are always accessible (not locked) – user can skip around
        return (
          <button
            key={section}
            onClick={() => onSelectSection(section)}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
              active
                ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_8px_24px_-4px_rgba(99,102,241,0.55)] translate-x-1'
                : done
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20'
                : 'text-white/55 hover:text-white hover:bg-white/8 hover:translate-x-0.5'
            }`}
          >
            {/* Step Number / Check */}
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                active
                  ? 'bg-white/20 text-white'
                  : done
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-white/8 text-white/40'
              }`}
            >
              {done && !active ? <Check className="w-3.5 h-3.5" /> : idx + 1}
            </span>

            <span className="text-left leading-tight">{SECTION_LABELS[section]}</span>

            {/* Icon */}
            <span className="ml-auto text-base opacity-70">{SECTION_ICONS[section]}</span>
          </button>
        );
      })}
    </nav>
  );
};

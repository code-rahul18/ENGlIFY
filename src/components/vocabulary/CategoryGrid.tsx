import React from 'react';
import { VocabCategory } from '../../types/vocabulary.types';
import {
  Sun, Briefcase, Monitor, Code2, MessageSquare, UserCheck, Plane,
  ShoppingCart, ChefHat, Heart, GraduationCap, Users, Handshake, Smile,
  Brain, Gamepad2, TrendingUp, Lightbulb, Landmark, Home, MapPin,
  ShieldAlert, Leaf, Newspaper, Award, Zap, Sparkles, ArrowRight,
  LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Sun, Briefcase, Monitor, Code2, MessageSquare, UserCheck, Plane,
  ShoppingCart, ChefHat, Heart, GraduationCap, Users, Handshake, Smile,
  Brain, Gamepad2, TrendingUp, Lightbulb, Landmark, Home, MapPin,
  ShieldAlert, Leaf, Newspaper, Award, Zap, Sparkles,
  Presentation: MessageSquare,
};

/**
 * Maps category colors onto our 5 signature dark Fluid UI accents:
 * Dark Red, Orange, Green, Aqua, Purple
 */
const COLOR_MAP: Record<string, { bg: string; icon: string; ring: string; badge: string; border: string; glow: string }> = {
  red:     { bg: 'bg-red-600/20',     icon: 'text-red-400',     ring: 'stroke-red-400',     badge: 'bg-red-500/20 text-red-200 border-red-400/30',       border: 'hover:border-red-400/50',     glow: 'hover:shadow-glow-red' },
  rose:    { bg: 'bg-red-600/20',     icon: 'text-red-400',     ring: 'stroke-red-400',     badge: 'bg-red-500/20 text-red-200 border-red-400/30',       border: 'hover:border-red-400/50',     glow: 'hover:shadow-glow-red' },
  orange:  { bg: 'bg-orange-500/20',  icon: 'text-orange-400',  ring: 'stroke-orange-400',  badge: 'bg-orange-500/20 text-orange-200 border-orange-400/30', border: 'hover:border-orange-400/50',  glow: 'hover:shadow-glow-orange' },
  amber:   { bg: 'bg-orange-500/20',  icon: 'text-orange-400',  ring: 'stroke-orange-400',  badge: 'bg-orange-500/20 text-orange-200 border-orange-400/30', border: 'hover:border-orange-400/50',  glow: 'hover:shadow-glow-orange' },
  yellow:  { bg: 'bg-orange-500/20',  icon: 'text-orange-400',  ring: 'stroke-orange-400',  badge: 'bg-orange-500/20 text-orange-200 border-orange-400/30', border: 'hover:border-orange-400/50',  glow: 'hover:shadow-glow-orange' },
  green:   { bg: 'bg-emerald-500/20', icon: 'text-emerald-400', ring: 'stroke-emerald-400', badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30', border: 'hover:border-emerald-400/50', glow: 'hover:shadow-glow-emerald' },
  emerald: { bg: 'bg-emerald-500/20', icon: 'text-emerald-400', ring: 'stroke-emerald-400', badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30', border: 'hover:border-emerald-400/50', glow: 'hover:shadow-glow-emerald' },
  lime:    { bg: 'bg-emerald-500/20', icon: 'text-emerald-400', ring: 'stroke-emerald-400', badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30', border: 'hover:border-emerald-400/50', glow: 'hover:shadow-glow-emerald' },
  cyan:    { bg: 'bg-cyan-500/20',    icon: 'text-cyan-400',    ring: 'stroke-cyan-400',    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',    border: 'hover:border-cyan-400/50',    glow: 'hover:shadow-glow-aqua' },
  teal:    { bg: 'bg-cyan-500/20',    icon: 'text-cyan-400',    ring: 'stroke-cyan-400',    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',    border: 'hover:border-cyan-400/50',    glow: 'hover:shadow-glow-aqua' },
  sky:     { bg: 'bg-cyan-500/20',    icon: 'text-cyan-400',    ring: 'stroke-cyan-400',    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',    border: 'hover:border-cyan-400/50',    glow: 'hover:shadow-glow-aqua' },
  blue:    { bg: 'bg-cyan-500/20',    icon: 'text-cyan-400',    ring: 'stroke-cyan-400',    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',    border: 'hover:border-cyan-400/50',    glow: 'hover:shadow-glow-aqua' },
  indigo:  { bg: 'bg-purple-500/20',  icon: 'text-purple-400',  ring: 'stroke-purple-400',  badge: 'bg-purple-500/20 text-purple-200 border-purple-400/30', border: 'hover:border-purple-400/50',  glow: 'hover:shadow-glow-purple' },
  violet:  { bg: 'bg-purple-500/20',  icon: 'text-purple-400',  ring: 'stroke-purple-400',  badge: 'bg-purple-500/20 text-purple-200 border-purple-400/30', border: 'hover:border-purple-400/50',  glow: 'hover:shadow-glow-purple' },
  purple:  { bg: 'bg-purple-500/20',  icon: 'text-purple-400',  ring: 'stroke-purple-400',  badge: 'bg-purple-500/20 text-purple-200 border-purple-400/30', border: 'hover:border-purple-400/50',  glow: 'hover:shadow-glow-purple' },
  pink:    { bg: 'bg-purple-500/20',  icon: 'text-purple-400',  ring: 'stroke-purple-400',  badge: 'bg-purple-500/20 text-purple-200 border-purple-400/30', border: 'hover:border-purple-400/50',  glow: 'hover:shadow-glow-purple' },
  slate:   { bg: 'bg-cyan-500/20',    icon: 'text-cyan-400',    ring: 'stroke-cyan-400',    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',    border: 'hover:border-cyan-400/50',    glow: 'hover:shadow-glow-aqua' },
};

interface CategoryGridProps {
  categories: VocabCategory[];
  onSelectCategory: (categoryId: string) => void;
}

function ProgressRing({ percentage, color }: { percentage: number; color: string }) {
  const r = 20;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percentage / 100) * circumference;
  const colors = COLOR_MAP[color] || COLOR_MAP.cyan;

  return (
    <svg width="50" height="50" className="rotate-[-90deg] shrink-0">
      <circle cx="25" cy="25" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
      <circle
        cx="25" cy="25" r={r}
        fill="none"
        strokeWidth="4"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className={`transition-all duration-700 ${colors.ring}`}
      />
      <text
        x="25" y="29"
        textAnchor="middle"
        className="fill-white text-[10px] font-extrabold"
        style={{ transform: 'rotate(90deg)', transformOrigin: '25px 25px', fontSize: '10px' }}
      >
        {percentage}%
      </text>
    </svg>
  );
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, onSelectCategory }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {categories.map((cat, idx) => {
        const Icon = ICON_MAP[cat.iconName] || Brain;
        const colors = COLOR_MAP[cat.color] || COLOR_MAP.cyan;
        const pct = cat.totalWords > 0 ? Math.round((cat.learnedWords / cat.totalWords) * 100) : 0;

        return (
          <div
            key={cat.id}
            style={{ animationDelay: `${Math.min(idx * 35, 320)}ms` }}
            className={`animate-fade-up fluid-card group p-6 cursor-pointer flex flex-col justify-between gap-5 ${colors.border} ${colors.glow}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {/* Top Row: Icon & Ring */}
            <div className="flex items-start justify-between gap-3">
              <div className={`w-12 h-12 rounded-2xl ${colors.bg} flex items-center justify-center shrink-0`}>
                <Icon size={22} className={colors.icon} />
              </div>
              <ProgressRing percentage={pct} color={cat.color} />
            </div>

            {/* Title & Clean 2-Line Description */}
            <div className="space-y-1.5">
              <h3 className="text-white font-extrabold text-base leading-snug">{cat.name}</h3>
              <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{cat.description}</p>
            </div>

            {/* Clean Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
              <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${colors.badge}`}>
                {cat.learnedWords}/{cat.totalWords} words
              </span>
              <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${colors.icon} group-hover:translate-x-1 transition-transform`}>
                Open <ArrowRight size={13} />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

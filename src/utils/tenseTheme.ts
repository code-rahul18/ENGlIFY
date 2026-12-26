export interface TenseColorTheme {
  cardBg: string;
  cardBorder: string;
  cardGlow: string;
  topAccent: string;
  orbBg: string;
  badge: string;
  formulaBg: string;
  formulaText: string;
  progressBar: string;
  ringColor: string;
  heroGlow: string;
  ctaText: string;
}

/**
 * 5-Color Dark Fluid Theme Mapping:
 * Dark Red (crimson/rose), Orange (amber), Green (emerald), Aqua (cyan), Purple (violet/brand)
 */
const TENSE_THEMES: Record<string, TenseColorTheme> = {
  brand: {
    cardBg: 'bg-gradient-to-br from-purple-600/[0.16] via-[#120d24]/85 to-[#080b14]/95',
    cardBorder: 'border-purple-500/25 hover:border-purple-400/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(168,85,247,0.42)]',
    topAccent: 'from-purple-400 via-fuchsia-400 to-cyan-400',
    orbBg: 'bg-purple-500/25',
    badge: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    formulaBg: 'bg-purple-950/45 border-purple-400/20',
    formulaText: 'text-purple-200',
    progressBar: 'from-purple-400 via-fuchsia-400 to-cyan-400',
    ringColor: 'text-purple-400',
    heroGlow: 'from-purple-700/30 via-fuchsia-700/15 to-transparent',
    ctaText: 'text-purple-300',
  },
  emerald: {
    cardBg: 'bg-gradient-to-br from-emerald-500/[0.16] via-[#091c18]/85 to-[#080b14]/95',
    cardBorder: 'border-emerald-500/25 hover:border-emerald-400/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(16,185,129,0.40)]',
    topAccent: 'from-emerald-400 via-green-400 to-cyan-400',
    orbBg: 'bg-emerald-500/25',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    formulaBg: 'bg-emerald-950/45 border-emerald-400/20',
    formulaText: 'text-emerald-200',
    progressBar: 'from-emerald-400 via-green-400 to-cyan-400',
    ringColor: 'text-emerald-400',
    heroGlow: 'from-emerald-600/30 via-green-700/15 to-transparent',
    ctaText: 'text-emerald-300',
  },
  amber: {
    cardBg: 'bg-gradient-to-br from-orange-500/[0.17] via-[#1f1208]/85 to-[#080b14]/95',
    cardBorder: 'border-orange-500/25 hover:border-orange-400/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(249,115,22,0.42)]',
    topAccent: 'from-orange-400 via-amber-400 to-red-400',
    orbBg: 'bg-orange-500/25',
    badge: 'bg-orange-500/20 text-orange-200 border-orange-400/35',
    formulaBg: 'bg-orange-950/45 border-orange-400/20',
    formulaText: 'text-orange-200',
    progressBar: 'from-orange-400 via-amber-400 to-red-400',
    ringColor: 'text-orange-400',
    heroGlow: 'from-orange-600/30 via-amber-700/15 to-transparent',
    ctaText: 'text-orange-300',
  },
  violet: {
    cardBg: 'bg-gradient-to-br from-purple-600/[0.17] via-[#170c26]/85 to-[#080b14]/95',
    cardBorder: 'border-purple-500/25 hover:border-purple-400/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(147,51,234,0.45)]',
    topAccent: 'from-purple-400 via-violet-400 to-orange-400',
    orbBg: 'bg-purple-500/25',
    badge: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    formulaBg: 'bg-purple-950/45 border-purple-400/20',
    formulaText: 'text-purple-200',
    progressBar: 'from-purple-400 via-violet-400 to-cyan-400',
    ringColor: 'text-purple-400',
    heroGlow: 'from-purple-700/30 via-violet-800/15 to-transparent',
    ctaText: 'text-purple-300',
  },
  rose: {
    cardBg: 'bg-gradient-to-br from-red-600/[0.18] via-[#220a0d]/85 to-[#080b14]/95',
    cardBorder: 'border-red-500/25 hover:border-red-400/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(220,38,38,0.44)]',
    topAccent: 'from-red-500 via-rose-400 to-orange-400',
    orbBg: 'bg-red-600/25',
    badge: 'bg-red-500/20 text-red-200 border-red-400/35',
    formulaBg: 'bg-red-950/45 border-red-400/20',
    formulaText: 'text-red-200',
    progressBar: 'from-red-500 via-rose-400 to-orange-400',
    ringColor: 'text-red-400',
    heroGlow: 'from-red-700/30 via-rose-800/15 to-transparent',
    ctaText: 'text-red-300',
  },
  cyan: {
    cardBg: 'bg-gradient-to-br from-cyan-500/[0.16] via-[#071b24]/85 to-[#080b14]/95',
    cardBorder: 'border-cyan-400/25 hover:border-cyan-300/60',
    cardGlow: 'hover:shadow-[0_18px_45px_-12px_rgba(34,211,238,0.40)]',
    topAccent: 'from-cyan-400 via-teal-400 to-emerald-400',
    orbBg: 'bg-cyan-500/25',
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    formulaBg: 'bg-cyan-950/45 border-cyan-400/20',
    formulaText: 'text-cyan-200',
    progressBar: 'from-cyan-400 via-teal-400 to-emerald-400',
    ringColor: 'text-cyan-400',
    heroGlow: 'from-cyan-600/30 via-teal-700/15 to-transparent',
    ctaText: 'text-cyan-300',
  },
};

export function getTenseTheme(colorKey: string): TenseColorTheme {
  return TENSE_THEMES[colorKey] ?? TENSE_THEMES.brand;
}

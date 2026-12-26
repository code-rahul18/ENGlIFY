import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'amber' | 'rose' | 'aqua' | 'slate' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const base = 'inline-flex items-center font-bold rounded-full border transition-colors';

  const variants = {
    primary: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    secondary: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    amber: 'bg-orange-500/20 text-orange-200 border-orange-400/35',
    rose: 'bg-red-600/20 text-red-200 border-red-400/35',
    aqua: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    slate: 'bg-white/10 text-slate-200 border-white/15',
    outline: 'bg-transparent text-slate-300 border-white/20',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};

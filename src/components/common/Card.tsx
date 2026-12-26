import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive' | 'glass' | 'fluid';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'default',
  ...props
}) => {
  const baseStyles = 'rounded-3xl transition-all duration-300 border';

  const variants = {
    default: 'bg-[#0B0F19]/90 border-white/10 shadow-soft',
    elevated: 'bg-gradient-to-br from-white/[0.06] to-[#0B0F19]/95 border-white/12 shadow-fluid backdrop-blur-xl',
    interactive: 'fluid-card cursor-pointer hover:border-cyan-400/40',
    glass: 'bg-white/[0.05] backdrop-blur-xl border-white/12 shadow-fluid',
    fluid: 'fluid-card',
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </div>
  );
};

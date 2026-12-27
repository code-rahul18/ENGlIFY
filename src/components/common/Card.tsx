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
    default: 'bg-[var(--app-card-strong)] border-[var(--app-border)] shadow-sm',
    elevated: 'bg-[var(--app-card-strong)] border-[var(--app-border)] shadow-sm',
    interactive: 'fluid-card cursor-pointer hover:border-[var(--book-accent-border)]',
    glass: 'bg-[var(--app-card)] backdrop-blur-md border-[var(--app-border)] shadow-sm',
    fluid: 'fluid-card',
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </div>
  );
};

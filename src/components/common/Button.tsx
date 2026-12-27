import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'aqua' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#06080F] disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.97]';

  const variants = {
    primary: 'bg-[var(--book-accent)] hover:bg-[var(--book-accent-hover)] text-[var(--book-accent-ink)] focus:ring-[var(--book-accent)] border border-[var(--book-accent-border)] shadow-sm',
    secondary: 'bg-emerald-700 hover:bg-emerald-800 text-white focus:ring-emerald-600 border border-emerald-700/40 shadow-sm',
    aqua: 'bg-[var(--book-teal)] hover:bg-[var(--book-teal-hover)] text-[#fbf5e6] focus:ring-[var(--book-teal)] border border-[var(--book-teal-border)] shadow-sm',
    orange: 'bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] focus:ring-amber-700 border border-[#7c2d12] shadow-sm',
    outline: 'border border-[var(--app-border)] bg-[var(--app-card-strong)] hover:bg-[var(--book-surface)] text-[var(--app-text)] focus:ring-[var(--app-border)]',
    ghost: 'bg-transparent hover:bg-[var(--book-surface)] text-[var(--app-muted)] hover:text-[var(--app-text)] focus:ring-[var(--app-border)]',
    danger: 'bg-red-700 hover:bg-red-800 text-white focus:ring-red-600 border border-red-700/40 shadow-sm',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : (
        leftIcon
      )}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
};

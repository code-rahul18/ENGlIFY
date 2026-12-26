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
    primary: 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white shadow-glow-purple focus:ring-purple-500 border border-purple-400/30',
    secondary: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white shadow-glow-emerald focus:ring-emerald-500 border border-emerald-400/30',
    aqua: 'bg-gradient-to-r from-cyan-500 to-teal-500 hover:brightness-110 text-slate-950 shadow-glow-aqua focus:ring-cyan-400 border border-cyan-300/40',
    orange: 'bg-gradient-to-r from-orange-500 to-red-600 hover:brightness-110 text-white shadow-glow-orange focus:ring-orange-500 border border-orange-400/30',
    outline: 'border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-slate-100 focus:ring-white/30',
    ghost: 'bg-transparent hover:bg-white/[0.08] text-slate-300 hover:text-white focus:ring-white/20',
    danger: 'bg-gradient-to-r from-red-700 to-rose-600 hover:brightness-110 text-white shadow-glow-red focus:ring-red-500 border border-red-400/30',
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

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTheme } from '../../context/ThemeContext';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className,
  bodyClassName,
  size = 'md',
}) => {
  const { isDark } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div
        className={cn(
          'relative w-full rounded-t-3xl sm:rounded-3xl overflow-hidden z-10 animate-pop-in border transition-colors',
          isDark
            ? 'bg-[var(--app-card-strong)] text-slate-100 border-white/15 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]'
            : 'bg-[#fbf5e6] text-[#1f1912] border-[#705634]/25 shadow-[0_28px_70px_-15px_rgba(60,40,15,0.35)]',
          sizes[size],
          className
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between px-5 sm:px-6 py-4 border-b',
            isDark
              ? 'border-white/10 bg-white/[0.03]'
              : 'border-[#705634]/15 bg-[#f2e8d0]/75'
          )}
        >
          <div className={cn('font-bold text-lg', isDark ? 'text-white' : 'text-[#1f1912]')}>
            {title}
          </div>
          <button
            onClick={onClose}
            className={cn(
              'p-2 rounded-xl transition-colors',
              isDark
                ? 'text-slate-400 hover:text-white hover:bg-white/10'
                : 'text-[#5c4e3d] hover:text-[#1f1912] hover:bg-[#705634]/10'
            )}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={cn('p-5 sm:p-6 max-h-[82vh] overflow-y-auto', bodyClassName)}>
          {children}
        </div>
      </div>
    </div>
  );
};

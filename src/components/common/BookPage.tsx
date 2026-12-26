import React from 'react';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

interface BookPageProps {
  chapterLabel?: string;
  runningBookTitle?: string;
  title: string;
  hindiTitle?: string;
  subtitle?: string;
  pageNumber?: number;
  totalPages?: number;
  onBack?: () => void;
  backLabel?: string;
  headerActions?: React.ReactNode;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  variant?: 'default' | 'maplitho';
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const BookPage: React.FC<BookPageProps> = ({
  chapterLabel,
  runningBookTitle,
  title,
  hindiTitle,
  subtitle,
  pageNumber,
  totalPages,
  onBack,
  backLabel = 'All Chapters',
  headerActions,
  onPrevPage,
  onNextPage,
  variant = 'default',
  maxWidthClass = 'max-w-4xl',
  children,
}) => {
  const isMaplitho = variant === 'maplitho';

  if (isMaplitho) {
    return (
      <div className={`${maxWidthClass} mx-auto space-y-5 animate-fade-up pr-2 sm:pr-3 pb-3 theme-book-scope`}>
        {/* Outer Desk Navigation Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--app-card)] hover:bg-white/10 border border-[var(--app-border)] text-xs sm:text-sm font-bold text-[var(--app-text)] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5 flex-wrap">
            {pageNumber !== undefined && totalPages !== undefined && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs font-bold text-[#4e4234] shadow-sm">
                <BookOpen className="w-3.5 h-3.5 text-[#9a3412]" />
                Page {pageNumber} of {totalPages}
              </span>
            )}
            {headerActions}
          </div>
        </div>

        {/* Open Maplitho Cream Bulk Paper Book Sheet */}
        <article className="maplitho-book-sheet px-6 py-7 sm:px-12 sm:py-10 lg:px-16 lg:py-12 space-y-7">
          {/* Running Book Header (like a real printed book) */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#705634]/20 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#7a6b58]">
            <span className="truncate">
              {runningBookTitle || 'Englify · Printed Book Edition'}
            </span>
            <span className="shrink-0 font-serif italic normal-case tracking-normal text-xs text-[#6e5d49]">
              {pageNumber !== undefined && totalPages !== undefined
                ? `Page ${pageNumber} / ${totalPages}`
                : chapterLabel || ''}
            </span>
          </div>

          {/* Book Chapter Title Block */}
          <header className="space-y-2.5 pb-6 border-b-2 border-double border-[#705634]/25">
            {chapterLabel && (
              <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a3412]">
                {chapterLabel}
              </div>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#1f1912] leading-snug">
              {title}
            </h1>
            {hindiTitle && (
              <p className="text-sm sm:text-base text-[#8c3b14] font-hindi font-semibold">
                {hindiTitle}
              </p>
            )}
            {subtitle && (
              <p className="text-sm text-[#5c4e3d] leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </header>

          {/* Book Page Body */}
          <div className="space-y-7 text-[#1f1912]">{children}</div>

          {/* Bottom Book Page Footer & Page Turner */}
          {(onPrevPage || onNextPage || (pageNumber !== undefined && totalPages !== undefined)) && (
            <footer className="pt-6 mt-6 border-t border-[#705634]/20 flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                disabled={!onPrevPage}
                onClick={onPrevPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] disabled:opacity-35 disabled:pointer-events-none border border-[#c5b08a] text-xs sm:text-sm font-bold text-[#2f261c] transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>

              {pageNumber !== undefined && totalPages !== undefined && (
                <span className="font-serif italic text-xs sm:text-sm font-semibold text-[#6e5d49]">
                  — {pageNumber} of {totalPages} —
                </span>
              )}

              <button
                type="button"
                disabled={!onNextPage}
                onClick={onNextPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] disabled:opacity-35 disabled:pointer-events-none text-xs sm:text-sm font-bold text-[#fbf5e6] shadow-sm transition-all"
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            </footer>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className={`${maxWidthClass} mx-auto space-y-6 animate-fade-up`}>
      {/* Top Book Navigation Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs sm:text-sm font-bold text-slate-200 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2.5 flex-wrap">
          {pageNumber !== undefined && totalPages !== undefined && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-bold text-slate-300">
              <BookOpen className="w-3.5 h-3.5 text-orange-400" />
              Page {pageNumber} of {totalPages}
            </span>
          )}
          {headerActions}
        </div>
      </div>

      {/* Open Book Page Canvas */}
      <article className="book-page-shell p-6 sm:p-10 lg:p-14 space-y-8">
        {/* Book Chapter Header */}
        <header className="space-y-3 pb-7 border-b border-white/10">
          {chapterLabel && (
            <div className="text-[11px] font-black uppercase tracking-[0.2em] text-orange-300">
              {chapterLabel}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
            {title}
          </h1>
          {hindiTitle && (
            <p className="text-sm sm:text-base text-orange-200/90 font-hindi font-semibold">
              {hindiTitle}
            </p>
          )}
          {subtitle && (
            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </header>

        {/* Book Content */}
        <div className="space-y-8 leading-[1.85]">{children}</div>

        {/* Bottom Page Turner */}
        {(onPrevPage || onNextPage || (pageNumber && totalPages)) && (
          <footer className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={!onPrevPage}
              onClick={onPrevPage}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-xs sm:text-sm font-bold text-slate-200 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Page
            </button>

            {pageNumber !== undefined && totalPages !== undefined && (
              <span className="text-xs font-bold text-slate-400">
                — {pageNumber} / {totalPages} —
              </span>
            )}

            <button
              type="button"
              disabled={!onNextPage}
              onClick={onNextPage}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-purple-600 hover:brightness-110 disabled:opacity-30 disabled:pointer-events-none text-xs sm:text-sm font-bold text-white transition-all"
            >
              Next Page
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        )}
      </article>
    </div>
  );
};

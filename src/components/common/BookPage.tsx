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
  const showPagination = pageNumber !== undefined && totalPages !== undefined && totalPages > 1;
  const showOuterBar = Boolean(onBack || showPagination || headerActions);

  if (isMaplitho) {
    return (
      <div className={`${maxWidthClass} mx-auto space-y-4 animate-fade-up pr-3 sm:pr-4 pb-3 theme-book-scope`}>
        {showOuterBar && (
          <div className="flex items-center justify-between gap-3 flex-wrap">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--app-card-strong)] hover:bg-[var(--book-surface)] border border-[var(--app-border)] text-xs sm:text-sm font-bold text-[var(--app-text)] transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{backLabel}</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5 flex-wrap">
              {showPagination && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#fbf5e6] border border-[#cbb793] text-xs font-bold text-[#4e4234] shadow-sm">
                  <BookOpen className="w-3.5 h-3.5 text-[#9a3412]" />
                  Page {pageNumber} of {totalPages}
                </span>
              )}
              {headerActions}
            </div>
          </div>
        )}

        {/* Open Maplitho Cream Bulk Paper Book Sheet */}
        <article className="maplitho-book-sheet px-4 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-10 space-y-6">
          {/* Book Chapter Title Block */}
          <header className="space-y-2 pb-5 border-b border-[#705634]/20">
            {chapterLabel && (
              <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9a3412]">
                {chapterLabel}
              </div>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1f1912] leading-snug">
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
          <div className="space-y-6 text-[#1f1912]">{children}</div>

          {/* Bottom Book Page Footer & Page Turner */}
          {(onPrevPage || onNextPage || showPagination) && (
            <footer className="pt-5 mt-5 border-t border-[#705634]/20 flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                disabled={!onPrevPage}
                onClick={onPrevPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f2e8d0] hover:bg-[#e8dac0] disabled:opacity-35 disabled:pointer-events-none border border-[#c5b08a] text-xs sm:text-sm font-bold text-[#2f261c] transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>

              {showPagination && (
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
    <div className={`${maxWidthClass} mx-auto space-y-5 animate-fade-up`}>
      {showOuterBar && (
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--app-card-strong)] hover:bg-[var(--book-surface)] border border-[var(--app-border)] text-xs sm:text-sm font-bold text-[var(--app-text)] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5 flex-wrap">
            {showPagination && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--app-card-strong)] border border-[var(--app-border)] text-xs font-bold text-[var(--app-muted)]">
                <BookOpen className="w-3.5 h-3.5 text-[var(--book-accent-text)]" />
                Page {pageNumber} of {totalPages}
              </span>
            )}
            {headerActions}
          </div>
        </div>
      )}

      {/* Open Book Page Canvas */}
      <article className="book-page-shell p-6 sm:p-10 lg:p-12 space-y-6">
        <header className="space-y-2.5 pb-6 border-b border-[var(--app-border)]">
          {chapterLabel && (
            <div className="text-[11px] font-black uppercase tracking-[0.18em] text-[var(--book-accent-text)]">
              {chapterLabel}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--book-ink)] leading-tight">
            {title}
          </h1>
          {hindiTitle && (
            <p className="text-sm sm:text-base text-[var(--book-hindi)] font-hindi font-semibold">
              {hindiTitle}
            </p>
          )}
          {subtitle && (
            <p className="text-sm text-[var(--book-muted)] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </header>

        <div className="space-y-6 leading-[1.8]">{children}</div>

        {(onPrevPage || onNextPage || showPagination) && (
          <footer className="pt-6 mt-6 border-t border-[var(--app-border)] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={!onPrevPage}
              onClick={onPrevPage}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--book-surface)] hover:bg-[var(--book-surface-hover)] disabled:opacity-30 disabled:pointer-events-none border border-[var(--book-border)] text-xs sm:text-sm font-bold text-[var(--book-ink)] transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Page
            </button>

            {showPagination && (
              <span className="text-xs font-bold text-[var(--book-muted)]">
                — {pageNumber} / {totalPages} —
              </span>
            )}

            <button
              type="button"
              disabled={!onNextPage}
              onClick={onNextPage}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--book-accent)] hover:bg-[var(--book-accent-hover)] disabled:opacity-30 disabled:pointer-events-none text-xs sm:text-sm font-bold text-[var(--book-accent-ink)] transition-all"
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

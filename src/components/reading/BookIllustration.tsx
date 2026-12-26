import React, { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';
import { StoryImageLayout } from '../../types/reading.types';

interface BookIllustrationProps {
  src: string;
  alt: string;
  caption?: string;
  plateNumber?: string;
  layout?: StoryImageLayout;
  className?: string;
}

export const BookIllustration: React.FC<BookIllustrationProps> = ({
  src,
  alt,
  caption,
  plateNumber,
  layout = 'full',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  useEffect(() => {
    if (!zoomed) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomed]);

  if (!src || hasError) return null;

  const layoutClasses =
    layout === 'left'
      ? 'w-full sm:w-[44%] md:w-[42%] sm:float-left sm:mr-6 sm:mb-3 mb-4'
      : layout === 'right'
      ? 'w-full sm:w-[44%] md:w-[42%] sm:float-right sm:ml-6 sm:mb-3 mb-4'
      : 'w-full max-w-2xl mx-auto my-2';

  return (
    <>
      <figure
        className={`${layoutClasses} group select-none ${className}`}
      >
        <div className="relative rounded-xl bg-[#f3ead3] p-2 sm:p-2.5 border border-[#c5b08a] shadow-[0_8px_22px_-12px_rgba(70,50,20,0.38)] transition-transform duration-300 group-hover:shadow-[0_12px_28px_-12px_rgba(70,50,20,0.48)]">
          {/* Inner hairline matting */}
          <div className="relative overflow-hidden rounded-lg border border-[#705634]/25 bg-[#fbf5e6]">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setHasError(true)}
              onClick={() => setZoomed(true)}
              className="w-full h-auto max-h-[340px] object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Subtle warm paper tint overlay so artwork blends into Maplitho paper */}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#705634]/15 bg-gradient-to-t from-[#3b2914]/10 via-transparent to-transparent" />

            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Enlarge illustration"
              title="View larger illustration"
              className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-[#fbf5e6]/90 hover:bg-[#fbf5e6] text-[#4e4234] border border-[#c5b08a] shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {(caption || plateNumber) && (
            <figcaption className="mt-2 px-1 flex items-baseline justify-center gap-1.5 text-center font-serif italic text-xs sm:text-[13px] leading-snug text-[#5c4e3d]">
              {plateNumber && (
                <span className="not-italic font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#9a3412] shrink-0">
                  {plateNumber} ·
                </span>
              )}
              <span>{caption || alt}</span>
            </figcaption>
          )}
        </div>
      </figure>

      {/* Lightbox Modal when clicked */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="theme-book-scope fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-pop-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-2xl bg-[#fbf5e6] p-3 sm:p-4 border-2 border-[#c5b08a] shadow-2xl space-y-3"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close illustration preview"
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] flex items-center justify-center shadow-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="overflow-hidden rounded-xl border border-[#705634]/25 bg-[#f3ead3]">
              <img
                src={src}
                alt={alt}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            {(caption || plateNumber) && (
              <p className="text-center font-serif italic text-sm text-[#4e4234] px-2">
                {plateNumber && (
                  <span className="not-italic font-sans text-xs font-extrabold uppercase tracking-wider text-[#9a3412] mr-1.5">
                    {plateNumber} ·
                  </span>
                )}
                {caption || alt}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext.tsx';

interface VisualFrameProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClass?: string;
  className?: string;
}

export const VisualFrame: React.FC<VisualFrameProps> = ({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-video',
  className = '',
}) => {
  const { lang } = useApp();
  const [failed, setFailed] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!zoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomOpen]);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        className={`group relative w-full ${aspectClass} overflow-hidden rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#1C2128]`}
      >
        {!failed ? (
          <>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              onClick={() => setZoomOpen(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015] cursor-zoom-in"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={lang === 'ar' ? `تكبير ${figureNumber || 'اللوحة'}` : `Expand ${figureNumber || 'plate'}`}
              className="print:hidden absolute top-2.5 end-2.5 inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#D8D3C8]/90 dark:border-[#2C333B] bg-[#FAF9F6]/92 dark:bg-[#14181D]/92 px-2.5 py-1.5 text-[11px] font-semibold text-[#252B30] dark:text-[#EAE6DD] shadow-sm hover:border-[#B8783A] hover:text-[#B8783A] dark:hover:border-[#D49A5E] dark:hover:text-[#D49A5E] transition-all active:scale-95 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#B8783A] dark:text-[#D49A5E]" />
              <span>{lang === 'ar' ? 'تكبير' : 'Zoom'}</span>
            </button>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#ECE9E2] dark:bg-[#1C2128] p-6 text-center">
            <span className="font-mono text-xs font-medium text-[#40566B] dark:text-[#78918A]">
              {lang === 'ar' ? 'لوحة مرجعية' : 'Reference Plate'}
            </span>
            <p className="max-w-xs text-xs text-[#565F66] dark:text-[#A4AAB0]">{alt}</p>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 border-b border-[#E5E0D6] dark:border-[#252B33] pb-2 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
          {figureNumber && (
            <span className="font-mono font-semibold text-[#B8783A] dark:text-[#D49A5E] me-1.5">
              {figureNumber}
            </span>
          )}
          {caption}
        </figcaption>
      )}

      <AnimatePresence>
        {zoomOpen && !failed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={figureNumber || alt}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181D]/88 p-3 sm:p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#14181D] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#181C22] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  {figureNumber && (
                    <p className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                      {figureNumber}
                    </p>
                  )}
                  <p className="truncate text-xs sm:text-sm font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {alt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label={lang === 'ar' ? 'إغلاق اللوحة' : 'Close plate view'}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                  <span className="hidden sm:inline">{lang === 'ar' ? 'إغلاق' : 'Close'}</span>
                </button>
              </div>

              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#ECE9E2]/60 dark:bg-[#0E1217] p-3 sm:p-6">
                <img
                  src={src}
                  alt={alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full rounded object-contain"
                />
              </div>

              {caption && (
                <div className="border-t border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#181C22] px-4 py-3 text-xs leading-relaxed text-[#565F66] dark:text-[#B8BEC4] sm:px-6">
                  {caption}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </figure>
  );
};

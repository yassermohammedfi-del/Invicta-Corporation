import React, { useEffect, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext.tsx';

interface ZoomableBoxProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  buttonLabel?: string;
}

export const ZoomableBox: React.FC<ZoomableBoxProps> = ({
  title,
  subtitle,
  children,
  className = '',
  buttonLabel,
}) => {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);
  const [zoomPct, setZoomPct] = useState<100 | 125 | 150>(100);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleOpen = () => {
    setZoomPct(100);
    setOpen(true);
  };

  const label = buttonLabel ?? (lang === 'ar' ? 'تكبير العرض' : 'Expand');

  return (
    <div className={`relative ${className}`}>
      <div className="mb-2 flex items-center justify-end">
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`${label}: ${title}`}
          className="print:hidden inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 py-1.5 text-xs font-medium text-[#40566B] dark:text-[#D49A5E] hover:border-[#B8783A] hover:text-[#B8783A] dark:hover:border-[#D49A5E] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-3.5 w-3.5 text-[#B8783A] dark:text-[#D49A5E]" />
          <span>{label}</span>
        </button>
      </div>

      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181D]/85 p-3 sm:p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#14181D] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#181C22] px-4 py-3 sm:px-6">
                <div className="min-w-0 space-y-0.5">
                  {subtitle && (
                    <p className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                      {subtitle}
                    </p>
                  )}
                  <h3 className="truncate text-sm sm:text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                    {title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="hidden sm:inline-flex items-center rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-0.5">
                    <button
                      type="button"
                      onClick={() => setZoomPct((z) => (z === 150 ? 125 : 100))}
                      disabled={zoomPct === 100}
                      aria-label={lang === 'ar' ? 'تصغير' : 'Zoom out'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#252B30] dark:text-[#EAE6DD] disabled:opacity-35 hover:bg-[#ECE9E2] dark:hover:bg-[#232932] cursor-pointer"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 font-mono text-xs font-semibold tabular-nums text-[#40566B] dark:text-[#D49A5E]">
                      {zoomPct}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomPct((z) => (z === 100 ? 125 : 150))}
                      disabled={zoomPct === 150}
                      aria-label={lang === 'ar' ? 'تكبير' : 'Zoom in'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#252B30] dark:text-[#EAE6DD] disabled:opacity-35 hover:bg-[#ECE9E2] dark:hover:bg-[#232932] cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={lang === 'ar' ? 'إغلاق العرض المكبر' : 'Close expanded view'}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                    <span className="hidden sm:inline">{lang === 'ar' ? 'إغلاق' : 'Close'}</span>
                  </button>
                </div>
              </div>

              {/* Zoomable Content Stage */}
              <div className="zoom-modal-stage flex-1 overflow-auto p-4 sm:p-6">
                <div
                  className="origin-top transition-transform duration-200"
                  style={{
                    width: zoomPct === 100 ? '100%' : `${zoomPct}%`,
                  }}
                >
                  {children}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { useApp } from '../contexts/AppContext.tsx';

export const ReadingProgressBar: React.FC = () => {
  const { lang, currentPage } = useApp();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 4) {
        setProgress(0);
        return;
      }
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(pct);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    // Recompute immediately on mount and page change
    const timer = window.setTimeout(updateProgress, 60);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [currentPage]);

  const percent = Math.round(progress * 100);

  return (
    <div
      role="progressbar"
      aria-label={lang === 'ar' ? 'تقدم قراءة البحث' : 'Research reading progress'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="h-[3px] w-full overflow-hidden bg-[#E5E0D6]/80 dark:bg-[#1E242C]"
    >
      <div
        className="h-full w-full transition-transform duration-75 ease-out will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: lang === 'ar' ? 'right center' : 'left center',
          background:
            lang === 'ar'
              ? 'linear-gradient(270deg, #B8783A 0%, #D49A5E 65%, #40566B 100%)'
              : 'linear-gradient(90deg, #B8783A 0%, #D49A5E 65%, #40566B 100%)',
        }}
      />
    </div>
  );
};

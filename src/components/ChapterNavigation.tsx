import React from 'react';
import { ArrowLeft, ArrowRight, Home, UserCheck } from 'lucide-react';
import { ChapterId, PageId, useApp } from '../contexts/AppContext.tsx';

interface ChapterNavProps {
  chapterId: ChapterId;
}

function useChapterNavState(chapterId: ChapterId) {
  const { siteConfig } = useApp();

  const visibleChapters = (
    siteConfig.chapterOrder || ['evolution', 'energy', 'demand', 'servers', 'accelerators']
  ).filter(
    (cid) => !siteConfig.deletedChapters.includes(cid) && siteConfig.chapters[cid]?.visible !== false
  );

  const currentIdx = Math.max(0, visibleChapters.indexOf(chapterId));
  const totalCount = visibleChapters.length || 5;
  const author = siteConfig.members.find((m) => m.chapterId === chapterId);

  const prevChapterId = currentIdx > 0 ? visibleChapters[currentIdx - 1] : null;
  const nextChapterId =
    currentIdx >= 0 && currentIdx < visibleChapters.length - 1
      ? visibleChapters[currentIdx + 1]
      : null;

  return {
    visibleChapters,
    currentIdx,
    totalCount,
    author,
    prevChapterId,
    nextChapterId,
    siteConfig,
  };
}

export const ChapterTopBar: React.FC<ChapterNavProps> = ({ chapterId }) => {
  const { lang, navigateTo } = useApp();
  const { visibleChapters, currentIdx, totalCount, author, prevChapterId, nextChapterId } =
    useChapterNavState(chapterId);

  const PrevArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const prevTarget: PageId = prevChapterId ?? 'home';
  const nextTarget: PageId = nextChapterId ?? 'references';

  return (
    <div className="space-y-4">
      {/* Top Row: Chapter Progress + Sequential Prev/Next Arrow Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-bold text-[#B8783A] dark:text-[#D49A5E]">
            {lang === 'ar'
              ? `المحور البحثي ${String(currentIdx + 1).padStart(2, '0')} من ${String(totalCount).padStart(2, '0')}`
              : `Research Chapter ${String(currentIdx + 1).padStart(2, '0')} of ${String(totalCount).padStart(2, '0')}`}
          </span>
          <span aria-hidden="true" className="text-[#B8B2A6] dark:text-[#4A535E]">
            ·
          </span>
          {/* Compact 1-5 Step Dots/Numbers */}
          <div className="flex items-center gap-1" aria-label={lang === 'ar' ? 'انتقال سريع بين المحاور' : 'Chapter quick switch'}>
            {visibleChapters.map((cid, idx) => {
              const isCurrent = cid === chapterId;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => navigateTo(cid)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={lang === 'ar' ? `المحور ${idx + 1}` : `Chapter ${idx + 1}`}
                  className={`inline-flex h-7 min-w-[28px] items-center justify-center rounded px-1.5 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#B8783A] text-white'
                      : 'border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] text-[#565F66] dark:text-[#A4AAB0] hover:border-[#B8783A] hover:text-[#252B30] dark:hover:text-[#EAE6DD]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Previous & Next Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo(prevTarget)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 py-1.5 text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] hover:text-[#B8783A] dark:hover:border-[#D49A5E] dark:hover:text-[#D49A5E] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <PrevArrow className="h-3.5 w-3.5 shrink-0" />
            <span>
              {prevChapterId
                ? lang === 'ar'
                  ? 'المحور السابق'
                  : 'Previous'
                : lang === 'ar'
                  ? 'الرئيسية'
                  : 'Home'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo(nextTarget)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[#40566B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B8783A] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>
              {nextChapterId
                ? lang === 'ar'
                  ? 'المحور التالي'
                  : 'Next Chapter'
                : lang === 'ar'
                  ? 'قائمة المراجع'
                  : 'References'}
            </span>
            <NextArrow className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Prominent Student Author Attribution Strip at the Top of Every Chapter */}
      {author && (
        <div className="flex flex-col gap-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] border-t-2 border-t-[#B8783A] dark:border-t-[#D49A5E] bg-[#FAF9F6] dark:bg-[#1C2128] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] text-[#B8783A] dark:text-[#D49A5E]">
              <UserCheck className="h-4 w-4" />
            </span>
            <div className="space-y-0.5">
              <p className="text-xs text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'إعداد وتوثيق الطالب:' : 'Prepared & Documented by:'}
              </p>
              <p className="text-sm sm:text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? author.nameAr : author.nameEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#565F66] dark:text-[#A4AAB0] sm:text-end">
            <span className="font-mono font-semibold text-[#40566B] dark:text-[#78918A]">
              {author.catalogCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'ar' ? 'الصف الثاني بكالوريا 2026–2027' : 'Grade 11 · 2026–2027'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export const ChapterSequentialFooter: React.FC<ChapterNavProps> = ({ chapterId }) => {
  const { lang, navigateTo } = useApp();
  const {
    visibleChapters,
    currentIdx,
    prevChapterId,
    nextChapterId,
    siteConfig,
  } = useChapterNavState(chapterId);

  const PrevArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const prevAuthor = prevChapterId
    ? siteConfig.members.find((m) => m.chapterId === prevChapterId)
    : null;
  const nextAuthor = nextChapterId
    ? siteConfig.members.find((m) => m.chapterId === nextChapterId)
    : null;

  return (
    <nav
      aria-label={lang === 'ar' ? 'التنقل المتسلسل بين محاور البحث' : 'Sequential chapter navigation'}
      className="border-t border-[#D8D3C8] dark:border-[#2C333B] pt-10 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
          {lang === 'ar' ? 'التنقل بين المحاور البحثية' : 'Sequential Chapter Navigation'}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-2.5 py-1 text-xs font-medium text-[#565F66] dark:text-[#A4AAB0] hover:border-[#B8783A] hover:text-[#252B30] dark:hover:text-[#EAE6DD] transition-colors cursor-pointer"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'الرئيسية' : 'Home'}</span>
          </button>

          {visibleChapters.map((cid, idx) => {
            const active = cid === chapterId;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => navigateTo(cid)}
                className={`min-h-[36px] min-w-[36px] rounded px-2.5 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8783A] text-white'
                    : 'border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] text-[#565F66] dark:text-[#A4AAB0] hover:border-[#B8783A]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Previous Chapter Card */}
        <button
          type="button"
          onClick={() => navigateTo(prevChapterId ?? 'home')}
          className="group flex items-center justify-between gap-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5 text-start hover:border-[#B8783A] dark:hover:border-[#D49A5E] transition-all active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] text-[#40566B] dark:text-[#D49A5E] group-hover:border-[#B8783A] group-hover:text-[#B8783A] transition-colors">
              <PrevArrow className="h-4 w-4" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-[11px] font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {prevChapterId
                  ? lang === 'ar'
                    ? `السابق · المحور ${String(currentIdx).padStart(2, '0')}`
                    : `Previous · Chapter ${String(currentIdx).padStart(2, '0')}`
                  : lang === 'ar'
                    ? 'العودة إلى'
                    : 'Back to'}
              </p>
              <p className="truncate text-sm font-bold text-[#252B30] dark:text-[#EAE6DD] group-hover:text-[#B8783A] dark:group-hover:text-[#D49A5E] transition-colors">
                {prevChapterId
                  ? siteConfig.chapters[prevChapterId].title[lang]
                  : lang === 'ar'
                    ? 'الصفحة الرئيسية للمشروع'
                    : 'Project Overview Home'}
              </p>
              {prevAuthor && (
                <p className="truncate text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  {lang === 'ar' ? `إعداد: ${prevAuthor.nameAr}` : `By: ${prevAuthor.nameEn}`}
                </p>
              )}
            </div>
          </div>
        </button>

        {/* Next Chapter Card */}
        <button
          type="button"
          onClick={() => navigateTo(nextChapterId ?? 'references')}
          className="group flex items-center justify-between gap-4 rounded border border-[#40566B]/60 dark:border-[#3A4A5A] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5 text-start hover:border-[#B8783A] dark:hover:border-[#D49A5E] transition-all active:scale-[0.99] cursor-pointer"
        >
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-[11px] font-semibold text-[#B8783A] dark:text-[#D49A5E]">
              {nextChapterId
                ? lang === 'ar'
                  ? `التالي · المحور ${String(currentIdx + 2).padStart(2, '0')}`
                  : `Next · Chapter ${String(currentIdx + 2).padStart(2, '0')}`
                : lang === 'ar'
                  ? 'الخطوة التالية'
                  : 'Continue to'}
            </p>
            <p className="truncate text-sm font-bold text-[#252B30] dark:text-[#EAE6DD] group-hover:text-[#B8783A] dark:group-hover:text-[#D49A5E] transition-colors">
              {nextChapterId
                ? siteConfig.chapters[nextChapterId].title[lang]
                : lang === 'ar'
                  ? 'قائمة المراجع والمصادر الموثقة'
                  : 'Verified References & Sources'}
            </p>
            {nextAuthor && (
              <p className="truncate text-xs text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? `إعداد: ${nextAuthor.nameAr}` : `By: ${nextAuthor.nameEn}`}
              </p>
            )}
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#40566B] text-white group-hover:bg-[#B8783A] transition-colors">
            <NextArrow className="h-4 w-4" />
          </span>
        </button>
      </div>
    </nav>
  );
};

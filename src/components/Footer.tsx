import React from 'react';
import { Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';
import { NAV_ITEMS, t } from '../data/researchData.ts';

export const Footer: React.FC = () => {
  const { lang, navigateTo, siteConfig, openIntroSplash } = useApp();

  return (
    <footer className="print:hidden border-t border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#101419]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {siteConfig.projectCode} · 2026–2027
            </p>
            <h2 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? siteConfig.heroTitleAr : siteConfig.heroTitleEn}
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar'
                ? `إعداد: ${siteConfig.teamNameAr} — ${siteConfig.institutionLineAr}`
                : `Prepared by ${siteConfig.teamNameEn} — ${siteConfig.institutionLineEn}`}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? siteConfig.teamNameAr : siteConfig.teamNameEn}
            </h3>
            <ul className="space-y-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
              {siteConfig.members.map((member) => (
                <li key={member.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(member.chapterId || 'team')}
                    className="hover:text-[#40566B] dark:hover:text-[#C18B61] transition-colors text-start cursor-pointer"
                  >
                    <span className="font-mono text-[#40566B] dark:text-[#C18B61] tabular-nums">
                      {member.numberLabel}.
                    </span>{' '}
                    <span dir="rtl">{member.nameAr}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? 'أقسام البحث' : 'Sections'}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
              {NAV_ITEMS.filter(
                (item) => !(siteConfig.deletedChapters as string[]).includes(item.id)
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className="hover:text-[#40566B] dark:hover:text-[#C18B61] transition-colors cursor-pointer text-start"
                  >
                    {t(item.label, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#D8D3C8] dark:border-[#2C333B] pt-6 text-xs text-[#565F66] dark:text-[#A4AAB0] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {lang === 'ar'
              ? `${siteConfig.teamNameAr} — ${siteConfig.teamNameEn}`
              : `${siteConfig.teamNameEn} — ${siteConfig.teamNameAr}`}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openIntroSplash}
              className="inline-flex items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#14181D] px-3 py-1.5 text-xs font-semibold text-[#40566B] dark:text-[#C18B61] hover:border-[#40566B] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'عرض شاشة الترحيب والبداية' : 'Replay Welcome Intro'}</span>
            </button>
            <span>
              {lang === 'ar'
                ? 'البيانات القياسية موثقة وفق SPECpower_ssj2008 وIEA وLBNL'
                : 'Benchmarks & estimates strictly cited from SPEC.org, IEA, and LBNL'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

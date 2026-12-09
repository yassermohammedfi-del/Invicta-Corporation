import React from 'react';
import { useApp } from '../contexts/AppContext.tsx';
import { ResearchTeamSection } from '../components/ResearchTeamSection.tsx';

export const TeamPage: React.FC = () => {
  const { lang, siteConfig } = useApp();

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-3 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
          <span className="font-mono font-semibold text-[#C18B61]">
            {siteConfig.projectCode}
          </span>
          <span aria-hidden="true">·</span>
          <span>{lang === 'ar' ? siteConfig.institutionLineAr : siteConfig.institutionLineEn}</span>
        </div>

        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {lang === 'ar'
            ? `${siteConfig.teamNameAr} — ${siteConfig.teamNameEn}`
            : `${siteConfig.teamNameEn} — ${siteConfig.teamNameAr}`}
        </h1>

        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'أعضاء فريق البحث العلمي للمشروع الأول ومسؤولية كل طالب عن المحاور البحثية الخمسة للدراسة.'
            : 'The five student researchers of Computing Research Team and each member’s assigned research chapter.'}
        </p>
      </header>

      <ResearchTeamSection isStandalonePage />
    </div>
  );
};

import React from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { ChapterId, useApp } from '../contexts/AppContext.tsx';
import { ResearchTeamSection } from '../components/ResearchTeamSection.tsx';

export const TeamPage: React.FC = () => {
  const { lang, navigateTo, siteConfig, updateSiteConfig } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const chapterOptions: Array<{ value: ChapterId | ''; ar: string; en: string }> = [
    { value: '', ar: 'لم يُحدَّد بعد (قابل للتعديل)', en: 'Unassigned yet (Editable)' },
    { value: 'evolution', ar: 'المحور 01: تطور الحواسيب والمعالجات', en: 'Chapter 01: Processor Evolution' },
    { value: 'energy', ar: 'المحور 02: التحديات الفيزيائية وقانون مور', en: 'Chapter 02: Physical Limits' },
    { value: 'demand', ar: 'المحور 03: الخدمات الرقمية ومراكز البيانات', en: 'Chapter 03: Digital Demand & Survey' },
    { value: 'servers', ar: 'المحور 04: مقارنة الخوادم (SPECpower)', en: 'Chapter 04: Server Comparison' },
    { value: 'accelerators', ar: 'المحور 05: مسرعات GPU و TPU والخلاصة', en: 'Chapter 05: GPU/TPU & Conclusion' },
  ];

  const handleResetRoles = () => {
    updateSiteConfig((prev) => ({
      ...prev,
      members: prev.members.map((m) => ({
        ...m,
        chapterId: '',
        roleTitle: {
          ar: 'عضو فريق البحث العلمي (الدور قابل للتحديد)',
          en: 'Computing Research Team Member (Role Editable)',
        },
        workSummary: {
          ar: 'لم يُحدَّد توزيع المهمة البحثية بعد — يمكن تعيين المحور المسؤول عنه وتوثيق المساهمة الفعلية من داخل صفحة فريق البحث أو لوحة إدارة المشروع.',
          en: 'Research task assignment is pending confirmation and can be edited from the Team page or project manager.',
        },
      })),
    }));
  };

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
            ? 'صفحة مخصصة لعرض أعضاء فريق البحث العلمي للمشروع الأول، مع إتاحة تحديد وتعديل توزيع المحاور والمهام البحثية لكل طالب بشفافية دون نسبة أي مهام غير مؤكدة.'
            : 'Dedicated page presenting the five student members of Computing Research Team, with transparent editable task assignments for each research chapter.'}
        </p>
      </header>

      <ResearchTeamSection isStandalonePage />

      {/* Editable In-Project Task Assignment Panel */}
      <section className="space-y-6 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-[#E5E0D6] dark:border-[#252B33] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'إدارة توزيع المهام' : 'Editable Task Assignments'}
            </p>
            <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'تحديد وتعديل المسؤوليات البحثية لأعضاء الفريق'
                : 'Assign & Edit Team Member Responsibilities'}
            </h2>
            <p className="text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar'
                ? 'يُحفظ أي تعديل مباشرة في المتصفح للمعاينة، وتظهر المهام المؤكدة تلقائيًا في ملفات الأعضاء ورؤوس المحاور البحثية.'
                : 'Changes are saved immediately for preview and reflected across member profiles and chapter headers.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetRoles}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3.5 py-2 text-xs font-medium text-[#565F66] dark:text-[#A4AAB0] hover:border-[#40566B] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'إعادة للوضع المحايد' : 'Reset Assignments'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('report')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#40566B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#334658] cursor-pointer"
            >
              <span>{lang === 'ar' ? 'نسخة التقرير للطباعة PDF' : 'Printable PDF Version'}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {siteConfig.members.map((member, index) => (
            <div
              key={member.id}
              className="grid gap-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] p-4 md:grid-cols-12"
            >
              <div className="space-y-2 md:col-span-4">
                <div className="font-mono text-xs font-semibold text-[#C18B61] tabular-nums">
                  {member.numberLabel} · {member.catalogCode}
                </div>
                <div dir="rtl" className="text-sm font-bold text-[#252B30] dark:text-[#EAE6DD]">
                  {member.nameAr}
                </div>
                <label className="block space-y-1 text-xs">
                  <span className="text-[#565F66] dark:text-[#A4AAB0]">
                    {lang === 'ar' ? 'المحور المسؤول عنه:' : 'Assigned Chapter:'}
                  </span>
                  <select
                    value={member.chapterId}
                    onChange={(e) => {
                      const nextCid = e.target.value as ChapterId | '';
                      const matched = chapterOptions.find((o) => o.value === nextCid);
                      updateSiteConfig((prev) => ({
                        ...prev,
                        members: prev.members.map((m, i) =>
                          i === index
                            ? {
                                ...m,
                                chapterId: nextCid,
                                roleTitle: matched
                                  ? { ar: matched.ar, en: matched.en }
                                  : m.roleTitle,
                              }
                            : m
                        ),
                      }));
                    }}
                    className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 py-2 text-xs text-[#252B30] dark:text-[#EAE6DD]"
                  >
                    {chapterOptions.map((opt) => (
                      <option key={opt.value || 'none'} value={opt.value}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-2 md:col-span-8">
                <label className="block space-y-1 text-xs">
                  <span className="text-[#565F66] dark:text-[#A4AAB0]">
                    {lang === 'ar' ? 'المسمى أو المهمة البحثية:' : 'Role / Task Title:'}
                  </span>
                  <input
                    type="text"
                    value={member.roleTitle[lang]}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSiteConfig((prev) => ({
                        ...prev,
                        members: prev.members.map((m, i) =>
                          i === index
                            ? { ...m, roleTitle: { ...m.roleTitle, [lang]: val } }
                            : m
                        ),
                      }));
                    }}
                    className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 py-2 text-xs text-[#252B30] dark:text-[#EAE6DD]"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="text-[#565F66] dark:text-[#A4AAB0]">
                    {lang === 'ar' ? 'تفاصيل المساهمة البحثية (تُحدَّث عند التأكيد):' : 'Contribution Summary:'}
                  </span>
                  <textarea
                    rows={2}
                    value={member.workSummary[lang]}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSiteConfig((prev) => ({
                        ...prev,
                        members: prev.members.map((m, i) =>
                          i === index
                            ? { ...m, workSummary: { ...m.workSummary, [lang]: val } }
                            : m
                        ),
                      }));
                    }}
                    className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3 py-2 text-xs text-[#252B30] dark:text-[#EAE6DD]"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, FileText, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';
import { IMAGES, SERVER_COMPARISON_SUMMARY, t } from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { ResearchTeamSection } from '../components/ResearchTeamSection.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer.tsx';

type LabMode = 'moore' | 'servers';

export const HomePage: React.FC = () => {
  const { lang, navigateTo, siteConfig, resolveImage } = useApp();
  const [labMode, setLabMode] = useState<LabMode>('servers');
  const [cycles, setCycles] = useState(10);
  const [targetOpsMillions, setTargetOpsMillions] = useState(10);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const multiplier = Math.pow(2, cycles);

  const { legacy, modern } = SERVER_COMPARISON_SUMMARY;
  const targetOps = targetOpsMillions * 1_000_000;
  const legacyServersNeeded = Math.ceil(targetOps / legacy.peakOps);
  const modernServersNeeded = Math.ceil(targetOps / modern.peakOps);
  const legacyWatts = legacyServersNeeded * legacy.peakPowerW;
  const modernWatts = modernServersNeeded * modern.peakPowerW;
  const powerReductionPct = Math.round(((legacyWatts - modernWatts) / legacyWatts) * 100);

  const baselineTable = [
    {
      indicator: { ar: 'وتيرة تضاعف الترانزستورات', en: 'Transistor Doubling Cadence' },
      value: lang === 'ar' ? '~24 شهرًا' : '~24 Months',
      classification: { ar: 'قاعدة تجريبية تاريخية', en: 'Historical Empirical Law' },
      source: 'Gordon E. Moore, IEDM (1975)',
    },
    {
      indicator: { ar: 'كهرباء مراكز البيانات عالميًا (2024)', en: 'Global Data Center Electricity (2024)' },
      value: '415 TWh (~1.5%)',
      classification: { ar: 'تقدير مرصود', en: 'Measured Estimate' },
      source: 'IEA — Energy and AI (2025)',
    },
    {
      indicator: { ar: 'استهلاك مراكز البيانات الأمريكية (2023)', en: 'U.S. Data Center Electricity (2023)' },
      value: '176 TWh (4.4%)',
      classification: { ar: 'قياس رسمي', en: 'Measured Report' },
      source: 'Lawrence Berkeley Lab (LBNL, 2024)',
    },
    {
      indicator: { ar: 'توقع الطلب العالمي بحلول 2030', en: 'Projected Global Demand (2030)' },
      value: '~945 TWh',
      classification: { ar: 'توقع مستقبلي (Base Case)', en: 'Institutional Projection' },
      source: 'IEA — Energy and AI (2025)',
    },
    {
      indicator: { ar: 'تحسن كفاءة الخوادم (2010 → 2024)', en: 'Server Efficiency Gain (2010 → 2024)' },
      value: '2,938 → 29,782 ssj_ops/W (10.1×)',
      classification: { ar: 'قياس معياري موثق', en: 'Verified Benchmark' },
      source: 'SPECpower_ssj2008 (SPEC.org)',
    },
  ];

  const visibleChapters = (
    siteConfig.chapterOrder || ['evolution', 'energy', 'demand', 'servers', 'accelerators']
  ).filter(
    (cid) => !siteConfig.deletedChapters.includes(cid) && siteConfig.chapters[cid]?.visible !== false
  );

  return (
    <div className="space-y-16 pb-20">
      {/* Official Research Project Cover */}
      <section className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#181C22]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61]">
                    {siteConfig.projectCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'ar' ? siteConfig.institutionLineAr : siteConfig.institutionLineEn}
                  </span>
                </div>

                <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl lg:text-[2.55rem]">
                  {lang === 'ar' ? siteConfig.heroTitleAr : siteConfig.heroTitleEn}
                </h1>

                <p className="max-w-2xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar' ? siteConfig.heroSummaryAr : siteConfig.heroSummaryEn}
                </p>

                <p className="text-xs font-medium text-[#40566B] dark:text-[#C18B61]">
                  {lang === 'ar' ? siteConfig.supervisorNoteAr : siteConfig.supervisorNoteEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-6">
                <button
                  type="button"
                  onClick={() => navigateTo(visibleChapters[0] || 'evolution')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#40566B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#334658] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'ar' ? 'ابدأ قراءة المحاور البحثية' : 'Begin Research Chapters'}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('team')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-4 py-2.5 text-sm font-medium text-[#252B30] dark:text-[#EAE6DD] hover:border-[#40566B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Users className="h-4 w-4 text-[#40566B] dark:text-[#C18B61]" />
                  <span>{lang === 'ar' ? 'فريق البحث العلمي' : 'Research Team'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('report')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-4 py-2.5 text-sm font-medium text-[#40566B] dark:text-[#C18B61] hover:border-[#40566B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'طباعة البحث PDF' : 'Print PDF Report'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <VisualFrame
                src={resolveImage('heroWafer', IMAGES.heroWafer)}
                figureNumber={lang === 'ar' ? 'لوحة 0.1' : 'Plate 0.1'}
                alt={
                  lang === 'ar'
                    ? 'رقاقة سيليكون عالية الكثافة ومعالج دقيق مكشوف'
                    : 'Semiconductor silicon wafer and exposed microprocessor die'
                }
                caption={
                  lang === 'ar'
                    ? 'رقاقة سيليكون ومعالج حديث؛ تعكس الكثافة الليثوغرافية تطور التكامل من آلاف الترانزستورات إلى عشرات المليارات.'
                    : 'Silicon wafer lithography illustrating the integration leap from thousands to tens of billions of transistors.'
                }
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Research Question, Study Goal & Interactive Lab */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className={`space-y-6 ${siteConfig.showLabSection ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
            <div className="space-y-1.5 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4">
              <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
                {lang === 'ar' ? 'السؤال البحثي الرئيسي والمقدمة العلمية' : 'Main Research Question & Introduction'}
              </p>
              <h2 className="text-2xl font-bold leading-snug text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? siteConfig.researchQuestionAr : siteConfig.researchQuestionEn}
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? siteConfig.executiveAbstractAr : siteConfig.executiveAbstractEn}
            </p>

            {/* Dedicated Small Section: Study Goal & Methodology */}
            <div className="grid gap-4 border-t border-[#D8D3C8] dark:border-[#2C333B] pt-5 sm:grid-cols-2">
              <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-[#40566B] dark:text-[#C18B61]">
                  {lang === 'ar' ? 'هدف الدراسة' : 'Study Objective'}
                </h3>
                <p className="text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar'
                    ? 'اختبار مدى مساهمة تصغير الترانزستورات في خفض الطاقة الكهربائية داخل الخوادم ومراكز البيانات مقارنةً بتزايد أعباء الخدمات الرقمية والذكاء الاصطناعي.'
                    : 'Evaluate how transistor miniaturization lowers server energy per operation versus escalating global cloud and AI compute demand.'}
                </p>
              </div>
              <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-[#40566B] dark:text-[#C18B61]">
                  {lang === 'ar' ? 'منهجية البحث' : 'Research Methodology'}
                </h3>
                <p className="text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar'
                    ? 'منهج وصفي تحليلي ومقارن يجمع بين تتبع التطور التاريخي، تحليل المنحنيات الفيزيائية، مقارنة قياسات SPECpower_ssj2008 وتقارير IEA/LBNL، واستطلاع ميداني موثق.'
                    : 'Descriptive, analytical, and comparative methodology combining historical silicon timelines, SPECpower_ssj2008 data, IEA/LBNL statistics, and a live SQL field survey.'}
                </p>
              </div>
            </div>

            <SourceReferenceBar
              sources={[
                { label: 'Moore (1965)', url: 'https://ieeexplore.ieee.org/document/4785860' },
                { label: 'Dennard et al. (1974)', url: 'https://ieeexplore.ieee.org/document/1050511' },
                { label: 'IEA Energy and AI (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              ]}
            />
          </article>

          {/* Interactive Research Laboratory */}
          {siteConfig.showLabSection && (
            <aside className="space-y-5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-6 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D6] dark:border-[#2C333B] pb-3">
                <div>
                  <p className="font-mono text-xs text-[#78918A]">
                    {lang === 'ar' ? 'مختبر تفاعلي' : 'Interactive Lab'}
                  </p>
                  <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                    {labMode === 'servers'
                      ? lang === 'ar'
                        ? 'محاكي كفاءة الخوادم (SPECpower)'
                        : 'Server Efficiency Simulator'
                      : lang === 'ar'
                        ? 'نموذج التضاعف الأسي (2ⁿ)'
                        : 'Moore Doubling Explorer (2ⁿ)'}
                  </h3>
                </div>

                <div className="flex items-center gap-1 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] p-1">
                  <button
                    type="button"
                    onClick={() => setLabMode('servers')}
                    className={`rounded-sm px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                      labMode === 'servers'
                        ? 'bg-[#40566B] text-white'
                        : 'text-[#565F66] dark:text-[#A4AAB0]'
                    }`}
                  >
                    {lang === 'ar' ? 'الخوادم' : 'Servers'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLabMode('moore')}
                    className={`rounded-sm px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                      labMode === 'moore'
                        ? 'bg-[#40566B] text-white'
                        : 'text-[#565F66] dark:text-[#A4AAB0]'
                    }`}
                  >
                    2ⁿ
                  </button>
                </div>
              </div>

              {labMode === 'servers' ? (
                <div className="space-y-4">
                  <p className="text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
                    {lang === 'ar'
                      ? 'اختر حجم العمل المطلوب لمقارنة عدد الخوادم والطاقة اللازمة بين خادم 2010 (R610) وخادم حديث (R7615):'
                      : 'Adjust required throughput to compare servers and power draw between 2010 (R610) and modern (R7615):'}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'الحمل المطلوب' : 'Target Workload'}
                      </span>
                      <span className="font-mono font-bold text-[#40566B] dark:text-[#C18B61] tabular-nums">
                        {targetOpsMillions}M ssj_ops/s
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={26}
                      value={targetOpsMillions}
                      onChange={(e) => setTargetOpsMillions(Number(e.target.value))}
                      aria-label={lang === 'ar' ? 'الحمل المطلوب بالمليون عملية في الثانية' : 'Target throughput'}
                      className="w-full accent-[#40566B] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-3 text-xs">
                    <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] p-3 space-y-1">
                      <div className="font-semibold text-[#565F66] dark:text-[#A4AAB0]">R610 (2010)</div>
                      <div className="font-mono text-base font-bold text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                        {legacyServersNeeded} {lang === 'ar' ? 'خوادم' : 'servers'}
                      </div>
                      <div className="font-mono text-[11px] text-[#C18B61] tabular-nums">
                        {legacyWatts.toLocaleString()} W
                      </div>
                    </div>

                    <div className="rounded border border-[#40566B] bg-[#F5F3EE] dark:bg-[#14181D] p-3 space-y-1">
                      <div className="font-semibold text-[#40566B] dark:text-[#C18B61]">R7615 (2023/2024)</div>
                      <div className="font-mono text-base font-bold text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                        {modernServersNeeded} {lang === 'ar' ? 'خادم' : 'servers'}
                      </div>
                      <div className="font-mono text-[11px] text-[#78918A] font-semibold tabular-nums">
                        {modernWatts.toLocaleString()} W (-{powerReductionPct}%)
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
                    {lang === 'ar'
                      ? 'حرّك المؤشر لاختبار عدد دورات التضاعف (كل دورة = سنتان وفق تنقيح 1975):'
                      : 'Adjust the number of 2-year doubling cycles (1975 Moore revision):'}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'المدة الزمنية' : 'Elapsed Horizon'}
                      </span>
                      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] tabular-nums">
                        {cycles * 2} {lang === 'ar' ? 'سنة' : 'Years'} ({cycles} {lang === 'ar' ? 'دورات' : 'cycles'})
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={cycles}
                      onChange={(e) => setCycles(Number(e.target.value))}
                      aria-label={lang === 'ar' ? 'دورات تضاعف قانون مور' : 'Moore doubling cycles'}
                      className="w-full accent-[#40566B] cursor-pointer"
                    />
                    <div className="flex items-baseline justify-between border-t border-[#E5E0D6] dark:border-[#2C333B] pt-3">
                      <span className="text-xs text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'معامل التضاعف النظري' : 'Theoretical Multiplier'}
                      </span>
                      <span className="font-mono text-xl font-bold text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                        {multiplier.toLocaleString()}×
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="border-t border-[#E5E0D6] dark:border-[#2C333B] pt-3 text-[11px] leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
                <span className="font-semibold text-[#40566B] dark:text-[#C18B61]">
                  {lang === 'ar' ? 'مرجع الحسابات: ' : 'Calculation Basis: '}
                </span>
                {labMode === 'servers'
                  ? 'SPECpower_ssj2008 — Dell PowerEdge R610 (914,076 ops @ 244W) vs. R7615 (13,079,941 ops @ 341W)'
                  : 'Gordon E. Moore, IEDM (1975) — ~24-month doubling cycle'}
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* Scientific Empirical Baseline Table */}
      {siteConfig.showBaselineTable && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'الجدول 0.1' : 'Table 0.1'}
            </p>
            <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'المؤشرات المرجعية الأساسية للدراسة ومصادرها'
                : 'Core Empirical Baseline Metrics & Sources'}
            </h2>
          </div>

          <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            <table className="w-full min-w-[680px] text-start text-sm">
              <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                <tr>
                  <th className="px-5 py-3 text-start font-semibold">
                    {lang === 'ar' ? 'المؤشر العلمي' : 'Scientific Indicator'}
                  </th>
                  <th className="px-5 py-3 text-start font-semibold">
                    {lang === 'ar' ? 'القيمة الموثقة' : 'Verified Value'}
                  </th>
                  <th className="px-5 py-3 text-start font-semibold">
                    {lang === 'ar' ? 'طبيعة البيانات' : 'Data Classification'}
                  </th>
                  <th className="px-5 py-3 text-start font-semibold">
                    {lang === 'ar' ? 'المرجع الرئيسي' : 'Primary Source'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                {baselineTable.map((row, i) => (
                  <tr key={i} className="hover:bg-[#F5F3EE] dark:hover:bg-[#232932]">
                    <td className="px-5 py-3.5 font-medium text-[#252B30] dark:text-[#EAE6DD]">
                      {t(row.indicator, lang)}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold tabular-nums text-[#40566B] dark:text-[#C18B61]">
                      {row.value}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#78918A] font-medium">
                      {t(row.classification, lang)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                      {row.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SourceReferenceBar
            sources={[
              { label: 'SPECpower_ssj2008', url: 'https://www.spec.org/power_ssj2008/results/power_ssj2008.html' },
              { label: 'IEA (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              { label: 'LBNL (2024)', url: 'https://eta-publications.lbl.gov/publications/2024-united-states-data-center-energy' },
              { label: 'IEEE Moore (1965)', url: 'https://ieeexplore.ieee.org/document/4785860' },
            ]}
          />
        </section>
      )}

      {/* Structured Five Research Chapters Index */}
      {visibleChapters.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-2 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
                {lang === 'ar' ? 'ملخص المحاور البحثية الخمسة' : 'Monograph Structure'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'فهرس المحاور الخمسة للمشروع الأول' : 'The Five Research Chapters'}
              </h2>
            </div>
            <span className="text-xs text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar' ? siteConfig.teamNameAr : siteConfig.teamNameEn}
            </span>
          </div>

          <div className="divide-y divide-[#D8D3C8] dark:divide-[#2C333B] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            {visibleChapters.map((cid, index) => {
              const chapter = siteConfig.chapters[cid];
              const author = siteConfig.members.find((m) => m.chapterId === cid);
              const sectionNum = String(index + 1).padStart(2, '0');

              return (
                <div
                  key={cid}
                  className="grid items-center gap-4 p-5 sm:p-6 md:grid-cols-12"
                >
                  <div className="md:col-span-3 space-y-1">
                    <span className="font-mono text-xs font-semibold text-[#C18B61]">
                      {lang === 'ar' ? `المحور ${sectionNum}` : `Chapter ${sectionNum}`}
                      {author ? ` · ${lang === 'ar' ? author.nameAr : author.nameEn}` : ''}
                    </span>
                    <p className="text-xs font-medium text-[#40566B] dark:text-[#78918A]">
                      {chapter.subtitle[lang]}
                    </p>
                  </div>

                  <div className="md:col-span-7 space-y-1">
                    <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                      {chapter.title[lang]}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
                      {chapter.deliverables[lang]}
                    </p>
                  </div>

                  <div className="md:col-span-2 md:text-end">
                    <button
                      type="button"
                      onClick={() => navigateTo(cid)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3.5 py-2 text-xs font-semibold text-[#40566B] dark:text-[#EAE6DD] hover:border-[#40566B] cursor-pointer whitespace-nowrap"
                    >
                      <span>{lang === 'ar' ? 'فتح القسم' : 'Open Section'}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Custom CMS Sections placed on Homepage */}
      <CustomSectionsRenderer placement="home" />

      {/* Research Team Preview directly on Homepage */}
      {siteConfig.showTeamSection && <ResearchTeamSection />}
    </div>
  );
};

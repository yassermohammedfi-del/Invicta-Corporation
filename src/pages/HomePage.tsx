import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Compass, Filter, Search, Users } from 'lucide-react';
import { ChapterId, useApp } from '../contexts/AppContext.tsx';
import { IMAGES, SERVER_COMPARISON_SUMMARY, t } from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ResearchReflectionsSection } from '../components/ResearchReflectionsSection.tsx';

type LabMode = 'moore' | 'servers';
type IndexFilter = 'all' | 'silicon' | 'systems';

export const HomePage: React.FC = () => {
  const { lang, navigateTo, siteConfig, resolveImage } = useApp();
  const [labMode, setLabMode] = useState<LabMode>('servers');
  const [cycles, setCycles] = useState(10);
  const [targetOpsMillions, setTargetOpsMillions] = useState(10);

  // Interactive Research Index state
  const [indexFilter, setIndexFilter] = useState<IndexFilter>('all');
  const [indexQuery, setIndexQuery] = useState('');
  const [expandedChapter, setExpandedChapter] = useState<ChapterId | null>('evolution');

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

  const visibleChapters = useMemo(
    () =>
      (siteConfig.chapterOrder || ['evolution', 'energy', 'demand', 'servers', 'accelerators']).filter(
        (cid) => !siteConfig.deletedChapters.includes(cid) && siteConfig.chapters[cid]?.visible !== false
      ),
    [siteConfig.chapterOrder, siteConfig.deletedChapters, siteConfig.chapters]
  );

  const chapterMeta: Record<
    ChapterId,
    { group: 'silicon' | 'systems'; keyMetric: { ar: string; en: string }; takeaways: { ar: string[]; en: string[] } }
  > = {
    evolution: {
      group: 'silicon',
      keyMetric: { ar: 'ENIAC 150kW → 5nm Chiplets (~26 µJ/op)', en: 'ENIAC 150kW → 5nm Chiplets (~26 µJ/op)' },
      takeaways: {
        ar: ['الصمامات المفرغة والترانزستور', 'الدوائر المتكاملة والمعالج الدقيق', 'الخط الزمني البصري وكفاءة كل عملية'],
        en: ['Vacuum tubes & discrete transistors', 'Integrated circuits & microprocessors', 'Visual timeline & energy per operation'],
      },
    },
    energy: {
      group: 'silicon',
      keyMetric: { ar: 'نهاية تحجيم دينارد (~2005) · Vdd ~0.7V', en: 'End of Dennard Scaling (~2005) · ~0.7V' },
      takeaways: {
        ar: ['التسرب الكمومي والجهد الثابت', 'تبديد الحرارة والسيليكون المظلم', 'التمييز بين التضاعف النظري والفعلي'],
        en: ['Subthreshold quantum leakage', 'Thermal caps & Dark Silicon', 'Theoretical Moore vs. measured counts'],
      },
    },
    demand: {
      group: 'systems',
      keyMetric: { ar: '415 TWh (2024) · 5.5 مليار مستخدم', en: '415 TWh (2024) · 5.5B Internet Users' },
      takeaways: {
        ar: ['السحابة والهواتف والذكاء الاصطناعي', 'معامل PUE في مراكز البيانات (1.56)', 'استطلاع ميداني تفاعلي لقياس الاستخدام الرقمي'],
        en: ['Cloud, mobile & AI demand surge', 'Data center PUE overhead (~1.56)', 'Live interactive digital usage field survey'],
      },
    },
    servers: {
      group: 'systems',
      keyMetric: { ar: 'R610 (2,938) → R7615 (29,782 ssj_ops/W)', en: 'R610 (2,938) → R7615 (29,782 ssj_ops/W)' },
      takeaways: {
        ar: ['تحسن الكفاءة 10.1× في معيار SPECpower', 'دمج نحو 14 خادمًا قديمًا في خادم حديث', 'تحليل المقابس والتبريد وبوابات CC6'],
        en: ['10.1× verified SPECpower improvement', '~14 legacy servers per modern R7615', 'Dual vs. single socket & CC6 power gating'],
      },
    },
    accelerators: {
      group: 'systems',
      keyMetric: { ar: 'H100 (989 BF16 / 700W) · TPU v5p (459 / 450W)', en: 'H100 (989 BF16 / 700W) · TPU v5p (459 / 450W)' },
      takeaways: {
        ar: ['مقارنة آلية عمل CPU و GPU و TPU', 'قيود التكلفة والتوافق والتبريد الستة', 'الإجابة النهائية عن السؤال البحثي'],
        en: ['CPU vs. GPU SIMT vs. TPU systolic array', 'Six deployment & cooling trade-offs', 'Final research synthesis & verdict'],
      },
    },
  };

  const filteredChapters = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    return visibleChapters.filter((cid) => {
      if (indexFilter !== 'all' && chapterMeta[cid]?.group !== indexFilter) return false;
      if (!q) return true;
      const chapter = siteConfig.chapters[cid];
      const author = siteConfig.members.find((m) => m.chapterId === cid);
      const haystack = [
        chapter.title.ar,
        chapter.title.en,
        chapter.subtitle.ar,
        chapter.subtitle.en,
        chapter.deliverables.ar,
        chapter.deliverables.en,
        author?.nameAr ?? '',
        author?.nameEn ?? '',
        chapterMeta[cid].keyMetric.ar,
        chapterMeta[cid].keyMetric.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [visibleChapters, indexFilter, indexQuery, siteConfig]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-14 sm:space-y-16 pb-20">
      {/* Official Research Project Cover */}
      <section className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#181C22]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="grid items-stretch gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-6 sm:space-y-8 lg:col-span-7">
              <div className="space-y-4 sm:space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  <span className="font-mono font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                    {siteConfig.projectCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'ar' ? siteConfig.institutionLineAr : siteConfig.institutionLineEn}
                  </span>
                </div>

                <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl lg:text-[2.55rem]">
                  {lang === 'ar' ? siteConfig.heroTitleAr : siteConfig.heroTitleEn}
                </h1>

                <p className="max-w-2xl text-sm sm:text-base leading-7 sm:leading-8 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar' ? siteConfig.heroSummaryAr : siteConfig.heroSummaryEn}
                </p>

                <p className="text-xs font-medium text-[#40566B] dark:text-[#D49A5E]">
                  {lang === 'ar' ? siteConfig.supervisorNoteAr : siteConfig.supervisorNoteEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-5 sm:pt-6">
                <button
                  type="button"
                  onClick={() => navigateTo(visibleChapters[0] || 'evolution')}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded bg-[#B8783A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#9E642D] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'ar' ? 'ابدأ قراءة المحاور البحثية' : 'Begin Research Chapters'}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('section-conclusion')}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded border border-[#40566B]/60 dark:border-[#3D4B5C] bg-[#40566B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#334658] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <Compass className="h-4 w-4 text-[#E6D5C3]" />
                  <span>{lang === 'ar' ? 'رأي الفريق والخاتمة' : 'Team Conclusions'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('team')}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-4 py-2.5 text-sm font-medium text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <Users className="h-4 w-4 text-[#B8783A] dark:text-[#D49A5E]" />
                  <span>{lang === 'ar' ? 'فريق البحث العلمي' : 'Research Team'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <VisualFrame
                src={resolveImage('heroWafer', IMAGES.heroWafer)}
                figureNumber={lang === 'ar' ? 'لوحة 0.1' : 'Plate 0.1'}
                alt={
                  lang === 'ar'
                    ? 'رسم توضيحي علمي يربط بين تصغير الترانزستورات على رقاقة السيليكون وكفاءة الطاقة في خوادم مراكز البيانات'
                    : 'Scientific illustration linking silicon wafer transistor miniaturization to modern data-center server efficiency'
                }
                caption={
                  lang === 'ar'
                    ? 'رسم توضيحي بحثي: تطور تكامل الترانزستورات على رقاقة السيليكون وأثره المباشر في رفع كفاءة أداء الخوادم مقابل استهلاك الكهرباء.'
                    : 'Bespoke scientific cover diagram: silicon wafer transistor integration feeding modern enterprise server rack efficiency.'
                }
                aspectClass="aspect-[16/9] lg:h-full"
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Research Question, Study Goal & Interactive Lab */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-12">
          <article className={`space-y-6 ${siteConfig.showLabSection ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
            <div className="space-y-1.5 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4">
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'السؤال البحثي الرئيسي والمقدمة العلمية' : 'Main Research Question & Introduction'}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold leading-snug text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? siteConfig.researchQuestionAr : siteConfig.researchQuestionEn}
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? siteConfig.executiveAbstractAr : siteConfig.executiveAbstractEn}
            </p>

            {/* Dedicated Small Section: Study Goal & Methodology */}
            <div className="grid gap-4 border-t border-[#D8D3C8] dark:border-[#2C333B] pt-5 sm:grid-cols-2">
              <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-[#B8783A] dark:text-[#D49A5E]">
                  {lang === 'ar' ? 'هدف الدراسة' : 'Study Objective'}
                </h3>
                <p className="text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar'
                    ? 'اختبار مدى مساهمة تصغير الترانزستورات في خفض الطاقة الكهربائية داخل الخوادم ومراكز البيانات مقارنةً بتزايد أعباء الخدمات الرقمية والذكاء الاصطناعي.'
                    : 'Evaluate how transistor miniaturization lowers server energy per operation versus escalating global cloud and AI compute demand.'}
                </p>
              </div>
              <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-[#40566B] dark:text-[#78918A]">
                  {lang === 'ar' ? 'منهجية البحث' : 'Research Methodology'}
                </h3>
                <p className="text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar'
                    ? 'منهج وصفي تحليلي ومقارن يجمع بين تتبع التطور التاريخي، تحليل المنحنيات الفيزيائية، مقارنة قياسات SPECpower_ssj2008 وتقارير IEA/LBNL، واستطلاع ميداني موثق.'
                    : 'Descriptive, analytical, and comparative methodology combining historical silicon timelines, SPECpower_ssj2008 data, IEA/LBNL statistics, and a live field survey.'}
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
            <aside className="space-y-5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 sm:p-6 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D6] dark:border-[#2C333B] pb-3">
                <div>
                  <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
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
                    className={`min-h-[34px] rounded-sm px-2.5 py-1 text-xs font-medium cursor-pointer transition-all ${
                      labMode === 'servers'
                        ? 'bg-[#B8783A] text-white'
                        : 'text-[#565F66] dark:text-[#A4AAB0] hover:text-[#252B30]'
                    }`}
                  >
                    {lang === 'ar' ? 'الخوادم' : 'Servers'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLabMode('moore')}
                    className={`min-h-[34px] rounded-sm px-2.5 py-1 text-xs font-medium cursor-pointer transition-all ${
                      labMode === 'moore'
                        ? 'bg-[#B8783A] text-white'
                        : 'text-[#565F66] dark:text-[#A4AAB0] hover:text-[#252B30]'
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
                      <span className="font-mono font-bold text-[#B8783A] dark:text-[#D49A5E] tabular-nums">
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
                      className="w-full accent-[#B8783A] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-3 text-xs">
                    <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] p-3 space-y-1">
                      <div className="font-semibold text-[#565F66] dark:text-[#A4AAB0]">R610 (2010)</div>
                      <div className="font-mono text-base font-bold text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                        {legacyServersNeeded} {lang === 'ar' ? 'خوادم' : 'servers'}
                      </div>
                      <div className="font-mono text-[11px] text-[#B8783A] dark:text-[#D49A5E] tabular-nums">
                        {legacyWatts.toLocaleString()} W
                      </div>
                    </div>

                    <div className="rounded border border-[#B8783A]/60 dark:border-[#D49A5E]/50 bg-[#F5F3EE] dark:bg-[#14181D] p-3 space-y-1">
                      <div className="font-semibold text-[#40566B] dark:text-[#D49A5E]">R7615 (2023/2024)</div>
                      <div className="font-mono text-base font-bold text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                        {modernServersNeeded} {lang === 'ar' ? 'خادم' : 'server'}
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
                      <span className="font-mono font-semibold text-[#B8783A] dark:text-[#D49A5E] tabular-nums">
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
                      className="w-full accent-[#B8783A] cursor-pointer"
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
                <span className="font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                  {lang === 'ar' ? 'مرجع الحسابات: ' : 'Calculation Basis: '}
                </span>
                {labMode === 'servers'
                  ? 'SPECpower_ssj2008 — Dell PowerEdge R610 (914,076 ops @ 244W) vs. R7615 (13,079,941 ops @ 341W)'
                  : 'Gordon E. Moore, IEDM (1975) — ~24-month doubling cycle'}
              </div>
            </aside>
          )}
        </div>
      </MotionSection>

      {/* Scientific Empirical Baseline Table (Zoomable) */}
      {siteConfig.showBaselineTable && (
        <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
              {lang === 'ar' ? 'الجدول 0.1' : 'Table 0.1'}
            </p>
            <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'المؤشرات المرجعية الأساسية للدراسة ومصادرها'
                : 'Core Empirical Baseline Metrics & Sources'}
            </h2>
          </div>

          <ZoomableBox
            subtitle={lang === 'ar' ? 'الجدول 0.1 · البيانات المرجعية' : 'Table 0.1 · Empirical Metrics'}
            title={
              lang === 'ar'
                ? 'المؤشرات المرجعية الأساسية للدراسة ومصادرها'
                : 'Core Empirical Baseline Metrics & Sources'
            }
            buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
          >
            <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
              <table className="w-full min-w-[660px] text-start text-xs sm:text-sm">
                <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  <tr>
                    <th className="px-4 sm:px-5 py-3 text-start font-semibold">
                      {lang === 'ar' ? 'المؤشر العلمي' : 'Scientific Indicator'}
                    </th>
                    <th className="px-4 sm:px-5 py-3 text-start font-semibold">
                      {lang === 'ar' ? 'القيمة الموثقة' : 'Verified Value'}
                    </th>
                    <th className="px-4 sm:px-5 py-3 text-start font-semibold">
                      {lang === 'ar' ? 'طبيعة البيانات' : 'Data Classification'}
                    </th>
                    <th className="px-4 sm:px-5 py-3 text-start font-semibold">
                      {lang === 'ar' ? 'المرجع الرئيسي' : 'Primary Source'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                  {baselineTable.map((row, i) => (
                    <tr key={i} className="hover:bg-[#F5F3EE] dark:hover:bg-[#232932]">
                      <td className="px-4 sm:px-5 py-3.5 font-medium text-[#252B30] dark:text-[#EAE6DD]">
                        {t(row.indicator, lang)}
                      </td>
                      <td className="px-4 sm:px-5 py-3.5 font-mono text-xs font-semibold tabular-nums text-[#B8783A] dark:text-[#D49A5E]">
                        {row.value}
                      </td>
                      <td className="px-4 sm:px-5 py-3.5 text-xs text-[#78918A] font-medium">
                        {t(row.classification, lang)}
                      </td>
                      <td className="px-4 sm:px-5 py-3.5 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                        {row.source}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ZoomableBox>

          <SourceReferenceBar
            sources={[
              { label: 'SPECpower_ssj2008', url: 'https://www.spec.org/power_ssj2008/results/power_ssj2008.html' },
              { label: 'IEA (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              { label: 'LBNL (2024)', url: 'https://eta-publications.lbl.gov/publications/2024-united-states-data-center-energy' },
              { label: 'IEEE Moore (1965)', url: 'https://ieeexplore.ieee.org/document/4785860' },
            ]}
          />
        </MotionSection>
      )}

      {/* Interactive Five Research Chapters Index */}
      {visibleChapters.length > 0 && (
        <MotionSection id="section-index" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-3 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'فهرس البحث التفاعلي' : 'Interactive Monograph Index'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'استكشف محاور البحث وأقسامه' : 'Explore Chapters, Metrics & Reflections'}
              </h2>
            </div>

            {/* Interactive Filter Tabs + Quick Keyword Filter */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="inline-flex items-center gap-1 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-1">
                <Filter className="mx-1.5 h-3.5 w-3.5 text-[#B8783A] dark:text-[#D49A5E] shrink-0" />
                {(
                  [
                    { id: 'all', label: { ar: 'الكل', en: 'All' } },
                    { id: 'silicon', label: { ar: 'السيليكون والفيزياء', en: 'Silicon & Physics' } },
                    { id: 'systems', label: { ar: 'الخوادم والسحابة', en: 'Servers & AI' } },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setIndexFilter(tab.id)}
                    className={`min-h-[34px] rounded-sm px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      indexFilter === tab.id
                        ? 'bg-[#B8783A] text-white'
                        : 'text-[#565F66] dark:text-[#A4AAB0] hover:text-[#252B30] dark:hover:text-[#EAE6DD]'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#565F66] dark:text-[#A4AAB0]" />
                <input
                  type="search"
                  value={indexQuery}
                  onChange={(e) => setIndexQuery(e.target.value)}
                  placeholder={lang === 'ar' ? 'تصفية الفهرس...' : 'Filter index...'}
                  aria-label={lang === 'ar' ? 'تصفية فهرس البحث' : 'Filter research index'}
                  className="min-h-[40px] w-full sm:w-48 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] ps-8 pe-3 text-xs text-[#252B30] dark:text-[#EAE6DD] placeholder:text-[#788088] focus:border-[#B8783A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#D8D3C8] dark:divide-[#2C333B] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            {filteredChapters.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar'
                  ? 'لا توجد محاور مطابقة لعبارة البحث في الفهرس.'
                  : 'No chapters match your current index filter.'}
              </div>
            ) : (
              filteredChapters.map((cid) => {
                const index = visibleChapters.indexOf(cid);
                const chapter = siteConfig.chapters[cid];
                const author = siteConfig.members.find((m) => m.chapterId === cid);
                const meta = chapterMeta[cid];
                const sectionNum = String(index + 1).padStart(2, '0');
                const isExpanded = expandedChapter === cid;

                return (
                  <div key={cid} className="transition-colors hover:bg-[#F5F3EE]/60 dark:hover:bg-[#202630]">
                    <div className="grid items-center gap-4 p-4 sm:p-6 md:grid-cols-12">
                      <div className="md:col-span-3 space-y-1">
                        <span className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                          {lang === 'ar' ? `المحور ${sectionNum}` : `Chapter ${sectionNum}`}
                          {author
                            ? ` · ${lang === 'ar' ? `إعداد: ${author.nameAr}` : `By: ${author.nameEn}`}`
                            : ''}
                        </span>
                        <p className="text-xs font-medium text-[#40566B] dark:text-[#78918A]">
                          {chapter.subtitle[lang]}
                        </p>
                      </div>

                      <div className="md:col-span-6 space-y-1">
                        <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                          {chapter.title[lang]}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
                          {chapter.deliverables[lang]}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                        <button
                          type="button"
                          onClick={() => setExpandedChapter(isExpanded ? null : cid)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-xs font-medium text-[#565F66] dark:text-[#B8BEC4] hover:border-[#B8783A] hover:text-[#252B30] dark:hover:text-[#EAE6DD] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                        >
                          <span>{isExpanded ? (lang === 'ar' ? 'إخفاء' : 'Hide') : (lang === 'ar' ? 'معاينة' : 'Preview')}</span>
                          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateTo(cid)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#40566B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B8783A] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                        >
                          <span>{lang === 'ar' ? 'فتح القسم' : 'Open Section'}</span>
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#E5E0D6] dark:border-[#252B33] bg-[#ECE9E2]/45 dark:bg-[#14181D]/65 px-4 py-4 sm:px-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="space-y-1.5">
                            <p className="font-mono text-[11px] font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                              {lang === 'ar' ? 'أبرز محاور ومؤشرات القسم:' : 'Key Topics & Documented Highlight:'}{' '}
                              <span dir="ltr" className="text-[#40566B] dark:text-[#EAE6DD]">
                                {meta.keyMetric[lang]}
                              </span>
                            </p>
                            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#565F66] dark:text-[#B8BEC4]">
                              {meta.takeaways[lang].map((point, i) => (
                                <li key={i} className="inline-flex items-center gap-1.5">
                                  <span className="font-mono text-[#B8783A] dark:text-[#D49A5E]">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            type="button"
                            onClick={() => navigateTo(cid)}
                            className="self-start sm:self-center text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E] hover:underline whitespace-nowrap cursor-pointer"
                          >
                            {lang === 'ar' ? 'الانتقال الكامل للمحور ←' : 'Go to Full Chapter →'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Interactive Anchor Bar to Research Reflections & Closing */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-4 py-3 text-xs">
            <span className="font-semibold text-[#40566B] dark:text-[#D49A5E]">
              {lang === 'ar' ? 'انتقال سريع لأقسام التقييم والخاتمة:' : 'Quick Jump to Reflections & Closing:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('section-challenges')}
                className="min-h-[36px] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-1.5 font-medium text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'ar' ? 'التحديات التي واجهتنا' : 'Challenges Faced'}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('section-learnings')}
                className="min-h-[36px] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-1.5 font-medium text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'ar' ? 'ما الذي تعلمناه؟' : 'What We Learned'}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('section-conclusion')}
                className="min-h-[36px] rounded bg-[#B8783A]/15 border border-[#B8783A]/50 px-3 py-1.5 font-semibold text-[#B8783A] dark:text-[#D49A5E] hover:bg-[#B8783A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'ar' ? 'رأي فريق البحث والخاتمة' : 'Team Opinion & Closing'}
              </button>
            </div>
          </div>
        </MotionSection>
      )}

      {/* Three New Academic Sections: Challenges, Learnings & Team Conclusion */}
      <ResearchReflectionsSection />

      {/* Custom CMS Sections placed on Homepage */}
      <CustomSectionsRenderer placement="home" />
    </div>
  );
};

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';
import { IMAGES, R7615_LOAD_CURVE, SERVER_COMPARISON_SUMMARY } from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { ServerComparisonDiagram } from '../components/TechnicalDiagrams.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ChapterSequentialFooter, ChapterTopBar } from '../components/ChapterNavigation.tsx';

export const ServerComparisonPage: React.FC = () => {
  const { lang, siteConfig, resolveImage } = useApp();
  const { legacy, modern } = SERVER_COMPARISON_SUMMARY;

  const opsMultiplier = (modern.peakOps / legacy.peakOps).toFixed(1);
  const efficiencyMultiplier = (modern.overallScore / legacy.overallScore).toFixed(1);
  const powerRatio = (modern.peakPowerW / legacy.peakPowerW).toFixed(2);

  const directCompareChart = [
    {
      metric: lang === 'ar' ? 'الكفاءة الكلية (ssj_ops/W)' : 'Overall Efficiency (ssj_ops/W)',
      'PowerEdge R610 (2010)': legacy.overallScore,
      'PowerEdge R7615 (2024)': modern.overallScore,
    },
  ];

  const powerCompareChart = [
    {
      state: lang === 'ar' ? 'السكون النشط' : 'Active Idle',
      'PowerEdge R610 (2010)': legacy.idlePowerW,
      'PowerEdge R7615 (2024)': modern.idlePowerW,
    },
    {
      state: lang === 'ar' ? 'الحمل الكامل (100%)' : '100% Load',
      'PowerEdge R610 (2010)': legacy.peakPowerW,
      'PowerEdge R7615 (2024)': modern.peakPowerW,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <ChapterTopBar chapterId="servers" />
        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {siteConfig.chapters.servers.title[lang]}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'دراسة مقارنة بين خادم Dell PowerEdge R610 (مايو 2010) وخادم Dell PowerEdge R7615 الحديث، استنادًا حصريًا إلى النتائج الرسمية المنشورة في قاعدة بيانات SPECpower_ssj2008.'
            : 'Evidence-based comparison between Dell PowerEdge R610 (May 2010) and Dell PowerEdge R7615 using strictly verified SPECpower_ssj2008 submissions.'}
        </p>
      </header>

      {/* Distinct Editorial Layout 4: Dossier Split (Exploded Server Cutaway + Quantitative Table 4.1) */}
      <section className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <VisualFrame
            src={resolveImage('serverChassis', IMAGES.serverChassis)}
            figureNumber={lang === 'ar' ? 'لوحة 4.1' : 'Plate 4.1'}
            alt={
              lang === 'ar'
                ? 'مقطع تفكيكي توضيحي لخادم 1U حديث يظهر المعالج النحاسي و12 شريحة DDR5 وموجهات الهواء ومزودات الطاقة'
                : 'Exploded 1U enterprise server cutaway showing chiplet CPU heatsink, 12 DDR5 DIMMs, airflow shrouds, PWM fans, and Titanium PSUs'
            }
            caption={
              lang === 'ar'
                ? 'التشريح الداخلي للخادم الحديث: معالج واحد عالي الكثافة، قنوات DDR5، موجهات تدفق الهواء، ومراوح PWM مع مزودات Titanium فائقة الكفاءة.'
                : 'Exploded 1U chassis architecture: single high-density CPU socket, 12-channel DDR5, directed airflow baffles, PWM fans, and Titanium PSUs.'
            }
            aspectClass="aspect-[4/3]"
          />

          <ServerComparisonDiagram lang={lang} />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
                {lang === 'ar' ? 'الجدول 4.1 · مقارنة كمية' : 'Table 4.1 · Quantitative Comparison'}
              </p>
              <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'نتائج SPECpower_ssj2008 الرسمية' : 'Official SPECpower_ssj2008 Metrics'}
              </h2>
            </div>
            <a
              href={modern.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#40566B] dark:text-[#C18B61] hover:underline"
            >
              <span>SPEC.org Database</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <ZoomableBox
            subtitle={lang === 'ar' ? 'الجدول 4.1 · مقارنة كمية' : 'Table 4.1 · Quantitative Comparison'}
            title={lang === 'ar' ? 'نتائج SPECpower_ssj2008 الرسمية' : 'Official SPECpower_ssj2008 Metrics'}
            buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
          >
            <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
              <table className="w-full min-w-[580px] text-start text-xs sm:text-sm">
                <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  <tr>
                    <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'المعيار القياسي' : 'Benchmark Metric'}</th>
                    <th className="px-4 py-3 text-start font-semibold">PowerEdge R610 (2010)</th>
                    <th className="px-4 py-3 text-start font-semibold">PowerEdge R7615 (Modern)</th>
                    <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'النسبة' : 'Ratio'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'سنة الإصدار والاعتماد الموثق' : 'Publication Year & Source'}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#565F66] dark:text-[#B8BEC4]">{legacy.year} (SPECpower)</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#252B30] dark:text-[#EAE6DD]">{modern.year} (SPECpower)</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">~13–14 yrs</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'المعالج (CPU)' : 'Processor'}</td>
                    <td className="px-4 py-3 text-xs text-[#565F66] dark:text-[#B8BEC4]">{legacy.cpu}</td>
                    <td className="px-4 py-3 text-xs text-[#252B30] dark:text-[#EAE6DD]">{modern.cpu}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">32nm → 5nm</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'النوى / الخيوط' : 'Cores / Threads'}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">12C / 24T</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">128C / 256T</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#B8783A] dark:text-[#D49A5E]">10.7×</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'سعة الذاكرة (RAM)' : 'Memory'}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{legacy.memory}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{modern.memory}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">93.8×</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'العمليات/ثانية @ 100%' : 'Throughput @ 100%'}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{legacy.peakOps.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums">{modern.peakOps.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#B8783A] dark:text-[#D49A5E]">{opsMultiplier}×</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'القدرة عند الحمل 100%' : 'Power @ 100% Load'}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{legacy.peakPowerW} W</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{modern.peakPowerW} W</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{powerRatio}×</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">{lang === 'ar' ? 'قدرة السكون النشط' : 'Active Idle Power'}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{legacy.idlePowerW} W</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{modern.idlePowerW} W</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">1.19×</td>
                  </tr>
                  <tr className="bg-[#ECE9E2]/60 dark:bg-[#14181D]">
                    <td className="px-4 py-3 font-bold">{lang === 'ar' ? 'الكفاءة الإجمالية (ssj_ops/W)' : 'Overall Score (ssj_ops/W)'}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums">{legacy.overallScore.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums text-[#B8783A] dark:text-[#D49A5E]">{modern.overallScore.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums text-[#78918A]">{efficiencyMultiplier}×</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ZoomableBox>

          <SourceReferenceBar
            sources={[
              { label: 'SPECpower PowerEdge R610 (2010)', url: legacy.sourceUrl },
              { label: 'SPECpower PowerEdge R7615 (2024)', url: modern.sourceUrl },
            ]}
          />
        </div>
      </section>

      {/* Table 4.2: Qualitative Architectural Comparison */}
      <MotionSection className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
            {lang === 'ar' ? 'الجدول 4.2 · مقارنة نوعية' : 'Table 4.2 · Qualitative Architectural Evaluation'}
          </p>
          <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'الفروق المعمارية والنوعية المفسِّرة لفجوة الكفاءة'
              : 'Qualitative Architectural Factors Behind the 10.1× Efficiency Gain'}
          </h2>
        </div>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'الجدول 4.2 · مقارنة نوعية' : 'Table 4.2 · Qualitative Architectural Evaluation'}
          title={
            lang === 'ar'
              ? 'الفروق المعمارية والنوعية المفسِّرة لفجوة الكفاءة'
              : 'Qualitative Architectural Factors Behind the 10.1× Efficiency Gain'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
        >
          <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            <table className="w-full min-w-[650px] text-start text-sm">
              <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                <tr>
                  <th className="px-5 py-3 text-start font-semibold">{lang === 'ar' ? 'البُعد المعماري' : 'Dimension'}</th>
                  <th className="px-5 py-3 text-start font-semibold">2010 (PowerEdge R610)</th>
                  <th className="px-5 py-3 text-start font-semibold">Modern (PowerEdge R7615)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33] text-xs leading-6">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'طوبولوجيا المقابس' : 'Socket Topology'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'معالجان منفصلان (Dual-Socket) عبر رابط QPI، ما يضيف زمن تأخير وطاقة ربط إضافية.'
                      : 'Dual-socket NUMA system requiring inter-chip QPI links and duplicated chipset overhead.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? 'مقبس واحد عالي الكثافة (128 نواة بتقنية Chiplets) يجمع قوة عدة خوادم قديمة في وحدة واحدة.'
                      : 'Single-socket chiplet architecture packing 128 cores with zero cross-socket power penalty.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'نظام التبريد وتدفق الهواء' : 'Cooling & Thermal Airflow'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'مراوح هوائية قياسية بدورات مرتفعة لتبريد مقبسين منفصلين ومكونات لوحة متناثرة، مما يرفع استهلاك طاقة المراوح مع الحرارة.'
                      : 'Dual-socket heat dispersion cooled by higher-RPM chassis fans and wider thermal losses across older VRMs.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? 'توجيه هوائي دقيق (Airflow Baffles) ومراوح PWM متعددة المناطق تستجيب لحظيًا لحساسات الحرارة دون هدر طاقة زائد.'
                      : 'Directed multi-zone PWM airflow shrouds and dynamic thermal feedback minimizing cooling fan parasitic wattage.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'التصميم الداخلي للهيكل والعتاد' : 'Internal Chassis & Board Design'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'لوحة أم تقليدية مع جسر شمالي/جنوبي منفصل، وأقراص دوارة أو SSD قديمة، ومزودات طاقة بكفاءة أقل.'
                      : 'Split Northbridge/Southbridge chipset topology, legacy storage bays, and lower-efficiency power conversion stages.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? 'تصميم متكامل على مقبس واحد (SoC) مع منافذ PCIe Gen5 ومزودات طاقة فائقة الكفاءة (Titanium/Platinum حتى 96%) تقلل الفقد الكهربائي.'
                      : 'Integrated single-socket SoC layout with PCIe Gen5, modular drive backplanes, and Titanium/Platinum high-efficiency PSUs.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'البرمجيات وتقنيات إدارة الطاقة' : 'Software & Power Management'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'دعم أساسي لحالات ACPI P-States القديمة ومجدولات أنظمة تشغيل محدودة في وضع النوى الخاملة في سكون عميق.'
                      : 'Basic ACPI P-state scaling with limited core-level idle parking in legacy OS and JVM schedulers.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? 'حالات سكون عميقة لكل نواة (CC6)، بوابات طاقة، تحديد سقف الطاقة البرمجي (Power Capping)، ومجدولات أنظمة تشغيل حديثة تراعي كفاءة الواط.'
                      : 'Granular per-core CC6 sleep states, telemetry-driven OS power governors, power capping, and energy-aware scheduling.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'إدارة الطاقة والتردد (DVFS)' : 'Power & Frequency Scaling'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'تحكم خشن نسبيًا في حالات السكون وترددات العمل، مع بقاء جزء كبير من المكونات نشطًا عند الحمل المنخفض.'
                      : 'Coarser C-states and DVFS steps; idle overhead stays relatively high relative to peak output.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? 'بوابات طاقة دقيقة لكل نواة (Per-core power gating) مع الحفاظ على سكون قريب من 74 واط رغم 128 نواة و2.25 تيرابايت RAM.'
                      : 'Fine-grained per-core DVFS & power gating keeping active idle at just 74 W despite 128 cores and 2.25 TB RAM.'}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar' ? 'كفاءة الذاكرة والوحدة' : 'Memory & Rack Consolidation'}
                  </td>
                  <td className="px-5 py-3.5 text-[#565F66] dark:text-[#B8BEC4]">
                    {lang === 'ar'
                      ? 'ذاكرة DDR3 بتردد 1333 MT/s واستهلاك أعلى لكل غيغابايت، ما يتطلب ~14 خادمًا لمضاهاة قدرة خادم حديث واحد.'
                      : 'DDR3-1333 subsystem; ~14 R610 units would be needed to match the peak SSJ throughput of one R7615.'}
                  </td>
                  <td className="px-5 py-3.5 text-[#252B30] dark:text-[#EAE6DD]">
                    {lang === 'ar'
                      ? '12 قناة DDR5 مما يقلل عدد الخوادم والمساحة والتبريد في مركز البيانات لنفس حجم العمل.'
                      : '12-channel DDR5 consolidates legacy racks drastically, cutting facility cooling and floor footprint.'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ZoomableBox>

        <SourceReferenceBar
          sources={[
            { label: 'SPECpower_ssj2008 Official Results', url: modern.sourceUrl },
            {
              label: 'AMD EPYC 9004 Architecture Briefs',
              url: 'https://www.amd.com/en/products/processors/server/epyc/9004-series.html',
            },
          ]}
        />
      </MotionSection>

      {/* Figures 4.1 & 4.2 */}
      <MotionSection className="grid gap-8 lg:grid-cols-2">
        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 4.1' : 'Fig. 4.1'}
          title={lang === 'ar' ? 'مقارنة الكفاءة الكلية واستهلاك الطاقة (W)' : 'Overall Efficiency & Power Consumption Comparison'}
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 4.1' : 'Fig. 4.1'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'مقارنة الكفاءة الكلية واستهلاك الطاقة (W)' : 'Overall Efficiency & Power Consumption Comparison'}
              </h3>
            </div>
            <div className="h-52 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={directCompareChart} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="metric" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#565F66" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D8D3C8', color: '#252B30', fontSize: '12px' }} />
                  <Bar dataKey="PowerEdge R610 (2010)" fill="#78918A" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="PowerEdge R7615 (2024)" fill="#40566B" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="h-48 w-full border-t border-[#E5E0D6] dark:border-[#252B33] pt-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={powerCompareChart} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="state" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#565F66" fontSize={11} unit=" W" />
                  <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D8D3C8', color: '#252B30', fontSize: '12px' }} />
                  <Bar dataKey="PowerEdge R610 (2010)" fill="#78918A" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="PowerEdge R7615 (2024)" fill="#B8783A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'ارتفعت الكفاءة 10.1× مع زيادة قدرة الذروة 39.8% فقط (244 إلى 341 واط).'
                : 'Efficiency improved 10.1× with only 39.8% higher peak power (244 W to 341 W).'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'SPECpower R610 (2010)', url: legacy.sourceUrl },
                { label: 'SPECpower R7615 (2024)', url: modern.sourceUrl },
              ]}
            />
          </figure>
        </ZoomableBox>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 4.2' : 'Fig. 4.2'}
          title={
            lang === 'ar'
              ? 'منحنى الكفاءة للخادم الحديث عبر مستويات الحمل (10%–100%)'
              : 'Modern Server Efficiency Curve Across Target Loads (10%–100%)'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 4.2' : 'Fig. 4.2'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'منحنى الكفاءة للخادم الحديث عبر مستويات الحمل (10%–100%)'
                  : 'Modern Server Efficiency Curve Across Target Loads (10%–100%)'}
              </h3>
            </div>
            <div className="h-80 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[...R7615_LOAD_CURVE].reverse()} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="load" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#40566B" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D8D3C8', color: '#252B30', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="opsPerWatt" name="ssj_ops / Watt" stroke="#B8783A" strokeWidth={2.5} dot={{ r: 3.5, fill: '#B8783A' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'يتضح استقرار الكفاءة العالية للخادم الحديث بين 60% و100% من الحمل التشغيلي. اقتصرنا لخادم 2010 على نقطتي 100% والسكون المنشورتين دون استيفاء قيم غير موثقة.'
                : 'R7615 maintains peak efficiency across 60%–100% utilization. Note: For R610, only verified 100% and idle points are tabulated without interpolation.'}
            </figcaption>
            <SourceReferenceBar
              sources={[{ label: 'SPECpower_ssj2008 Load Curve (R7615)', url: modern.sourceUrl }]}
            />
          </figure>
        </ZoomableBox>
      </MotionSection>

      <ChapterSequentialFooter chapterId="servers" />
    </div>
  );
};

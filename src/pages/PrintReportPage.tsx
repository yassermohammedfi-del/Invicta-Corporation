import React, { useEffect, useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { ChapterId, useApp } from '../contexts/AppContext.tsx';
import {
  ACCELERATOR_COMPARISON,
  DIGITAL_DEMAND_TIMELINE,
  PROCESSOR_ERAS,
  REFERENCES_LIST,
  SERVER_COMPARISON_SUMMARY,
  TRANSISTOR_GROWTH_DATA,
  US_DATACENTER_LBNL,
  t,
} from '../data/researchData.ts';

interface SurveySummary {
  totalResponses: number;
  avgDailyCloudHours: number;
  avgConnectedDevices: number;
  avgEnergyAwareness: number;
  efficiencyPreferencePct: number;
  firstResponseAt?: string | null;
  lastResponseAt?: string | null;
}

export const PrintReportPage: React.FC = () => {
  const { lang, siteConfig, updateSiteConfig } = useApp();
  const [includeCover, setIncludeCover] = useState(true);
  const [includeChapters, setIncludeChapters] = useState(true);
  const [includeConclusion, setIncludeConclusion] = useState(true);
  const [includeSurvey, setIncludeSurvey] = useState(true);
  const [includeReferences, setIncludeReferences] = useState(true);
  const [surveySummary, setSurveySummary] = useState<SurveySummary | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/survey/summary')
      .then((r) => (r.ok ? r.json() : null))
      .then((surveyData) => {
        if (active && surveyData && typeof surveyData.totalResponses === 'number') {
          setSurveySummary(surveyData as SurveySummary);
        }
      })
      .catch(() => {
        // Silent fallback in print view
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadHtml = () => {
    const reportEl = document.getElementById('printable-monograph-sheet');
    if (!reportEl) return;

    const rawTitle =
      lang === 'ar'
        ? `${siteConfig.projectCode} — ${siteConfig.heroTitleAr}`
        : `${siteConfig.projectCode} — ${siteConfig.heroTitleEn}`;
    const docTitle = rawTitle
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const htmlContent = `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8" />
  <title>${docTitle}</title>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'IBM Plex Sans Arabic', 'IBM Plex Sans', sans-serif; color: #1d2226; background: #ffffff; margin: 32px auto; max-width: 920px; line-height: 1.75; font-size: 13px; }
    h1 { font-size: 24px; margin: 8px 0; }
    h2 { font-size: 18px; border-bottom: 1px solid #d8d3c8; padding-bottom: 6px; margin-top: 28px; color: #252b30; }
    h3 { font-size: 15px; margin-top: 16px; color: #40566b; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 12px; }
    th, td { border: 1px solid #d8d3c8; padding: 7px 10px; text-align: start; }
    th { background: #f3f1ec; font-weight: 700; }
    svg { max-width: 100%; height: auto; }
    @media print { body { margin: 12mm; } .page-break { page-break-before: always; } }
  </style>
</head>
<body>
  ${reportEl.innerHTML}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `computing-beyond-research-report-${lang}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const { legacy, modern } = SERVER_COMPARISON_SUMMARY;
  const activeChapters = (siteConfig.chapterOrder || ['evolution', 'energy', 'demand', 'servers', 'accelerators']).filter(
    (cid) => !siteConfig.deletedChapters.includes(cid) && siteConfig.chapters[cid]?.visible !== false
  );

  const getChapterAuthorLine = (cid: ChapterId, indexNum: string) => {
    const assigned = siteConfig.members.find((m) => m.chapterId === cid);
    if (assigned) {
      return lang === 'ar'
        ? `المحور ${indexNum} · إعداد: ${assigned.nameAr}`
        : `Chapter ${indexNum} · Prepared by: ${assigned.nameEn}`;
    }
    return lang === 'ar'
      ? `المحور ${indexNum} · ${siteConfig.teamNameAr}`
      : `Chapter ${indexNum} · ${siteConfig.teamNameEn}`;
  };

  const renderChapterSection = (cid: ChapterId) => {
    switch (cid) {
      case 'evolution':
        return (
          <section key={cid} className="space-y-4 break-inside-avoid-page">
            <div className="border-b border-[#D8D3C8] pb-2">
              <p className="font-mono text-xs text-[#C18B61]">
                {getChapterAuthorLine('evolution', '01')}
              </p>
              <h2 className="text-xl font-bold text-[#1E2429]">
                {siteConfig.chapters.evolution.title[lang]}
              </h2>
            </div>
            <p className="text-xs leading-7 text-[#454E54]">
              {siteConfig.chapters.evolution.deliverables[lang]}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                <thead className="bg-[#F3F1EC]">
                  <tr>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'الحقبة' : 'Era'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'النظام المرجعي' : 'Reference System'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'الحجم الفيزيائي' : 'Size / Node'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'استهلاك الطاقة' : 'Power Draw'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'الطاقة لكل عملية (تقدير)' : 'Energy / Operation (Est.)'}</th>
                  </tr>
                </thead>
                <tbody>
                  {PROCESSOR_ERAS.map((era) => (
                    <tr key={era.id}>
                      <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">
                        {era.period} · {t(era.title, lang)}
                      </td>
                      <td className="border border-[#D8D3C8] px-3 py-2">{era.representativeSystem}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{era.physicalFootprint}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{era.powerDraw}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2">{t(era.energyPerComputation, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[#565F66]">
              <strong className="text-[#40566B]">{lang === 'ar' ? 'مرجع الجدول: ' : 'Table Source: '}</strong>
              ENIAC Reports (UPenn) · IEEE Milestones (1947) · Moore (1965) · NASA AGC · Intel 4004 Archives · SPECpower R7615.
            </p>
          </section>
        );
      case 'energy':
        return (
          <section key={cid} className="space-y-4 break-inside-avoid-page">
            <div className="border-b border-[#D8D3C8] pb-2">
              <p className="font-mono text-xs text-[#C18B61]">
                {getChapterAuthorLine('energy', '02')}
              </p>
              <h2 className="text-xl font-bold text-[#1E2429]">
                {siteConfig.chapters.energy.title[lang]}
              </h2>
            </div>
            <p className="text-xs leading-7 text-[#454E54]">
              {lang === 'ar'
                ? 'قانون مور ملاحظة تجريبية تاريخية لتضاعف الترانزستورات (وليس قانونًا فيزيائيًا). وتخضع القدرة الكهربائية للمعادلة P = C · V² · f + P_leakage؛ وبعد تعذر خفض الجهد نحو 2005 ظهرت تحديات التسرب الكهربائي والحرارة والسيليكون المظلم.'
                : "Moore's Law is a historical empirical trend, not a physical law. CMOS power obeys P = C · V² · f + P_leakage; after voltage scaling stalled ~2005, leakage and heat dissipation created Dark Silicon constraints."}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                <thead className="bg-[#F3F1EC]">
                  <tr>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Year</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Processor</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Actual Transistors</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Theoretical Moore (2yr)</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Node (nm)</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">TDP (W)</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSISTOR_GROWTH_DATA.map((pt) => {
                    const theo = Math.round(2300 * Math.pow(2, (pt.year - 1971) / 2));
                    return (
                      <tr key={pt.processor}>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono">{pt.year}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-semibold">{pt.processor}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{pt.transistors.toLocaleString()}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums text-[#40566B]">{theo.toLocaleString()}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{pt.nodeNm}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{pt.tdpWatts}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[#565F66]">
              <strong className="text-[#40566B]">{lang === 'ar' ? 'مرجع البيانات: ' : 'Data Source: '}</strong>
              Moore (1965) · Dennard et al., IEEE JSSC (1974) · Esmaeilzadeh et al. (Dark Silicon, ISCA 2011) · Intel, AMD &amp; Apple Datasheets.
            </p>
          </section>
        );
      case 'demand':
        return (
          <section key={cid} className="space-y-4 break-inside-avoid-page">
            <div className="border-b border-[#D8D3C8] pb-2">
              <p className="font-mono text-xs text-[#C18B61]">
                {getChapterAuthorLine('demand', '03')}
              </p>
              <h2 className="text-xl font-bold text-[#1E2429]">
                {siteConfig.chapters.demand.title[lang]}
              </h2>
            </div>
            <p className="text-xs leading-7 text-[#454E54]">
              {siteConfig.chapters.demand.deliverables[lang]}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                  <thead className="bg-[#F3F1EC]">
                    <tr>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'السنة' : 'Year'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'كهرباء عالمية (TWh)' : 'Global DC (TWh)'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'المستخدمون (مليار)' : 'Users (B)'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">PUE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIGITAL_DEMAND_TIMELINE.map((row) => (
                      <tr key={row.year}>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono">{row.year}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{row.globalDataCenterTWh}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{row.internetUsersBillions}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{row.avgPue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                  <thead className="bg-[#F3F1EC]">
                    <tr>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'تقرير LBNL الأمريكي' : 'U.S. LBNL Year'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">TWh</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'الحصة من الكهرباء' : 'National Share'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {US_DATACENTER_LBNL.map((row) => (
                      <tr key={row.year}>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono">{row.year}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{row.twh}</td>
                        <td className="border border-[#D8D3C8] px-3 py-1.5 font-mono tabular-nums">{row.sharePct}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-[11px] text-[#565F66]">
              <strong className="text-[#40566B]">{lang === 'ar' ? 'مرجع الإحصاءات: ' : 'Statistics Sources: '}</strong>
              Masanet et al. (Science, 2020) · ITU Facts &amp; Figures (2024) · IEA Energy and AI (2025) · Lawrence Berkeley National Lab (LBNL, Dec 2024).
            </p>
          </section>
        );
      case 'servers':
        return (
          <section key={cid} className="space-y-4 break-inside-avoid-page">
            <div className="border-b border-[#D8D3C8] pb-2">
              <p className="font-mono text-xs text-[#C18B61]">
                {getChapterAuthorLine('servers', '04')}
              </p>
              <h2 className="text-xl font-bold text-[#1E2429]">
                {siteConfig.chapters.servers.title[lang]}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                <thead className="bg-[#F3F1EC]">
                  <tr>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'المعيار (SPECpower_ssj2008)' : 'SPECpower_ssj2008 Metric'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Dell PowerEdge R610 ({legacy.year})</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Dell PowerEdge R7615 ({modern.year})</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">CPU</td>
                    <td className="border border-[#D8D3C8] px-3 py-2">{legacy.cpu}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2">{modern.cpu}</td>
                  </tr>
                  <tr>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">{lang === 'ar' ? 'النوى / الذاكرة' : 'Cores / Memory'}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2">{legacy.coresThreads} · {legacy.memory}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2">{modern.coresThreads} · {modern.memory}</td>
                  </tr>
                  <tr>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">{lang === 'ar' ? 'الأداء الأقصى (100% ssj_ops)' : 'Peak 100% Throughput'}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{legacy.peakOps.toLocaleString()}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono font-bold text-[#40566B]">{modern.peakOps.toLocaleString()} (14.3×)</td>
                  </tr>
                  <tr>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">{lang === 'ar' ? 'القدرة الكهربائية (100% / السكون)' : 'Power (100% / Idle)'}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{legacy.peakPowerW} W / {legacy.idlePowerW} W</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{modern.peakPowerW} W / {modern.idlePowerW} W</td>
                  </tr>
                  <tr>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">{lang === 'ar' ? 'الدرجة الإجمالية (ssj_ops / Watt)' : 'Overall Score (ssj_ops / Watt)'}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono">{legacy.overallScore.toLocaleString()}</td>
                    <td className="border border-[#D8D3C8] px-3 py-2 font-mono font-bold text-[#40566B]">{modern.overallScore.toLocaleString()} (10.1×)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Print-Safe Vector Comparison Bar Graphic */}
            <div className="rounded border border-[#D8D3C8] bg-[#FAF9F6] p-4">
              <div className="mb-2 text-xs font-bold text-[#40566B]">
                {lang === 'ar'
                  ? 'رسم بياني مقارن: كفاءة الأداء لكل واط (ssj_ops / Watt)'
                  : 'Comparative Chart: Server Efficiency (ssj_ops / Watt)'}
              </div>
              <svg viewBox="0 0 540 90" className="w-full max-w-lg" role="img" aria-label="Server efficiency bar chart">
                <text x="8" y="28" fontSize="11" fill="#252B30">R610 (2010): 2,938</text>
                <rect x="170" y="16" width="28" height="16" fill="#C18B61" />
                <text x="8" y="64" fontSize="11" fill="#252B30" fontWeight="bold">R7615 (Modern): 29,782 (10.1×)</text>
                <rect x="170" y="52" width="290" height="16" fill="#40566B" />
              </svg>
            </div>

            <p className="text-[11px] text-[#565F66]">
              <strong className="text-[#40566B]">{lang === 'ar' ? 'المرجع القياسي: ' : 'Benchmark Reference: '}</strong>
              SPECpower_ssj2008 Official Submissions — Dell PowerEdge R610 (May 2010) &amp; Dell PowerEdge R7615 (2023/2024), SPEC.org.
            </p>
          </section>
        );
      case 'accelerators':
        return (
          <section key={cid} className="space-y-4 break-inside-avoid-page">
            <div className="border-b border-[#D8D3C8] pb-2">
              <p className="font-mono text-xs text-[#C18B61]">
                {getChapterAuthorLine('accelerators', '05')}
              </p>
              <h2 className="text-xl font-bold text-[#1E2429]">
                {siteConfig.chapters.accelerators.title[lang]}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                <thead className="bg-[#F3F1EC]">
                  <tr>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'المعيار' : 'Metric'}</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">CPU (EPYC 9654)</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">NVIDIA H100 SXM5</th>
                    <th className="border border-[#D8D3C8] px-3 py-2 text-start">Google TPU v5p</th>
                  </tr>
                </thead>
                <tbody>
                  {ACCELERATOR_COMPARISON.map((row, idx) => (
                    <tr key={idx}>
                      <td className="border border-[#D8D3C8] px-3 py-2 font-semibold">{t(row.metric, lang)}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2">{row.cpuRef}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2">{row.gpuH100}</td>
                      <td className="border border-[#D8D3C8] px-3 py-2">{row.tpuV5p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-7 text-[#454E54]">
              {lang === 'ar'
                ? 'خلاصة التقييم: تتفوق GPU و TPU في المصفوفات الكثيفة وأحمال الذكاء الاصطناعي المتوازية، ولكنها تواجه قيود التكلفة (عشرات الآلاف للوحدة)، ومحدودية مجال الاستخدام، وتعقيد البرمجة (CUDA / XLA)، والتوافق البيني، والحاجة للتبريد السائل عند 450–700 واط.'
                : 'Evaluation Summary: GPUs and TPUs lead in dense parallel tensor compute, yet face limits in capital cost, specialized workload scope, CUDA/XLA software lock-in, chassis compatibility, liquid cooling, and high aggregate wattage (450–700 W).'}
            </p>
            <p className="text-[11px] text-[#565F66]">
              <strong className="text-[#40566B]">{lang === 'ar' ? 'مرجع المسرعات: ' : 'Accelerator Sources: '}</strong>
              NVIDIA H100 Tensor Core Whitepaper (2023) · Google Cloud TPU v5p Documentation · AMD EPYC 9004 Technical Briefs.
            </p>
          </section>
        );
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8 print:max-w-none print:px-0 print:py-0">
      {/* Control Toolbar (Hidden in Print) */}
      <div className="print:hidden space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold text-[#40566B] dark:text-[#C18B61]">
              {siteConfig.projectCode} · {lang === 'ar' ? 'النسخة الورقية الرسمية PDF' : 'OFFICIAL PRINT & PDF EDITION'}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'التقرير البحثي الكامل للطباعة أو الحفظ كملف PDF'
                : 'Complete Scientific Research PDF Report'}
            </h1>
            <p className="text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar'
                ? 'اضغط على «طباعة / حفظ كملف PDF» ثم اختر «Save as PDF» لحفظ الدراسة الكاملة مع الجداول والاستبيان والمراجع.'
                : 'Click "Print / Save as PDF" and choose "Save as PDF" to export the complete research monograph with tables, survey results, and references.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-4 py-2.5 text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD] hover:border-[#40566B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-[#40566B] dark:text-[#C18B61]" />
              <span>{lang === 'ar' ? 'تحميل ملف للطباعة (HTML)' : 'Download Printable File'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#40566B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#334658] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4" />
              <span>{lang === 'ar' ? 'طباعة / حفظ كملف PDF' : 'Print / Save as PDF'}</span>
            </button>
          </div>
        </div>

        {/* Editable School Name Directly Before Printing */}
        <div className="grid gap-3 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'اسم المدرسة على الغلاف (قابل للتعديل الفوري)' : 'School Name on Cover (Editable)'}
            </label>
            <input
              type="text"
              value={siteConfig.schoolNameAr}
              onChange={(e) =>
                updateSiteConfig((prev) => ({ ...prev, schoolNameAr: e.target.value }))
              }
              className="mt-1 w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-xs text-[#252B30] dark:text-[#EAE6DD]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'اسم المدرسة (إنجليزي)' : 'School Name (EN)'}
            </label>
            <input
              type="text"
              value={siteConfig.schoolNameEn}
              onChange={(e) =>
                updateSiteConfig((prev) => ({ ...prev, schoolNameEn: e.target.value }))
              }
              className="mt-1 w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-xs text-[#252B30] dark:text-[#EAE6DD]"
            />
          </div>
        </div>

        {/* Section Inclusion Filters */}
        <div className="flex flex-wrap items-center gap-5 border-t border-[#E5E0D6] dark:border-[#2C333B] pt-4 text-xs">
          <span className="font-semibold text-[#40566B] dark:text-[#C18B61]">
            {lang === 'ar' ? 'الأقسام المشمولة في الطباعة:' : 'Sections Included:'}
          </span>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={includeCover} onChange={(e) => setIncludeCover(e.target.checked)} className="accent-[#40566B]" />
            <span>{lang === 'ar' ? 'الغلاف وفريق البحث' : 'Cover & Team'}</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={includeChapters} onChange={(e) => setIncludeChapters(e.target.checked)} className="accent-[#40566B]" />
            <span>{lang === 'ar' ? 'المحاور العلمية الخمسة' : '5 Research Chapters'}</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={includeSurvey} onChange={(e) => setIncludeSurvey(e.target.checked)} className="accent-[#40566B]" />
            <span>{lang === 'ar' ? 'نتائج الاستطلاع الميداني' : 'Live Survey'}</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={includeConclusion} onChange={(e) => setIncludeConclusion(e.target.checked)} className="accent-[#40566B]" />
            <span>{lang === 'ar' ? 'الخلاصة النهائية' : 'Final Conclusion'}</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={includeReferences} onChange={(e) => setIncludeReferences(e.target.checked)} className="accent-[#40566B]" />
            <span>{lang === 'ar' ? 'المراجع' : 'Bibliography'}</span>
          </label>
        </div>
      </div>

      {/* Printable Academic Paper Sheet */}
      <article
        id="printable-monograph-sheet"
        className="space-y-12 rounded border border-[#D8D3C8] bg-white p-4 text-[#1E2429] sm:p-10 print:border-0 print:p-0"
      >
        {/* 1. Official Monograph Cover Sheet */}
        {includeCover && (
          <section className="space-y-8 border-b-2 border-[#40566B] pb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8D3C8] pb-4 text-xs text-[#565F66]">
              <span className="font-mono font-bold text-[#40566B]">{siteConfig.projectCode}</span>
              <span>{lang === 'ar' ? siteConfig.schoolNameAr : siteConfig.schoolNameEn}</span>
              <span>{lang === 'ar' ? siteConfig.institutionLineAr : siteConfig.institutionLineEn}</span>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#78918A]">
                {lang === 'ar' ? siteConfig.teamNameAr : siteConfig.teamNameEn}
              </p>
              <h1 className="text-2xl font-bold leading-snug text-[#1E2429] sm:text-3xl">
                {lang === 'ar' ? siteConfig.heroTitleAr : siteConfig.heroTitleEn}
              </h1>
              <p className="text-sm leading-7 text-[#454E54]">
                {lang === 'ar' ? siteConfig.heroSummaryAr : siteConfig.heroSummaryEn}
              </p>
              <p className="text-xs font-medium text-[#40566B]">
                {lang === 'ar' ? siteConfig.supervisorNoteAr : siteConfig.supervisorNoteEn}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold text-[#1E2429]">
                {lang === 'ar'
                  ? `أعضاء ${siteConfig.teamNameAr} (فريق البحث الطلابي)`
                  : `${siteConfig.teamNameEn} — Student Research Members`}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#D8D3C8] text-start text-xs">
                  <thead className="bg-[#F3F1EC] text-[#252B30]">
                    <tr>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">#</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'اسم الطالب' : 'Student Name'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'المهمة / المحور' : 'Assignment / Scope'}</th>
                      <th className="border border-[#D8D3C8] px-3 py-2 text-start">{lang === 'ar' ? 'تفاصيل المساهمة' : 'Contribution Details'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siteConfig.members.map((m) => (
                      <tr key={m.id}>
                        <td className="border border-[#D8D3C8] px-3 py-2 font-mono font-semibold text-[#40566B]">{m.numberLabel}</td>
                        <td dir="rtl" className="border border-[#D8D3C8] px-3 py-2 font-bold whitespace-nowrap">
                          {lang === 'ar' ? m.nameAr : `${m.nameAr} (${m.nameEn})`}
                        </td>
                        <td className="border border-[#D8D3C8] px-3 py-2 font-medium text-[#40566B]">
                          {m.chapterId ? siteConfig.chapters[m.chapterId]?.title[lang] : m.roleTitle[lang]}
                        </td>
                        <td className="border border-[#D8D3C8] px-3 py-2 text-[#454E54]">{m.workSummary[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3 rounded border border-[#D8D3C8] bg-[#FAF9F6] p-5">
              <div className="text-xs font-bold text-[#40566B]">
                {lang === 'ar' ? 'السؤال البحثي الرئيسي:' : 'Core Research Question:'}{' '}
                <span className="text-[#1E2429]">
                  {lang === 'ar' ? siteConfig.researchQuestionAr : siteConfig.researchQuestionEn}
                </span>
              </div>
              <p className="text-xs leading-7 text-[#454E54]">
                {lang === 'ar' ? siteConfig.executiveAbstractAr : siteConfig.executiveAbstractEn}
              </p>
            </div>
          </section>
        )}

        {/* 2. Active Scientific Chapters */}
        {includeChapters && (
          <div className="space-y-10">
            {activeChapters.map((cid) => renderChapterSection(cid))}

            {includeSurvey && surveySummary && surveySummary.totalResponses > 0 && (
              <section className="space-y-3 rounded border border-[#D8D3C8] bg-[#FAF9F6] p-5 break-inside-avoid">
                <div className="flex items-center gap-2 text-xs font-bold text-[#40566B]">
                  <FileText className="h-4 w-4" />
                  <span>
                    {lang === 'ar'
                      ? 'ملخص نتائج الاستبيان الميداني الفعلي (Cloud SQL)'
                      : 'Recorded Field Survey Summary (Cloud SQL)'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-5">
                  <div>
                    <div className="text-[#565F66]">{lang === 'ar' ? 'عدد المشاركين' : 'Participants'}</div>
                    <div className="font-mono text-base font-bold text-[#1E2429] tabular-nums">{surveySummary.totalResponses}</div>
                  </div>
                  <div>
                    <div className="text-[#565F66]">{lang === 'ar' ? 'متوسط ساعات السحابة' : 'Avg Cloud Hours/Day'}</div>
                    <div className="font-mono text-base font-bold text-[#1E2429] tabular-nums">{surveySummary.avgDailyCloudHours} h</div>
                  </div>
                  <div>
                    <div className="text-[#565F66]">{lang === 'ar' ? 'متوسط الأجهزة المتصلة' : 'Avg Devices'}</div>
                    <div className="font-mono text-base font-bold text-[#1E2429] tabular-nums">{surveySummary.avgConnectedDevices}</div>
                  </div>
                  <div>
                    <div className="text-[#565F66]">{lang === 'ar' ? 'تفضيل الكفاءة' : 'Efficiency Preference'}</div>
                    <div className="font-mono text-base font-bold text-[#40566B] tabular-nums">{surveySummary.efficiencyPreferencePct}%</div>
                  </div>
                  <div>
                    <div className="text-[#565F66]">{lang === 'ar' ? 'فترة الجمع' : 'Period'}</div>
                    <div className="font-mono text-[11px] font-bold text-[#1E2429] tabular-nums">
                      {surveySummary.firstResponseAt ? surveySummary.firstResponseAt.slice(0, 10) : '—'} →{' '}
                      {surveySummary.lastResponseAt ? surveySummary.lastResponseAt.slice(0, 10) : '—'}
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* 3. Final Research Conclusion Answering Main Research Question */}
        {includeConclusion && (
          <section className="space-y-4 rounded border-2 border-[#40566B] bg-[#FAF9F6] p-6 break-inside-avoid-page">
            <h2 className="text-lg font-bold text-[#1E2429] border-b border-[#D8D3C8] pb-2">
              {lang === 'ar'
                ? 'الخلاصة البحثية النهائية والإجابة عن السؤال البحثي الرئيسي'
                : 'Final Research Conclusion & Answer to the Core Research Question'}
            </h2>
            <p className="text-xs font-bold text-[#40566B]">
              {lang === 'ar' ? siteConfig.researchQuestionAr : siteConfig.researchQuestionEn}
            </p>
            <p className="text-xs leading-7 text-[#454E54]">
              {lang === 'ar'
                ? 'تخلص الدراسة إلى أن استمرار تصغير الترانزستورات خفّض الطاقة المستهلكة لكل عملية حسابية بأكثر من مليون ضعف منذ الأربعينيات، وحسّن كفاءة الخوادم بين 2010 و2024 بنحو 10.1× في معيار SPECpower_ssj2008. ومع ذلك، فإن القيود الفيزيائية للتسرب الكهربائي والحرارة بعد 2005 منعت استمرار الهبوط المجاني في قدرة الشريحة الكلية، كما أدى التوسع السحابي وانتشار الذكاء الاصطناعي إلى ارتفاع الكهرباء العالمية لمراكز البيانات نحو 415 تيراواط ساعة في 2024. لذلك فإن تصغير المعالجات يقلل الطاقة لكل وحدة حسابية لكنه لا يخفض الاستهلاك الإجمالي وحده ما لم يقترن بإدارة طاقة ذكية، تبريد فعال، ومسرعات GPU/TPU مخصصة للأحمال المناسبة فقط.'
                : 'Our study concludes that continued miniaturization reduced energy per operation by over a million-fold since the 1940s and lifted server SPECpower efficiency 10.1× from 2010 to 2024. However, post-2005 leakage and thermal limits prevent automatic reductions in total chip power, while rising cloud and AI demand pushed global data center electricity to 415 TWh in 2024. Miniaturization lowers energy per unit of work, but reducing aggregate server demand requires pairing silicon scaling with power management, PUE cooling optimization, and selective GPU/TPU accelerators.'}
            </p>
          </section>
        )}

        {/* 4. Visible Custom Sections Added in Studio */}
        {(siteConfig.customSections || []).filter((s) => s.visible).length > 0 && (
          <section className="space-y-4 border-t border-[#D8D3C8] pt-6">
            <h2 className="text-lg font-bold text-[#1E2429]">
              {lang === 'ar' ? 'ملاحق وأقسام بحثية إضافية' : 'Additional Research Exhibits'}
            </h2>
            {siteConfig.customSections
              .filter((s) => s.visible)
              .map((sec) => (
                <div key={sec.id} className="rounded border border-[#D8D3C8] bg-[#FAF9F6] p-4 space-y-1.5">
                  <h3 className="text-sm font-bold text-[#40566B]">
                    {lang === 'ar' ? sec.title.ar : sec.title.en}
                  </h3>
                  <p className="whitespace-pre-line text-xs leading-6 text-[#454E54]">
                    {lang === 'ar' ? sec.body.ar : sec.body.en}
                  </p>
                  {sec.referenceLabel && (
                    <p className="text-[11px] text-[#565F66]">
                      {sec.referenceLabel} {sec.referenceUrl ? `— ${sec.referenceUrl}` : ''}
                    </p>
                  )}
                </div>
              ))}
          </section>
        )}

        {/* 5. Academic References with Verified Access Dates */}
        {includeReferences && (
          <section className="space-y-4 border-t-2 border-[#40566B] pt-8 break-inside-avoid-page">
            <h2 className="text-xl font-bold text-[#1E2429]">
              {lang === 'ar' ? 'قائمة المراجع العلمية والوثائق الرسمية' : 'Primary Scientific References'}
            </h2>
            <ol className="list-decimal space-y-2 ps-5 text-xs leading-6 text-[#454E54]">
              {REFERENCES_LIST.map((ref) => (
                <li key={ref.id}>
                  <span className="font-bold text-[#1E2429]">{ref.authorsOrOrg}</span> ({ref.year}).{' '}
                  <em>{ref.title}</em>. {ref.publication}.{' '}
                  <span className="text-[#40566B]">[{ref.supportedTopic[lang]}]</span>{' '}
                  <span className="font-mono text-[11px] text-[#40566B]">{ref.url}</span>{' '}
                  <span className="text-[11px] text-[#78918A]">
                    [{lang === 'ar' ? 'تاريخ الدخول:' : 'Accessed:'}{' '}
                    {ref.accessedDate || siteConfig.referenceAccessDate}]
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </article>
    </div>
  );
};

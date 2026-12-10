import React, { useCallback, useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CheckCircle2, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';
import {
  fetchSurveySummary,
  submitPublicSurvey,
  SurveyPayload,
  SurveySummary,
} from '../lib/dataService.ts';
import {
  DIGITAL_DEMAND_TIMELINE,
  IMAGES,
  US_DATACENTER_LBNL,
} from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { DataCenterPueDiagram } from '../components/TechnicalDiagrams.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ChapterSequentialFooter, ChapterTopBar } from '../components/ChapterNavigation.tsx';

const SERVICE_LABELS: Record<string, { ar: string; en: string }> = {
  ai_assistants: { ar: 'مساعدات الذكاء الاصطناعي', en: 'AI Assistants' },
  video_streaming: { ar: 'بث الفيديو والسحابة', en: 'Video Streaming' },
  cloud_storage: { ar: 'التخزين السحابي', en: 'Cloud Storage' },
  academic_compute: { ar: 'الحوسبة البحثية والبرمجة', en: 'Academic Compute' },
  social_mobile: { ar: 'تطبيقات الهواتف والتواصل', en: 'Mobile & Social' },
};

export const DigitalDemandPage: React.FC = () => {
  const { lang, siteConfig, resolveImage } = useApp();

  const [summary, setSummary] = useState<SurveySummary | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const [respondentRole, setRespondentRole] = useState<SurveyPayload['respondentRole']>('student');
  const [dailyCloudHours, setDailyCloudHours] = useState(5);
  const [aiToolsFrequency, setAiToolsFrequency] = useState<SurveyPayload['aiToolsFrequency']>('daily');
  const [connectedDevices, setConnectedDevices] = useState(3);
  const [primaryDigitalService, setPrimaryDigitalService] =
    useState<SurveyPayload['primaryDigitalService']>('ai_assistants');
  const [energyAwareness, setEnergyAwareness] = useState(4);
  const [prefersEfficiencyOverSpeed, setPrefersEfficiencyOverSpeed] = useState(true);
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const loadSummary = useCallback(async () => {
    setSummaryError(null);
    try {
      const data = await fetchSurveySummary();
      setSummary(data);
    } catch {
      setSummaryError(
        lang === 'ar'
          ? 'تعذر تحميل إحصاءات الاستبيان الميداني حاليًا.'
          : 'Unable to load live survey statistics right now.'
      );
    }
  }, [lang]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedSuccess(false);

    if (dailyCloudHours < 1 || dailyCloudHours > 24) {
      setFormError(
        lang === 'ar'
          ? 'يجب أن تكون ساعات الاستخدام اليومي بين 1 و24 ساعة.'
          : 'Daily usage hours must be between 1 and 24.'
      );
      return;
    }
    if (connectedDevices < 1 || connectedDevices > 25) {
      setFormError(
        lang === 'ar'
          ? 'يجب أن يكون عدد الأجهزة المتصلة بين 1 و25 جهازًا.'
          : 'Connected devices must be between 1 and 25.'
      );
      return;
    }
    if (notes.length > 500) {
      setFormError(
        lang === 'ar'
          ? 'الملاحظات يجب ألا تتجاوز 500 حرف.'
          : 'Notes cannot exceed 500 characters.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const updatedSummary = await submitPublicSurvey({
        respondentRole,
        dailyCloudHours: Number(dailyCloudHours),
        aiToolsFrequency,
        connectedDevices: Number(connectedDevices),
        primaryDigitalService,
        energyAwareness: Number(energyAwareness),
        prefersEfficiencyOverSpeed,
        notes: notes.trim() || undefined,
      });

      setSummary(updatedSummary);
      setSubmittedSuccess(true);
      setNotes('');
    } catch {
      setFormError(
        lang === 'ar'
          ? 'حدث خطأ أثناء إرسال الاستجابة. حاول مرة أخرى.'
          : 'An error occurred while submitting your response.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const demandComparisonRows = [
    {
      metric: { ar: 'مستخدمو الإنترنت عالميًا', en: 'Global Internet Users' },
      y2010: '2.0 Billion',
      y2024: '5.5 Billion (~68% pop.)',
      nature: { ar: 'تقدير مرصود', en: 'Measured Estimate' },
      source: 'ITU Facts & Figures (2010 / 2024)',
    },
    {
      metric: { ar: 'كهرباء مراكز البيانات عالميًا', en: 'Global Data Center Electricity' },
      y2010: '~194 TWh',
      y2024: '415 TWh (~1.5% global)',
      nature: { ar: 'تقدير مرصود (2024)', en: 'Measured Estimate' },
      source: 'Masanet et al., Science (2020); IEA (2025)',
    },
    {
      metric: { ar: 'متوسط كفاءة الطاقة PUE', en: 'Average Industry PUE' },
      y2010: '~2.00',
      y2024: '~1.56',
      nature: { ar: 'مسح صناعي', en: 'Industry Survey' },
      source: 'Uptime Institute Global Survey',
    },
    {
      metric: { ar: 'كهرباء مراكز البيانات الأمريكية', en: 'U.S. Data Center Electricity' },
      y2010: '58 TWh (2014)',
      y2024: '176 TWh (2023 · 4.4%)',
      nature: { ar: 'قياس رسمي', en: 'Measured Report' },
      source: 'Lawrence Berkeley Lab (LBNL, Dec 2024)',
    },
    {
      metric: { ar: 'الطلب العالمي المتوقع (2030)', en: 'Projected Global Demand (2030)' },
      y2010: '—',
      y2024: '~945 TWh (2030 Base)',
      nature: { ar: 'توقع مستقبلي (Projection)', en: 'Projection' },
      source: 'IEA Energy and AI (2025)',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <ChapterTopBar chapterId="demand" />
        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {siteConfig.chapters.demand.title[lang]}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'تحليل كمي لتأثير انتشار الحوسبة السحابية، والذكاء الاصطناعي، والهواتف الذكية والخدمات الرقمية منذ 2010 حتى 2025، ودور مراكز البيانات والخوادم في استيعاب هذا الطلب، إلى جانب الاستطلاع الميداني التفاعلي لقياس أنماط الاستخدام الرقمي.'
            : 'Quantitative analysis of cloud computing, AI, and smartphone/digital service expansion (2010–2025), the role of data centers and servers in absorbing global demand, and our interactive field survey on digital usage patterns.'}
        </p>
      </header>

      {/* Architectural Role of Cloud, AI, Smartphones & Data Centers (2010-2025) */}
      <section className="grid gap-6 md:grid-cols-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 sm:p-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-[#C18B61]">
            {lang === 'ar' ? 'دوافع الطلب الرقمي (2010–2025)' : 'Digital Demand Drivers (2010–2025)'}
          </p>
          <h2 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'أثر السحابة والذكاء الاصطناعي والهواتف الذكية'
              : 'Cloud, AI & Smartphone Service Expansion'}
          </h2>
          <p className="text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
            {lang === 'ar'
              ? 'بين عامي 2010 و2025 ارتفع عدد مستخدمي الإنترنت من 2.0 إلى 5.5 مليار مستخدم مدفوعًا بالهواتف الذكية وبث الفيديو والحوسبة السحابية التي نقلت المعالجة والتخزين من الأجهزة الشخصية إلى الشبكة، ثم أضافت تطبيقات الذكاء الاصطناعي التوليدي والتدريب والاستدلال طلبًا حسابيًا مكثفًا على الخوادم والمسرعات.'
              : 'From 2010 to 2025, internet users climbed from 2.0B to 5.5B via mobile devices, video streaming, and cloud computing, followed by AI training and inference workloads placing intense compute loads on server fleets.'}
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-[#78918A]">
            {lang === 'ar' ? 'البنية التحتية السحابية' : 'Core Infrastructure Role'}
          </p>
          <h2 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'دور مراكز البيانات والخوادم في تلبية الطلب'
              : 'Role of Data Centers & Enterprise Servers'}
          </h2>
          <p className="text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
            {lang === 'ar'
              ? 'تمثل مراكز البيانات العمود الفقري الذي يستضيف آلاف الخوادم المترابطة لتشغيل السحابة والتخزين ونماذج الذكاء الاصطناعي على مدار الساعة. ويقيس معامل PUE نسبة الطاقة الكلية للمركز (بما فيها التبريد والإضاءة والمزودات) إلى طاقة الخوادم وحدها؛ ورغم تحسن هذا المعامل فإن التوسع الكلي رفع الاستهلاك العالمي إلى 415 تيراواط ساعة في 2024.'
              : 'Data centers house clustered server racks, storage arrays, networking switches, and thermal-cooling plants operating 24/7. Facility overhead tracked by PUE improved toward ~1.56, yet total aggregate workloads lifted global data center electricity to ~415 TWh in 2024.'}
          </p>
        </div>
      </section>

      {/* Distinct Editorial Layout 3: Wide Data Center Plate + Comparative Data Table 3.1 */}
      <section className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <VisualFrame
            src={resolveImage('datacenter', IMAGES.datacenter)}
            figureNumber={lang === 'ar' ? 'لوحة 3.1' : 'Plate 3.1'}
            alt={
              lang === 'ar'
                ? 'مقطع توضيحي يربط الهواتف الذكية والسحابة والذكاء الاصطناعي بقاعة خوادم مركز البيانات وتبريده'
                : 'Architectural cutaway linking smartphones, cloud services, and AI models to a hyperscale data center hall'
            }
            caption={
              lang === 'ar'
                ? 'من الهواتف الذكية والذكاء الاصطناعي إلى مراكز البيانات: تتدفق الطلبات الرقمية إلى صفوف الخوادم التي تتطلب تبريدًا هوائيًا مستمرًا وتغذية كهربائية عالية.'
                : 'Digital service pipeline: mobile devices, cloud workloads, and AI compute streaming into cooled hyperscale server aisles.'
            }
            aspectClass="aspect-[16/9]"
          />

          <DataCenterPueDiagram lang={lang} />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'الجدول 3.1' : 'Table 3.1'}
            </p>
            <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'مقارنة مؤشرات الطلب الرقمي والطاقة بين 2010 و2024–2025'
                : 'Digital Demand & Data Center Energy: 2010 vs. 2024–2025'}
            </h2>
          </div>

          <ZoomableBox
            subtitle={lang === 'ar' ? 'الجدول 3.1' : 'Table 3.1'}
            title={
              lang === 'ar'
                ? 'مقارنة مؤشرات الطلب الرقمي والطاقة بين 2010 و2024–2025'
                : 'Digital Demand & Data Center Energy: 2010 vs. 2024–2025'
            }
            buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
          >
            <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
              <table className="w-full min-w-[600px] text-start text-xs sm:text-sm">
                <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                  <tr>
                    <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'المؤشر' : 'Metric'}</th>
                    <th className="px-4 py-3 text-start font-semibold">2010</th>
                    <th className="px-4 py-3 text-start font-semibold">2023–2025 / 2030</th>
                    <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'التصنيف والمصدر' : 'Type & Source'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                  {demandComparisonRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-3 font-medium text-[#252B30] dark:text-[#EAE6DD]">
                        {row.metric[lang]}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#565F66] dark:text-[#A4AAB0]">
                        {row.y2010}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#B8783A] dark:text-[#D49A5E]">
                        {row.y2024}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                        <span className="font-medium text-[#78918A]">{row.nature[lang]}</span> · {row.source}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ZoomableBox>

          <SourceReferenceBar
            sources={[
              { label: 'ITU (2024)', url: 'https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx' },
              { label: 'Masanet et al. (Science 2020)', url: 'https://www.science.org/doi/10.1126/science.aba3758' },
              { label: 'IEA (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              { label: 'LBNL (Dec 2024)', url: 'https://eta-publications.lbl.gov/publications/2024-united-states-data-center-energy' },
            ]}
          />
        </div>
      </section>

      {/* Scientific Figures 3.1 & 3.2 */}
      <MotionSection className="grid gap-8 lg:grid-cols-2">
        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 3.1' : 'Fig. 3.1'}
          title={
            lang === 'ar'
              ? 'استهلاك مراكز البيانات عالميًا (TWh) ومستخدمو الإنترنت (مليار)'
              : 'Global Data Center Electricity (TWh) & Internet Users (Billions)'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 3.1' : 'Fig. 3.1'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'استهلاك مراكز البيانات عالميًا (TWh) ومستخدمو الإنترنت (مليار)'
                  : 'Global Data Center Electricity (TWh) & Internet Users (Billions)'}
              </h3>
            </div>
            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={DIGITAL_DEMAND_TIMELINE} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="year" stroke="#565F66" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#40566B" fontSize={11} unit=" TWh" />
                  <YAxis yAxisId="right" orientation="right" stroke="#78918A" fontSize={11} unit="B" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF9F6',
                      borderColor: '#D8D3C8',
                      color: '#252B30',
                      fontSize: '12px',
                    }}
                  />
                  <Bar yAxisId="left" dataKey="globalDataCenterTWh" name="Data Center TWh" fill="#40566B" radius={[2, 2, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="internetUsersBillions" name="Internet Users (B)" stroke="#B8783A" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'نمت قاعدة مستخدمي الإنترنت من 2.0 إلى 5.5 مليار (2010–2024)، وقفز الطلب الكهربائي من 194 إلى 415 TWh مع توقع 945 TWh في 2030.'
                : 'Internet users expanded from 2.0B to 5.5B (2010–2024) as data center electricity grew from 194 to 415 TWh (945 TWh projected by 2030).'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'Masanet et al. (2020)', url: 'https://www.science.org/doi/10.1126/science.aba3758' },
                { label: 'ITU (2024)', url: 'https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx' },
                { label: 'IEA Energy & AI (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              ]}
            />
          </figure>
        </ZoomableBox>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 3.2' : 'Fig. 3.2'}
          title={
            lang === 'ar'
              ? 'استهلاك مراكز البيانات الأمريكية: القياسات مقابل توقعات 2028'
              : 'U.S. Data Center Electricity: Measured (2014–2023) vs. 2028 Scenarios'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 3.2' : 'Fig. 3.2'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'استهلاك مراكز البيانات الأمريكية: القياسات مقابل توقعات 2028'
                  : 'U.S. Data Center Electricity: Measured (2014–2023) vs. 2028 Scenarios'}
              </h3>
            </div>
            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={US_DATACENTER_LBNL} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="year" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#565F66" fontSize={11} unit=" TWh" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF9F6',
                      borderColor: '#D8D3C8',
                      color: '#252B30',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="twh" name="Electricity (TWh)" fill="#78918A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'ارتفعت حصة مراكز البيانات الأمريكية إلى 176 TWh عام 2023 (4.4% من كهرباء البلاد)، وتتراوح التوقعات لعام 2028 بين 325 و580 TWh.'
                : 'U.S. data centers reached 176 TWh in 2023 (4.4% of national electricity), with 2028 scenarios spanning 325–580 TWh.'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                {
                  label: 'Lawrence Berkeley National Laboratory (LBNL / U.S. DOE, Dec 2024)',
                  url: 'https://eta-publications.lbl.gov/publications/2024-united-states-data-center-energy',
                },
              ]}
            />
          </figure>
        </ZoomableBox>
      </MotionSection>

      {/* Field Survey Form & Live Survey Results Table */}
      <section className="grid gap-10 border-t border-[#D8D3C8] dark:border-[#2C333B] pt-12 lg:grid-cols-12">
        <div className="space-y-6 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D6] dark:border-[#252B33] pb-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
                {lang === 'ar' ? 'الاستبيان الميداني' : 'Field Survey Instrument'}
              </p>
              <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'استمارة قياس أنماط الاستخدام الرقمي والوعي الطاقوي'
                  : 'Digital Service Usage & Energy Awareness Questionnaire'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3.5 py-2 text-xs">
              <Users className="h-4 w-4 text-[#B8783A] dark:text-[#D49A5E] shrink-0" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-[#565F66] dark:text-[#A4AAB0]">
                  {lang === 'ar' ? 'عدد المشاركين في الاستطلاع:' : 'Participants:'}
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-[#252B30] dark:text-[#EAE6DD]">
                  {summary?.totalResponses ?? 0}
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'الصفة الأكاديمية / المهنية' : 'Academic / Professional Role'}
                </span>
                <select
                  value={respondentRole}
                  onChange={(e) => setRespondentRole(e.target.value as SurveyPayload['respondentRole'])}
                  className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-sm text-[#252B30] dark:text-[#EAE6DD]"
                >
                  <option value="student">{lang === 'ar' ? 'طالب' : 'Student'}</option>
                  <option value="researcher">{lang === 'ar' ? 'باحث أكاديمي' : 'Academic Researcher'}</option>
                  <option value="engineer">{lang === 'ar' ? 'مهندس تقني' : 'Engineer'}</option>
                  <option value="faculty">{lang === 'ar' ? 'عضو هيئة تدريس / معلم' : 'Educator / Faculty'}</option>
                  <option value="other">{lang === 'ar' ? 'مشارك آخر' : 'Other'}</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'الخدمة الرقمية الأكثر استخدامًا' : 'Primary Digital Service'}
                </span>
                <select
                  value={primaryDigitalService}
                  onChange={(e) =>
                    setPrimaryDigitalService(e.target.value as SurveyPayload['primaryDigitalService'])
                  }
                  className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-sm text-[#252B30] dark:text-[#EAE6DD]"
                >
                  {Object.entries(SERVICE_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'ساعات الاستخدام السحابي يوميًا (1–24)' : 'Daily Cloud Usage Hours (1–24)'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={dailyCloudHours}
                  onChange={(e) => setDailyCloudHours(Number(e.target.value))}
                  required
                  className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 font-mono text-sm tabular-nums text-[#252B30] dark:text-[#EAE6DD]"
                />
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'عدد الأجهزة المتصلة (1–25)' : 'Connected Devices (1–25)'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={connectedDevices}
                  onChange={(e) => setConnectedDevices(Number(e.target.value))}
                  required
                  className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 font-mono text-sm tabular-nums text-[#252B30] dark:text-[#EAE6DD]"
                />
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'وتيرة استخدام الذكاء الاصطناعي' : 'AI Tools Usage Frequency'}
                </span>
                <select
                  value={aiToolsFrequency}
                  onChange={(e) => setAiToolsFrequency(e.target.value as SurveyPayload['aiToolsFrequency'])}
                  className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-sm text-[#252B30] dark:text-[#EAE6DD]"
                >
                  <option value="never">{lang === 'ar' ? 'نادرًا' : 'Rarely / Never'}</option>
                  <option value="weekly">{lang === 'ar' ? 'أسبوعيًا' : 'Weekly'}</option>
                  <option value="daily">{lang === 'ar' ? 'يوميًا' : 'Daily'}</option>
                  <option value="heavy">{lang === 'ar' ? 'مكثف يوميًا' : 'Heavy Daily'}</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? `الوعي بالأثر الطاقوي (${energyAwareness}/5)` : `Energy Awareness (${energyAwareness}/5)`}
                </span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={energyAwareness}
                  onChange={(e) => setEnergyAwareness(Number(e.target.value))}
                  className="mt-2 w-full accent-[#40566B] cursor-pointer"
                />
              </label>
            </div>

            <label className="flex items-center gap-3 text-xs text-[#252B30] dark:text-[#EAE6DD] cursor-pointer">
              <input
                type="checkbox"
                checked={prefersEfficiencyOverSpeed}
                onChange={(e) => setPrefersEfficiencyOverSpeed(e.target.checked)}
                className="h-4 w-4 accent-[#40566B]"
              />
              <span>
                {lang === 'ar'
                  ? 'أفضّل أولوية كفاءة الطاقة في الحوسبة على حساب الأداء الذروي غير المقيد.'
                  : 'I prioritize computing energy efficiency over unconstrained peak speed.'}
              </span>
            </label>

            <label className="block space-y-1.5 text-xs">
              <span className="block font-medium text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'ملاحظة اختيارية (حتى 500 حرف)' : 'Optional Note (max 500 chars)'}
              </span>
              <textarea
                rows={2}
                maxLength={500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] px-3 py-2 text-sm text-[#252B30] dark:text-[#EAE6DD]"
              />
            </label>

            {formError && (
              <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
                {formError}
              </p>
            )}

            {submittedSuccess && (
              <div className="flex items-center gap-2 rounded border border-[#78918A] bg-[#78918A]/10 p-3 text-xs text-[#252B30] dark:text-[#EAE6DD]">
                <CheckCircle2 className="h-4 w-4 text-[#78918A] shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'شكرًا لمشاركتك! تم تسجيل إجابتك في نتائج الاستطلاع وتحديث الإحصاءات الحية فورًا.'
                    : 'Thank you for participating! Your response has been recorded and live statistics updated.'}
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded bg-[#B8783A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E642D] disabled:opacity-60 transition-all active:scale-[0.98] cursor-pointer"
            >
              {submitting
                ? lang === 'ar'
                  ? 'جاري الإرسال...'
                  : 'Submitting...'
                : lang === 'ar'
                ? 'إرسال الاستبيان'
                : 'Submit Survey'}
            </button>
          </form>
        </div>

        {/* Live Field Survey Results Table */}
        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'الجدول 3.2 · النتائج الميدانية الحية' : 'Table 3.2 · Live Field Survey Results'}
            </p>
            <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? 'ملخص استجابات المشاركين' : 'Field Survey Summary'}
            </h3>
          </div>

          {summaryError && <p className="text-xs text-rose-700 dark:text-rose-400">{summaryError}</p>}

          {summary && summary.totalResponses > 0 ? (
            <div className="space-y-5">
              <div className="overflow-hidden rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
                <table className="w-full text-start text-xs">
                  <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                    <tr>
                      <td className="px-4 py-3 text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'عدد المشاركين في الاستطلاع' : 'Total Survey Participants'}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold tabular-nums text-[#40566B] dark:text-[#C18B61]">
                        {summary.totalResponses}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'متوسط ساعات الاستخدام السحابي يوميًا' : 'Mean Daily Cloud Hours'}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold tabular-nums">
                        {summary.avgDailyCloudHours} h
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'متوسط الأجهزة المتصلة للفرد' : 'Mean Connected Devices'}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold tabular-nums">
                        {summary.avgConnectedDevices}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-[#565F66] dark:text-[#A4AAB0]">
                        {lang === 'ar' ? 'تفضيل كفاءة الطاقة' : 'Prioritize Energy Efficiency'}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold tabular-nums text-[#78918A]">
                        {summary.efficiencyPreferencePct}%
                      </td>
                    </tr>
                    {(summary.firstResponseAt || summary.lastResponseAt) && (
                      <tr>
                        <td className="px-4 py-3 text-[#565F66] dark:text-[#A4AAB0]">
                          {lang === 'ar' ? 'فترة جمع البيانات الميدانية' : 'Data Collection Window'}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] tabular-nums text-[#252B30] dark:text-[#EAE6DD]">
                          {summary.firstResponseAt ? summary.firstResponseAt.slice(0, 10) : '—'}
                          {' → '}
                          {summary.lastResponseAt ? summary.lastResponseAt.slice(0, 10) : '—'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4">
                <p className="text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'توزيع الخدمات الأساسية' : 'Primary Service Breakdown'}
                </p>
                <div className="space-y-2 pt-1">
                  {summary.byService.map((row) => {
                    const pct = Math.round((row.count / summary.totalResponses) * 100);
                    return (
                      <div key={row.service} className="space-y-1 text-xs">
                        <div className="flex justify-between text-[#565F66] dark:text-[#A4AAB0]">
                          <span>{SERVICE_LABELS[row.service]?.[lang] ?? row.service}</span>
                          <span className="font-mono tabular-nums">{row.count} ({pct}%)</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#ECE9E2] dark:bg-[#14181D]">
                          <div className="h-full bg-[#40566B]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded border border-dashed border-[#B8B2A6] dark:border-[#3D4650] bg-[#FAF9F6] dark:bg-[#1C2128] p-6 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar'
                ? 'لا توجد مشاركات في الاستطلاع بعد. أرسل إجابتك عبر الاستمارة لتظهر النتائج التجميعية الحية في هذا الجدول مباشرة.'
                : 'No field survey responses yet. Submit the form to populate live survey results here.'}
            </div>
          )}

          <SourceReferenceBar
            sources={[
              {
                label:
                  lang === 'ar'
                    ? 'بيانات ميدانية: استبيان فريق البحث العلمي'
                    : 'Primary Field Data: Computing Research Team Survey',
              },
              { label: 'IEA Energy and AI (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
              { label: 'ITU Facts & Figures (2024)', url: 'https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx' },
              { label: 'LBNL U.S. Data Center Report (2024)', url: 'https://eta-publications.lbl.gov/publications/2024-united-states-data-center-energy' },
            ]}
          />
        </div>
      </section>

      <ChapterSequentialFooter chapterId="demand" />
    </div>
  );
};

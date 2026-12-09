import React, { useMemo, useState } from 'react';
import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../contexts/AppContext.tsx';
import { IMAGES, TRANSISTOR_GROWTH_DATA } from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { LeakageAndDarkSiliconDiagram } from '../components/TechnicalDiagrams.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ChapterSequentialFooter, ChapterTopBar } from '../components/ChapterNavigation.tsx';

export const EnergyLimitsPage: React.FC = () => {
  const { lang, siteConfig, resolveImage } = useApp();
  const [logScale, setLogScale] = useState(true);
  const [voltage, setVoltage] = useState(1.1);
  const [frequencyGHz, setFrequencyGHz] = useState(4.2);
  const [leakageRatio, setLeakageRatio] = useState(25);

  const powerEstimate = useMemo(() => {
    const dynamicW = 80 * Math.pow(voltage / 1.0, 2) * (frequencyGHz / 3.0);
    const staticW = dynamicW * (leakageRatio / 100);
    return {
      dynamicW: Number(dynamicW.toFixed(1)),
      staticW: Number(staticW.toFixed(1)),
      totalW: Number((dynamicW + staticW).toFixed(1)),
    };
  }, [voltage, frequencyGHz, leakageRatio]);

  // Theoretical Moore 1975 24-month doubling baseline starting from Intel 4004 (1971, 2,300 transistors)
  const transistorComparisonSeries = useMemo(
    () =>
      TRANSISTOR_GROWTH_DATA.map((pt) => ({
        ...pt,
        theoreticalMoore: Math.round(2300 * Math.pow(2, (pt.year - 1971) / 2)),
      })),
    []
  );

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <ChapterTopBar chapterId="energy" />
        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {siteConfig.chapters.energy.title[lang]}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'تحليل التحديات الفيزيائية لتصغير الترانزستورات: التسرب الكهربائي، تبديد الحرارة، وحدود السيليكون المظلم، مع مقارنة المسار النظري لتضاعف الترانزستورات (قانون مور بوصفه اتجاهًا تجريبيًا تاريخيًا) بالبيانات الفعلية للمعالجات (1971–2023).'
            : "Analysis of physical scaling bottlenecks—leakage currents, thermal dissipation, and Dark Silicon—paired with an explicit contrast between theoretical Moore doubling (an empirical historical trend, not a physical law) and measured processor transistor counts (1971–2023)."}
        </p>
      </header>

      {/* Core Scientific Clarification: Empirical Trend vs. Physical Law */}
      <MotionSection className="rounded border border-[#D8D3C8] border-t-2 border-t-[#B8783A] dark:border-[#2C333B] dark:border-t-[#D49A5E] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 space-y-2">
        <p className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
          {lang === 'ar' ? 'تأصيل علمي أساسي' : 'Foundational Clarification'}
        </p>
        <h2 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
          {lang === 'ar'
            ? 'قانون مور قاعدة تجريبية تاريخية وليس قانونًا فيزيائيًا أبديًا'
            : "Moore's Law Is a Historical Empirical Trend—Not an Immutable Law of Physics"}
        </h2>
        <p className="text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'صاغ غوردون مور (1965، ثم عدّلها عام 1975 إلى التضاعف كل نحو 24 شهرًا) ملاحظة اقتصادية وهندسية لما أمكن تصنيعه في تلك الحقبة، لا قانونًا طبيعيًا يضمن ثبات الطاقة. وحتى عام 2005 تقريبًا، دعم «تحجيم دينارد» بقاء كثافة الطاقة ثابتة تقريبًا عبر خفض الجهد؛ لكن بعد تعذر خفض الجهد دون ~0.7 فولت وظهور التسرب الكمومي والحرارة العالية، لم يعد التصغير وحده يقلل الطاقة الإجمالية تلقائيًا، بل تتزايد كلفة التبريد والتسرب في معالجات الخوادم.'
            : 'Gordon Moore observed an industrial manufacturing cadence (~24-month transistor doubling in his 1975 revision), not a physical conservation law. Until ~2005, Dennard Scaling kept power density roughly flat by lowering supply voltage alongside feature shrinks. Once voltage hit subthreshold leakage limits (~0.7–1.0 V), further shrinking could no longer guarantee lower total power, elevating leakage and cooling challenges.'}
        </p>
      </MotionSection>

      {/* Distinct Editorial Layout 2: 65% Main Scientific Essay + 35% Margin Notes & Simulator */}
      <section className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <VisualFrame
            src={resolveImage('thermalDie', IMAGES.thermalDie)}
            figureNumber={lang === 'ar' ? 'لوحة 2.1' : 'Plate 2.1'}
            alt={
              lang === 'ar'
                ? 'مقطع توضيحي لتوزيع الحرارة النشطة والسيليكون المظلم والتسرب الكمومي على الشريحة'
                : 'Cutaway illustration of active heated cores, Dark Silicon idle blocks, and nanometer gate leakage tunneling'
            }
            caption={
              lang === 'ar'
                ? 'رسم مقطعي للحدود الفيزيائية: تتركز الحرارة في النوى النشطة (نحاسي) مقابل بقاء أجزاء غير مشغلة (السيليكون المظلم - أزرق) مع تسرب الإلكترونات عبر العازل النانومتري.'
                : 'Physical scaling cutaway: concentrated heat flux across active tiles (copper) vs. throttled Dark Silicon tiles (slate blue) and zoomed nanometer gate leakage.'
            }
            aspectClass="aspect-video"
          />

          <LeakageAndDarkSiliconDiagram lang={lang} />

          {/* Scientific Limits Table */}
          <div className="space-y-3">
            <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar' ? 'الجدول 2.1' : 'Table 2.1'}
            </p>
            <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'التحديات الفيزيائية لتصغير الترانزستورات وأثرها في استهلاك الطاقة'
                : 'Physical Limits of Transistor Miniaturization & Server Energy Impact'}
            </h2>
            <ZoomableBox
              subtitle={lang === 'ar' ? 'الجدول 2.1' : 'Table 2.1'}
              title={
                lang === 'ar'
                  ? 'التحديات الفيزيائية لتصغير الترانزستورات وأثرها في استهلاك الطاقة'
                  : 'Physical Limits of Transistor Miniaturization & Server Energy Impact'
              }
              buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
            >
              <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
                <table className="w-full min-w-[540px] text-start text-xs sm:text-sm">
                  <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                    <tr>
                      <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الظاهرة الفيزيائية' : 'Physical Phenomenon'}</th>
                      <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الآلية والنتيجة على الطاقة' : 'Mechanism & Power Impact'}</th>
                      <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'المرجع العلمي' : 'Citation'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                        {lang === 'ar' ? 'التسرب الكهربائي (Leakage)' : 'Subthreshold & Gate Leakage'}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                        {lang === 'ar'
                          ? 'عند اقتراب سماكة العازل من ~1–2 نانومتر تتسرب الإلكترونات عبر النفق الكمومي حتى عند إيقاف التبديل، مما يرفع استهلاك الطاقة الساكنة في الخوادم.'
                          : 'At ~1–2 nm gate-oxide scales, electrons tunnel across barriers even when transistors are off, increasing static idle power draw.'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                        IEEE JSSC / Dennard
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                        {lang === 'ar' ? 'توقف تحجيم دينارد (~2005)' : 'End of Dennard Scaling (~2005)'}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                        {lang === 'ar'
                          ? 'تعذر خفض جهد التشغيل (Vdd) دون ~0.7–1.0 فولت دون تسرب حاد، فارتفعت كثافة الطاقة الحرارية مع كل جيل وتوقف تصاعد التردد الأحادي.'
                          : 'Supply voltage could not fall below ~0.7–1.0 V without excessive leakage, ending constant power density and capping single-core clocks.'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                        Dennard et al. (1974)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD]">
                        {lang === 'ar' ? 'تبديد الحرارة والسيليكون المظلم (Dark Silicon)' : 'Thermal Dissipation & Dark Silicon'}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                        {lang === 'ar'
                          ? 'تركز عشرات المليارات من الترانزستورات في مساحة صغيرة يرفع كثافة الحرارة فوق حدود التبريد (~100–150 W/cm²)، ما يجبر الشريحة على إطفاء أجزاء أو خفض ترددها (Power Gating).'
                          : 'Thermal ceilings (~100–150 W/cm²) prevent running all transistors simultaneously at peak clock, forcing idle power gating across large silicon regions.'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                        Esmaeilzadeh et al., ISCA 2011
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </ZoomableBox>

            <SourceReferenceBar
              sources={[
                { label: 'Moore (1965)', url: 'https://ieeexplore.ieee.org/document/4785860' },
                { label: 'Dennard et al. (IEEE 1974)', url: 'https://ieeexplore.ieee.org/document/1050511' },
                { label: 'Esmaeilzadeh et al. — Dark Silicon (ISCA 2011)', url: 'https://ieeexplore.ieee.org/document/6307773' },
              ]}
            />
          </div>
        </div>

        {/* Margin Column: Physics Equation & Interactive Controls */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 space-y-4">
            <p className="font-mono text-xs text-[#78918A]">
              {lang === 'ar' ? 'حاشية فيزيائية تفاعلية' : 'Margin Note · Power Equation'}
            </p>
            <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? 'معادلة القدرة الكهربائية في CMOS' : 'CMOS Dynamic & Static Power Model'}
            </h3>
            <div
              dir="ltr"
              className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] p-3 font-mono text-xs text-[#40566B] dark:text-[#EAE6DD]"
            >
              P_total = (α · C · V² · f) + (V · I_leak)
            </div>
            <p className="text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar'
                ? 'نموذج تعليمي يوضح الأثر التربيعي للجهد (V²) وتأثير التسرب الكهربائي (I_leak) على الحمل الحراري الإجمالي للمعالج.'
                : 'Educational model demonstrating how quadratic voltage (V²) and static leakage share amplify processor thermal load.'}
            </p>

            <div className="space-y-4 border-t border-[#E5E0D6] dark:border-[#252B33] pt-4 text-xs">
              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span>{lang === 'ar' ? 'الجهد (V)' : 'Voltage (V)'}</span>
                  <span className="font-mono font-semibold tabular-nums">{voltage.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min={0.7}
                  max={1.45}
                  step={0.05}
                  value={voltage}
                  onChange={(e) => setVoltage(Number(e.target.value))}
                  className="w-full accent-[#40566B] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span>{lang === 'ar' ? 'التردد (GHz)' : 'Frequency (GHz)'}</span>
                  <span className="font-mono font-semibold tabular-nums">{frequencyGHz.toFixed(1)} GHz</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={6.0}
                  step={0.1}
                  value={frequencyGHz}
                  onChange={(e) => setFrequencyGHz(Number(e.target.value))}
                  className="w-full accent-[#40566B] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span>{lang === 'ar' ? 'نسبة التسرب (%)' : 'Leakage Share (%)'}</span>
                  <span className="font-mono font-semibold tabular-nums text-[#C18B61]">{leakageRatio}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={45}
                  step={1}
                  value={leakageRatio}
                  onChange={(e) => setLeakageRatio(Number(e.target.value))}
                  className="w-full accent-[#C18B61] cursor-pointer"
                />
              </label>
            </div>

            <dl className="divide-y divide-[#E5E0D6] dark:divide-[#252B33] border-t border-[#D8D3C8] dark:border-[#2C333B] pt-2 text-xs">
              <div className="flex justify-between py-2">
                <dt className="text-[#565F66] dark:text-[#A4AAB0]">{lang === 'ar' ? 'القدرة الديناميكية' : 'Dynamic Power'}</dt>
                <dd className="font-mono font-semibold tabular-nums">{powerEstimate.dynamicW} W</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-[#565F66] dark:text-[#A4AAB0]">{lang === 'ar' ? 'القدرة المتسربة' : 'Static Leakage'}</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#C18B61]">{powerEstimate.staticW} W</dd>
              </div>
              <div className="flex justify-between py-2 font-bold text-[#40566B] dark:text-[#EAE6DD]">
                <dt>{lang === 'ar' ? 'الحمل الحراري الكلي' : 'Estimated Total'}</dt>
                <dd className="font-mono tabular-nums">{powerEstimate.totalW} W</dd>
              </div>
            </dl>

            <div className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-[11px] leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
              <span className="font-semibold text-[#40566B] dark:text-[#C18B61]">
                {lang === 'ar' ? 'المرجع: ' : 'Source: '}
              </span>
              <a
                href="https://ieeexplore.ieee.org/document/1050511"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#40566B]"
              >
                Dennard et al., IEEE JSSC (1974)
              </a>
            </div>
          </div>
        </aside>
      </section>

      {/* Scientific Figures: Fig 2.1 Theoretical Moore vs. Actual Transistor Count + Fig 2.2 Clock Plateau */}
      <MotionSection className="grid gap-8 lg:grid-cols-2">
        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 2.1' : 'Fig. 2.1'}
          title={
            lang === 'ar'
              ? 'التضاعف النظري (قانون مور) مقابل البيانات الفعلية للترانزستورات'
              : 'Theoretical Moore Doubling Curve vs. Actual Measured Transistor Counts'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                  {lang === 'ar' ? 'شكل 2.1' : 'Fig. 2.1'}
                </p>
                <h2 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar'
                    ? 'التضاعف النظري (قانون مور) مقابل البيانات الفعلية للترانزستورات'
                    : "Theoretical Moore Doubling Curve vs. Actual Measured Transistor Counts"}
                </h2>
              </div>

              <div className="inline-flex rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] p-0.5">
                <button
                  type="button"
                  onClick={() => setLogScale(true)}
                  className={`min-h-[36px] rounded-sm px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    logScale ? 'bg-[#B8783A] text-white' : 'text-[#565F66] dark:text-[#A4AAB0]'
                  }`}
                >
                  {lang === 'ar' ? 'لوغاريتمي' : 'Log'}
                </button>
                <button
                  type="button"
                  onClick={() => setLogScale(false)}
                  className={`min-h-[36px] rounded-sm px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    !logScale ? 'bg-[#B8783A] text-white' : 'text-[#565F66] dark:text-[#A4AAB0]'
                  }`}
                >
                  {lang === 'ar' ? 'خطي' : 'Linear'}
                </button>
              </div>
            </div>

            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={transistorComparisonSeries} margin={{ top: 10, right: 16, left: 16, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="year" stroke="#565F66" fontSize={11} />
                  <YAxis
                    scale={logScale ? 'log' : 'linear'}
                    domain={logScale ? [1000, 200000000000] : [0, 'auto']}
                    stroke="#565F66"
                    fontSize={11}
                    tickFormatter={(val: number) => {
                      if (val >= 1e9) return `${(val / 1e9).toFixed(0)}B`;
                      if (val >= 1e6) return `${(val / 1e6).toFixed(0)}M`;
                      if (val >= 1e3) return `${(val / 1e3).toFixed(0)}K`;
                      return String(val);
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF9F6',
                      borderColor: '#D8D3C8',
                      color: '#252B30',
                      fontSize: '12px',
                    }}
                    formatter={(value, name) => [
                      typeof value === 'number' ? value.toLocaleString() : String(value ?? ''),
                      name === 'theoreticalMoore'
                        ? lang === 'ar'
                          ? 'المنحنى النظري (تضاعف كل عامين)'
                          : 'Theoretical Moore (2yr Doubling)'
                        : lang === 'ar'
                          ? 'العدد الفعلي للترانزستورات'
                          : 'Actual Measured Transistors',
                    ]}
                    labelFormatter={(label, payload) => {
                      const row = payload?.[0]?.payload as
                        | ((typeof TRANSISTOR_GROWTH_DATA)[number] & { theoreticalMoore: number })
                        | undefined;
                      return row ? `${label} — ${row.processor} (${row.nodeNm} nm)` : String(label);
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line
                    type="monotone"
                    dataKey="theoreticalMoore"
                    name={lang === 'ar' ? 'المنحنى النظري (24 شهرًا)' : 'Theoretical Moore (24 mo)'}
                    stroke="#B8783A"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="transistors"
                    name={lang === 'ar' ? 'البيانات الفعلية المعلنة' : 'Actual Processor Count'}
                    stroke="#40566B"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#40566B', stroke: '#FAF9F6', strokeWidth: 1 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'المقارنة والتفسير: ' : 'Comparison & Caption: '}</strong>
              {lang === 'ar'
                ? 'يتتبع الخط المتقطع التوقع النظري للتضاعف كل 24 شهرًا بدءًا من 2,300 ترانزستور (1971)، بينما يعكس الخط المتصل الأعداد الفعلية المعلنة للمعالجات (حتى 92 مليارًا في 2023)، ما يبيّن التقارب التاريخي ثم التباطؤ النسبي وتكلفة التصنيع الفائقة في الأجيال النانومترية.'
                : 'The dashed curve plots idealized 24-month doubling from Intel 4004 (1971), while the solid line shows measured commercial chips up to 92B transistors (2023), highlighting both historical alignment and later physical/economic divergence.'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'Moore (1965 / 1975)', url: 'https://ieeexplore.ieee.org/document/4785860' },
                { label: 'Intel 4004 Archives', url: 'https://www.intel.com/content/www/us/en/history/museum-story-of-intel-4004.html' },
                { label: 'AMD EPYC Specs', url: 'https://www.amd.com/en/products/processors/server/epyc/9004-series.html' },
              ]}
            />
          </figure>
        </ZoomableBox>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 2.2' : 'Fig. 2.2'}
          title={lang === 'ar' ? 'توقف صعود التردد (MHz) مقابل الطاقة الحرارية (W)' : 'Clock Frequency Plateau (MHz) vs. TDP (Watts)'}
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 2.2' : 'Fig. 2.2'}
              </p>
              <h2 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar' ? 'توقف صعود التردد (MHz) مقابل الطاقة الحرارية (W)' : 'Clock Frequency Plateau (MHz) vs. TDP (Watts)'}
              </h2>
            </div>

            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={TRANSISTOR_GROWTH_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="year" stroke="#565F66" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#40566B" fontSize={11} unit=" MHz" />
                  <YAxis yAxisId="right" orientation="right" stroke="#B8783A" fontSize={11} unit=" W" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF9F6',
                      borderColor: '#D8D3C8',
                      color: '#252B30',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="clockMHz"
                    name="Clock (MHz)"
                    stroke="#40566B"
                    strokeWidth={2}
                    dot={{ r: 3.5 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="tdpWatts"
                    name="TDP (W)"
                    stroke="#B8783A"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={{ r: 3.5 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'استقر التردد حول 3–4 غيغاهرتز بعد عام 2004 مع وصول الطاقة الحرارية التصميمية إلى سقف التبريد، مما دفع المصممين إلى تعدد النوى بدل تسريع النواة الواحدة. المصدر: بيانات مواصفات المعالجات المعلنة.'
                : 'Single-core clocks plateaued around 3–4 GHz after 2004 as TDP reached thermal ceilings, shifting designs toward multi-core parallelism. Source: Published processor datasheets.'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'Dennard et al. (IEEE 1974)', url: 'https://ieeexplore.ieee.org/document/1050511' },
                { label: 'Dark Silicon (ISCA 2011)', url: 'https://ieeexplore.ieee.org/document/6307773' },
              ]}
            />
          </figure>
        </ZoomableBox>
      </MotionSection>

      <ChapterSequentialFooter chapterId="energy" />
    </div>
  );
};

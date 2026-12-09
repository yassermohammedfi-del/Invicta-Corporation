import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext.tsx';
import { IMAGES, PROCESSOR_ERAS, t } from '../data/researchData.ts';
import { VisualFrame } from '../components/VisualFrame.tsx';
import {
  IntegratedCircuitDiagram,
  MicroprocessorDiagram,
  ModernEuvChipletDiagram,
  TransistorDiagram,
  VacuumTubeDiagram,
} from '../components/TechnicalDiagrams.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ChapterSequentialFooter, ChapterTopBar } from '../components/ChapterNavigation.tsx';

export const EvolutionPage: React.FC = () => {
  const { lang, siteConfig, resolveImage } = useApp();
  const [selectedEraId, setSelectedEraId] = useState<string>(PROCESSOR_ERAS[0].id);

  const selectedEra =
    PROCESSOR_ERAS.find((era) => era.id === selectedEraId) ?? PROCESSOR_ERAS[0];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Editorial Section Header */}
      <header className="space-y-4 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <ChapterTopBar chapterId="evolution" />
        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {siteConfig.chapters.evolution.title[lang]}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'عرض تسلسلي تاريخي عبر خمس حقب هندسية رئيسية منذ الأربعينيات حتى اليوم، يوضح كيف انتقلت الحواسيب من قاعات الصمامات المفرغة المستهلكة لعشرات الجولات لكل عملية جمع إلى معالجات نانومترية تعمل بالميكروجول.'
            : 'A chronological engineering study across five eras since the 1940s, tracing how computing evolved from room-sized vacuum-tube mainframes consuming tens of Joules per addition to modern multi-core processors.'}
        </p>
      </header>

      {/* Panoramic 5-Era Custom Scientific Overview Plate */}
      <section className="space-y-2">
        <VisualFrame
          src={resolveImage('evolutionOverview', IMAGES.evolutionOverview)}
          figureNumber={lang === 'ar' ? 'لوحة 1.0' : 'Plate 1.0'}
          alt={
            lang === 'ar'
              ? 'رسم توضيحي للمراحل الخمس لتطور عتاد الحاسوب: الصمامات المفرغة، الترانزستور، الدائرة المتكاملة، المعالج الدقيق، والمعالج الحديث متعدد الرقائق'
              : 'Panoramic technical illustration of the five computing hardware eras from 1940s vacuum tube to modern 5nm chiplet CPU'
          }
          caption={
            lang === 'ar'
              ? 'بانوراما التطور المادي للمعالجات (من اليسار إلى اليمين): الصمام المفرغ الحراري ← الترانزستور المنفصل ← الدائرة المتكاملة (IC) ← المعالج الدقيق ← معالج Chiplets الحديث بتقنية EUV.'
              : 'Visual chronology from left to right: Thermionic Vacuum Tube -> Discrete Transistor -> Planar IC -> Microprocessor Die -> Modern 5nm EUV Chiplet CPU.'
          }
          aspectClass="aspect-[16/9]"
        />
      </section>

      {/* Distinct Editorial Layout 1: Sticky Chronology Index + Era-Specific Diagrams */}
      <section className="grid gap-10 lg:grid-cols-12">
        {/* Sticky Era Rail */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-20 space-y-3">
            <h2 className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
              {lang === 'ar' ? 'الخط الزمني البصري للحقب الخمس' : 'Visual Chronology Index'}
            </h2>
            <div
              role="tablist"
              aria-label={lang === 'ar' ? 'حقب تطور المعالجات' : 'Processor evolution eras'}
              className="divide-y divide-[#E5E0D6] dark:divide-[#252B33] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]"
            >
              {PROCESSOR_ERAS.map((era, idx) => {
                const active = era.id === selectedEraId;
                return (
                  <button
                    key={era.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedEraId(era.id)}
                    className={`flex min-h-[52px] w-full items-start justify-between gap-3 p-3.5 sm:p-4 text-start transition-all active:scale-[0.99] cursor-pointer ${
                      active
                        ? 'bg-[#40566B] text-white'
                        : 'hover:bg-[#ECE9E2] dark:hover:bg-[#232932] text-[#252B30] dark:text-[#EAE6DD]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span
                        className={`font-mono text-xs ${
                          active ? 'text-[#E6D5C3]' : 'text-[#C18B61]'
                        }`}
                      >
                        0{idx + 1} · {era.period}
                      </span>
                      <div className="text-sm font-semibold">{t(era.title, lang)}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Archival Monograph Panel */}
        <article className="space-y-8 lg:col-span-8">
          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold text-[#40566B] dark:text-[#C18B61]">
              {selectedEra.period} · {selectedEra.representativeSystem}
            </p>
            <h3 className="text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {t(selectedEra.milestone, lang)}
            </h3>
            <p className="text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
              {t(selectedEra.description, lang)}
            </p>
          </div>

          {selectedEra.diagramType === 'vacuum' && <VacuumTubeDiagram lang={lang} />}
          {selectedEra.diagramType === 'transistor' && <TransistorDiagram lang={lang} />}
          {selectedEra.diagramType === 'ic' && <IntegratedCircuitDiagram lang={lang} />}
          {selectedEra.diagramType === 'microprocessor' && <MicroprocessorDiagram lang={lang} />}
          {selectedEra.diagramType === 'modern' && <ModernEuvChipletDiagram lang={lang} />}

          {/* Structured Single-Era Technical Ledger */}
          <dl className="divide-y divide-[#E5E0D6] dark:divide-[#252B33] rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] text-sm">
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'الحجم الفيزيائي / دقة التصنيع' : 'Physical Footprint / Node'}
              </dt>
              <dd className="sm:col-span-2 font-mono text-xs text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                {selectedEra.physicalFootprint}
              </dd>
            </div>
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'المكونات / المفاتيح' : 'Switch / Transistor Count'}
              </dt>
              <dd className="sm:col-span-2 font-mono text-xs text-[#252B30] dark:text-[#EAE6DD] tabular-nums">
                {selectedEra.transistorOrSwitchCount}
              </dd>
            </div>
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'القدرة الكهربائية للنظام' : 'System Power Draw'}
              </dt>
              <dd className="sm:col-span-2 font-mono text-xs font-semibold text-[#40566B] dark:text-[#C18B61] tabular-nums">
                {selectedEra.powerDraw}
              </dd>
            </div>
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'الطاقة لكل عملية حسابية' : 'Energy per Computation'}
              </dt>
              <dd className="sm:col-span-2 text-xs leading-6 text-[#252B30] dark:text-[#EAE6DD]">
                {t(selectedEra.energyPerComputation, lang)}
              </dd>
            </div>
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'السياق التاريخي لقانون مور' : "Moore's Law Context"}
              </dt>
              <dd className="sm:col-span-2 text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                {t(selectedEra.mooreContext, lang)}
              </dd>
            </div>
            <div className="grid gap-2 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-xs font-semibold text-[#565F66] dark:text-[#A4AAB0]">
                {lang === 'ar' ? 'المرجع الموثق' : 'Primary Source'}
              </dt>
              <dd className="sm:col-span-2 text-xs text-[#565F66] dark:text-[#A4AAB0]">
                {selectedEra.source}
              </dd>
            </div>
          </dl>
        </article>
      </section>

      {/* Cross-Era Scientific Comparison Table */}
      <MotionSection className="space-y-5 border-t border-[#D8D3C8] dark:border-[#2C333B] pt-12">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
            {lang === 'ar' ? 'الجدول 1.1' : 'Table 1.1'}
          </p>
          <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'جدول المقارنة التاريخية للحجم والأداء والطاقة لكل عملية حسابية'
              : 'Cross-Era Comparison of Physical Footprint, Performance & Energy per Operation'}
          </h2>
        </div>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'الجدول 1.1' : 'Table 1.1'}
          title={
            lang === 'ar'
              ? 'جدول المقارنة التاريخية للحجم والأداء والطاقة لكل عملية حسابية'
              : 'Cross-Era Comparison of Physical Footprint, Performance & Energy per Operation'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
        >
          <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            <table className="w-full min-w-[820px] text-start text-xs sm:text-sm">
              <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الحقبة' : 'Era'}</th>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'النظام المرجعي' : 'Reference System'}</th>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الحجم الفيزيائي / الدقة' : 'Physical Size / Node'}</th>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الكثافة / المفاتيح' : 'Switch Count'}</th>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'القدرة (W)' : 'Power (W)'}</th>
                  <th className="px-4 py-3 text-start font-semibold">{lang === 'ar' ? 'الطاقة لكل عملية' : 'Energy / Operation'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                {PROCESSOR_ERAS.map((era) => (
                  <tr key={era.id} className="hover:bg-[#F5F3EE] dark:hover:bg-[#232932]">
                    <td className="px-4 py-3.5 font-semibold text-[#252B30] dark:text-[#EAE6DD] whitespace-nowrap">
                      {era.period} · {t(era.title, lang)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#565F66] dark:text-[#B8BEC4]">
                      {era.representativeSystem}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#565F66] dark:text-[#A4AAB0]">
                      {era.physicalFootprint}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#252B30] dark:text-[#EAE6DD]">
                      {era.transistorOrSwitchCount}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#B8783A] dark:text-[#D49A5E]">
                      {era.powerDraw}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[#252B30] dark:text-[#EAE6DD]">
                      {t(era.energyPerComputation, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ZoomableBox>

        {/* Explicit Methodological Distinction: Historical Facts vs. Engineering Estimates */}
        <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] border-t-2 border-t-[#B8783A] dark:border-t-[#D49A5E] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5 text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4] space-y-1.5">
          <p className="font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'منهجية التحقق العلمي: التمييز بين الحقائق التاريخية الموثقة والتقديرات الهندسية'
              : 'Scientific Distinction: Verified Historical Facts vs. Engineering Order-of-Magnitude Estimates'}
          </p>
          <p>
            {lang === 'ar'
              ? 'الأرقام المتعلقة بعدد الصمامات والترانزستورات وأبعاد الغرفة والقدرة الإجمالية للأنظمة (مثل 17,468 صمامًا وقدرة 150 كيلوواط في ENIAC، أو ~55 واط في حاسوب أبولو AGC، أو 341 واط في معيار SPECpower R7615) هي حقائق هندسية وتاريخية منشورة رسميًا. أما قيم «الطاقة لكل عملية حسابية» بالجول فهي تقديرات مقارنة مشتقة بقسمة قدرة النظام الكلية على معدل العمليات المرجعي لأن كل جيل ينفذ تعليمات وبنيات حسابية مختلفة.'
              : 'Switch counts, physical dimensions, and total system power (e.g., ENIAC 17,468 tubes / 150 kW, Apollo AGC ~55 W, SPECpower R7615 341 W) are verified published facts. Figures for "Energy per Operation" are comparative engineering estimates derived by dividing total system power by representative instruction throughput across different architectures.'}
          </p>
        </div>

        <SourceReferenceBar
          sources={[
            { label: 'ENIAC Technical Reports / CHM' },
            { label: 'NASA Apollo Guidance Computer', url: 'https://www.nasa.gov/history/computers-in-spaceflight-the-nasa-experience/' },
            { label: 'Intel 4004 Archives', url: 'https://www.intel.com/content/www/us/en/history/museum-story-of-intel-4004.html' },
            { label: 'Dennard et al. (IEEE JSSC 1974)', url: 'https://ieeexplore.ieee.org/document/1050511' },
            { label: 'SPECpower_ssj2008', url: 'https://www.spec.org/power_ssj2008/results/power_ssj2008.html' },
          ]}
        />
      </MotionSection>

      <ChapterSequentialFooter chapterId="evolution" />
    </div>
  );
};

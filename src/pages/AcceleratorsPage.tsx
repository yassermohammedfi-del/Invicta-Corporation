import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../contexts/AppContext.tsx';
import { ACCELERATOR_COMPARISON, IMAGES, t } from '../data/researchData.ts';
import { SystolicVsSimtDiagram } from '../components/TechnicalDiagrams.tsx';
import { VisualFrame } from '../components/VisualFrame.tsx';
import { SourceReferenceBar } from '../components/SourceReferenceBar.tsx';
import { MotionSection } from '../components/MotionSection.tsx';
import { ZoomableBox } from '../components/ZoomableBox.tsx';
import { ChapterSequentialFooter, ChapterTopBar } from '../components/ChapterNavigation.tsx';

const ACCELERATOR_CHART_DATA = [
  { name: 'CPU (EPYC 9654)', bf16Tflops: 10, tdpWatts: 360, tflopsPerWatt: 0.03 },
  { name: 'Google TPU v5p', bf16Tflops: 459, tdpWatts: 450, tflopsPerWatt: 1.02 },
  { name: 'NVIDIA H100 SXM5', bf16Tflops: 989, tdpWatts: 700, tflopsPerWatt: 1.41 },
];

export const AcceleratorsPage: React.FC = () => {
  const { lang, siteConfig, resolveImage } = useApp();

  const limitations = [
    {
      title: { ar: '1. التكلفة الرأسمالية (Cost)', en: '1. Acquisition & Hosting Cost' },
      body: {
        ar: 'تكلفة الشريحة الواحدة من مسرعات مراكز البيانات (عشرات الآلاف من الدولارات للوحدة الواحدة) تفوق تكلفة خوادم CPU القياسية وتفرض بنية عقد متخصصة.',
        en: 'Single data-center accelerator modules cost multiples of standard server CPUs and demand specialized HGX/Pod baseboards.',
      },
    },
    {
      title: { ar: '2. مجال الاستخدام (Usage Scope)', en: '2. Workload Specificity' },
      body: {
        ar: 'تتفوق في ضرب المصفوفات الكثيفة والذكاء الاصطناعي والرسوميات، لكنها تبقى عاطلة أو غير فعالة في مهام أنظمة التشغيل، قواعد البيانات التتابعية، وتنفيذ البرمجيات التقليدية.',
        en: 'Excels in dense tensor math and parallel arrays, while sequential branching, OS orchestration, and OLTP databases rely on general-purpose CPUs.',
      },
    },
    {
      title: { ar: '3. المرونة البرمجية (Software Flexibility)', en: '3. Software Portability' },
      body: {
        ar: 'تتطلب برمجة متخصصة ومترجمات مقيدة مثل CUDA لـ NVIDIA أو XLA لـ Google TPU، ما يصعب نقل الأكواد التقليدية دون إعادة هندسة.',
        en: 'Requires parallel kernels and specialized compilers (CUDA for NVIDIA GPUs; XLA graph compilation for Google TPUs), constraining drop-in portability.',
      },
    },
    {
      title: { ar: '4. التوافق البيني (Compatibility)', en: '4. Infrastructure Compatibility' },
      body: {
        ar: 'تعتمد على مقابس وحافلات سريعة خاصة (مثل SXM5 وNVLink أو شبكة 3D Torus)، ولا تركب داخل جميع الخوادم التقليدية دون لوحات ومزودات مهيأة.',
        en: 'Depends on proprietary sockets/interconnects (SXM5 NVLink or 3D Torus ICI) and compatible host CPUs, limiting deployment in standard 1U racks.',
      },
    },
    {
      title: { ar: '5. متطلبات التبريد (Cooling)', en: '5. Thermal & Cooling Demands' },
      body: {
        ar: 'توليد 450–700 واط من مساحة سيليكون صغيرة يتجاوز قدرة التبريد الهوائي التقليدي للخزائن الكثيفة ويدفع مراكز البيانات نحو التبريد السائل المباشر (DLC).',
        en: 'Concentrating 450–700 W per chip pushes rack heat density beyond legacy air cooling toward Direct Liquid Cooling (DLC).',
      },
    },
    {
      title: { ar: '6. استهلاك الطاقة الكلي (Total Power)', en: '6. Aggregate Rack Power Draw' },
      body: {
        ar: 'رغم انخفاض الطاقة لكل عملية حسابية، يظل استهلاك الوحدة الواحدة مرتفعًا للغاية (700 واط مقارنة بـ 341 واط لخادم CPU كامل)، ما يضغط على شبكات الكهرباء.',
        en: 'Even with high FLOPS/Watt on dense AI math, total module wattage reaches 450–700 W per chip, driving higher aggregate rack power demand.',
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-4 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-8">
        <ChapterTopBar chapterId="accelerators" />
        <h1 className="text-balance text-3xl font-bold text-[#252B30] dark:text-[#EAE6DD] sm:text-4xl">
          {siteConfig.chapters.accelerators.title[lang]}
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[#565F66] dark:text-[#B8BEC4]">
          {lang === 'ar'
            ? 'مقارنة تقنية بين المعالجات المركزية (CPU)، ومعالجات الرسوميات (GPU)، ووحدات معالجة الموترات (TPU)، مع بيان آلية عمل كل بنية، ومتى تكون المسرعات أكثر كفاءة، وقيودها الستة، وانتهاءً بالخلاصة البحثية الكاملة.'
            : 'Technical evaluation contrasting CPU, GPU, and TPU operating mechanisms, conditional efficiency gains without claiming universal superiority, six deployment constraints, and the final research conclusion.'}
        </p>
      </header>

      {/* Hardware Plate + How CPU, GPU, and TPU Work */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
            {lang === 'ar' ? 'آلية العمل والتخصص المعماري' : 'Architectural Specialization & Mechanics'}
          </p>
          <h2 className="text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'كيف يعمل كل من CPU و GPU و TPU، ومتى يتفوق المسرع المتخصص؟'
              : 'How CPU, GPU, and TPU Operate—and When Accelerators Are More Efficient'}
          </h2>
          <div className="space-y-3 text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
            <p>
              <strong>CPU:</strong>{' '}
              {lang === 'ar'
                ? 'صُمم للكمون المنخفض والعمليات المتنوعة المتسلسلة؛ يخصص مساحة واسعة لوحدات التحكم والتنبؤ بالتفرع والذاكرة المخبئية الكبيرة لإدارة نظام التشغيل والبرمجيات العامة.'
                : 'Engineered for low latency and arbitrary branching logic using large caches and complex control units.'}
            </p>
            <p>
              <strong>GPU (NVIDIA H100 SXM5):</strong>{' '}
              {lang === 'ar'
                ? 'يعتمد على آلاف الأنوية المتوازية بنمط SIMT مع أنوية Tensor المتخصصة وذاكرة HBM3 لتنفيذ آلاف العمليات الحسابية المتشابهة في آن واحد.'
                : 'Deploys thousands of SIMT threads plus Tensor Cores paired with HBM3 memory for massively parallel compute.'}
            </p>
            <p>
              <strong>TPU (Google TPU v5p):</strong>{' '}
              {lang === 'ar'
                ? 'دائرة متكاملة مخصصة (ASIC) تستخدم المصفوفات السيستولية لتمرير الأوزان والبيانات مباشرة بين وحدات الضرب والجمع (MAC) دون الرجوع المتكرر إلى المسجلات في كل خطوة.'
                : 'A domain-specific ASIC built around systolic arrays that stream activations directly across ALU grids, slashing register/cache access overhead.'}
            </p>
          </div>

          <div className="rounded border border-[#D8D3C8] border-t-2 border-t-[#B8783A] bg-[#FAF9F6] dark:bg-[#1C2128] dark:border-[#2C333B] dark:border-t-[#D49A5E] p-4 text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
            <strong className="text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar'
                ? 'تنبيه علمي: المسرعات ليست أفضل دائمًا في كل المهام:'
                : 'Critical Scope Note: Not Superior Across All Workloads:'}
            </strong>{' '}
            {lang === 'ar'
              ? 'تكون وحدات GPU و TPU أكثر كفاءةً في استهلاك الطاقة لكل عملية فقط عندما يغلب على المهمة التوازي الكثيف وحسابات المصفوفات (مثل تدريب الشبكات العصبية والاستدلال المجمع)؛ أما المهام المتسلسلة وقواعد البيانات والتحكم فتبقى فيها المعالجات المركزية (CPU) أكثر ملاءمةً وكفاءةً.'
              : 'GPUs and TPUs achieve superior energy per FLOP specifically on dense parallel matrix workloads (deep learning training/batched inference). General sequential control, irregular branching, and OS orchestration remain faster and more practical on CPUs.'}
          </div>
        </div>

        <div className="lg:col-span-5">
          <VisualFrame
            src={resolveImage('gpuModule', IMAGES.gpuModule)}
            figureNumber={lang === 'ar' ? 'لوحة 5.1' : 'Plate 5.1'}
            alt={
              lang === 'ar'
                ? 'مقطع تفكيكي لمسرع ذكاء اصطناعي يظهر مصفوفة الحساب النحاسية وذاكرة HBM3 المتراصة ولوحة التبريد السائل'
                : 'Exploded AI tensor accelerator illustration showing central systolic matrix cores, stacked HBM3 memory dies, and liquid microchannel plate'
            }
            caption={
              lang === 'ar'
                ? 'التصميم البنيوي لمسرع الذكاء الاصطناعي: مصفوفة نوى متوازية محاطة بذاكرة HBM3 متراصة فائقة النطاق أسفل لوحة تبريد سائل لمواجهة 450–700 واط.'
                : 'Exploded AI accelerator anatomy: dense tensor/systolic matrix flanked by HBM3 memory stacks beneath a microchannel liquid-cooling plate (450–700 W).'
            }
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Architectural Diagrams */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
          {lang === 'ar' ? 'المقارنة البنيوية: SIMT (GPU) مقابل المصفوفة السيستولية (TPU)' : 'Structural Contrast: SIMT (GPU) vs. Systolic Array (TPU)'}
        </h2>
        <SystolicVsSimtDiagram lang={lang} />
        <SourceReferenceBar
          sources={[
            { label: 'Google Cloud TPU v5p Docs', url: 'https://cloud.google.com/tpu/docs/v5p' },
            { label: 'NVIDIA H100 Whitepaper', url: 'https://resources.nvidia.com/en-us-tensor-core' },
          ]}
        />
      </section>

      {/* Table 5.1: Comparative Report Table */}
      <MotionSection className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
            {lang === 'ar' ? 'الجدول 5.1' : 'Table 5.1'}
          </p>
          <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'مقارنة المواصفات التقنية: CPU مقابل NVIDIA H100 SXM5 مقابل Google TPU v5p'
              : 'Comparative Technical Specifications: CPU vs. NVIDIA H100 SXM5 vs. Google TPU v5p'}
          </h2>
        </div>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'الجدول 5.1' : 'Table 5.1'}
          title={
            lang === 'ar'
              ? 'مقارنة المواصفات التقنية: CPU مقابل NVIDIA H100 SXM5 مقابل Google TPU v5p'
              : 'Comparative Technical Specifications: CPU vs. NVIDIA H100 SXM5 vs. Google TPU v5p'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الجدول' : 'Expand Table'}
        >
          <div className="overflow-x-auto rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128]">
            <table className="w-full min-w-[700px] text-start text-sm">
              <thead className="border-b border-[#D8D3C8] dark:border-[#2C333B] bg-[#ECE9E2] dark:bg-[#14181D] text-xs text-[#565F66] dark:text-[#A4AAB0]">
                <tr>
                  <th className="px-5 py-3 text-start font-semibold">{lang === 'ar' ? 'المعيار' : 'Specification'}</th>
                  <th className="px-5 py-3 text-start font-semibold">CPU Reference</th>
                  <th className="px-5 py-3 text-start font-semibold">NVIDIA H100 SXM5</th>
                  <th className="px-5 py-3 text-start font-semibold">Google TPU v5p</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D6] dark:divide-[#252B33]">
                {ACCELERATOR_COMPARISON.map((row, i) => (
                  <tr key={i} className="hover:bg-[#F5F3EE] dark:hover:bg-[#232932]">
                    <td className="px-5 py-3.5 font-medium text-[#252B30] dark:text-[#EAE6DD]">
                      {t(row.metric, lang)}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#565F66] dark:text-[#A4AAB0]">
                      {row.cpuRef}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#B8783A] dark:text-[#D49A5E]">
                      {row.gpuH100}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#252B30] dark:text-[#EAE6DD]">
                      {row.tpuV5p}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ZoomableBox>

        <SourceReferenceBar
          sources={[
            { label: 'NVIDIA H100 SXM5', url: 'https://resources.nvidia.com/en-us-tensor-core' },
            { label: 'Google Cloud TPU v5p', url: 'https://cloud.google.com/tpu/docs/v5p' },
            { label: 'AMD EPYC 9004 Series', url: 'https://www.amd.com/en/products/processors/server/epyc/9004-series.html' },
          ]}
        />
      </MotionSection>

      {/* Figures 5.1 & 5.2 */}
      <MotionSection className="grid gap-8 lg:grid-cols-2">
        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 5.1' : 'Fig. 5.1'}
          title={
            lang === 'ar'
              ? 'القدرة الذروية BF16 (TFLOPS) مقابل استهلاك الطاقة (W)'
              : 'Peak Dense BF16 Compute (TFLOPS) vs. TDP (Watts)'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 5.1' : 'Fig. 5.1'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'القدرة الذروية BF16 (TFLOPS) مقابل استهلاك الطاقة (W)'
                  : 'Peak Dense BF16 Compute (TFLOPS) vs. TDP (Watts)'}
              </h3>
            </div>
            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ACCELERATOR_CHART_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="name" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#565F66" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D8D3C8', color: '#252B30', fontSize: '12px' }} />
                  <Bar dataKey="bf16Tflops" name="Peak Dense BF16 (TFLOPS)" fill="#40566B" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="tdpWatts" name="TDP (Watts)" fill="#B8783A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'مقارنة الأداء الذروي الكثيف (BF16) مقابل سقف الطاقة التصميمي (TDP) المعلن من المصنعين.'
                : 'Comparison of peak dense BF16 throughput against manufacturer Thermal Design Power (TDP).'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'NVIDIA H100', url: 'https://resources.nvidia.com/en-us-tensor-core' },
                { label: 'Google TPU v5p', url: 'https://cloud.google.com/tpu/docs/v5p' },
                { label: 'AMD EPYC 9004', url: 'https://www.amd.com/en/products/processors/server/epyc/9004-series.html' },
              ]}
            />
          </figure>
        </ZoomableBox>

        <ZoomableBox
          subtitle={lang === 'ar' ? 'شكل 5.2' : 'Fig. 5.2'}
          title={
            lang === 'ar'
              ? 'الكفاءة النظرية الذروية لكل واط (BF16 TFLOPS / Watt)'
              : 'Theoretical Peak Efficiency (BF16 TFLOPS / Watt)'
          }
          buttonLabel={lang === 'ar' ? 'تكبير الرسم' : 'Expand Chart'}
        >
          <figure className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#B8783A] dark:text-[#D49A5E]">
                {lang === 'ar' ? 'شكل 5.2' : 'Fig. 5.2'}
              </p>
              <h3 className="text-lg font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {lang === 'ar'
                  ? 'الكفاءة النظرية الذروية لكل واط (BF16 TFLOPS / Watt)'
                  : 'Theoretical Peak Efficiency (BF16 TFLOPS / Watt)'}
              </h3>
            </div>
            <div className="h-72 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ACCELERATOR_CHART_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,145,138,0.25)" />
                  <XAxis dataKey="name" stroke="#565F66" fontSize={11} />
                  <YAxis stroke="#78918A" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D8D3C8', color: '#252B30', fontSize: '12px' }} />
                  <Bar dataKey="tflopsPerWatt" name="BF16 TFLOPS / Watt" fill="#78918A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="border-t border-[#E5E0D6] dark:border-[#252B33] pt-3 text-xs leading-6 text-[#565F66] dark:text-[#A4AAB0]">
              <strong>{lang === 'ar' ? 'التفسير والمصدر: ' : 'Caption & Source: '}</strong>
              {lang === 'ar'
                ? 'تمثل القيم السقف النظري للمواصفات المعلنة (989÷700 ≈ 1.41 و459÷450 ≈ 1.02)؛ وتعتمد الكفاءة الفعلية على عرض نطاق الذاكرة (HBM) وتجانس المصفوفات.'
                : 'Ratios reflect datasheet peak arithmetic divided by TDP (989/700 ≈ 1.41; 459/450 ≈ 1.02); actual efficiency hinges on HBM bandwidth.'}
            </figcaption>
            <SourceReferenceBar
              sources={[
                { label: 'NVIDIA H100 Specs', url: 'https://resources.nvidia.com/en-us-tensor-core' },
                { label: 'Google TPU v5p Docs', url: 'https://cloud.google.com/tpu/docs/v5p' },
              ]}
            />
          </figure>
        </ZoomableBox>
      </MotionSection>

      {/* Six Deployment Limitations Grid */}
      <section className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-8 space-y-6">
        <div className="space-y-1 border-b border-[#E5E0D6] dark:border-[#252B33] pb-4">
          <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
            {lang === 'ar' ? 'تحليل القيود والتحديات الستة' : 'Six Deployment Limitations & Trade-Offs'}
          </p>
          <h2 className="text-xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'قيود المسرعات المتخصصة من حيث التكلفة، الاستخدام، المرونة، التوافق، التبريد، والطاقة'
              : 'Limits Across Cost, Scope, Software Flexibility, Compatibility, Cooling, and Total Power'}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
          {limitations.map((item, idx) => (
            <div key={idx} className="space-y-2 rounded border border-[#E5E0D6] dark:border-[#252B33] bg-[#F5F3EE]/60 dark:bg-[#14181D] p-4">
              <h3 className="text-sm font-bold text-[#252B30] dark:text-[#EAE6DD]">
                {t(item.title, lang)}
              </h3>
              <p>{t(item.body, lang)}</p>
            </div>
          ))}
        </div>

        <SourceReferenceBar
          sources={[
            { label: 'NVIDIA H100 Whitepaper', url: 'https://resources.nvidia.com/en-us-tensor-core' },
            { label: 'Google Cloud TPU v5p Docs', url: 'https://cloud.google.com/tpu/docs/v5p' },
            { label: 'IEA Energy and AI (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
          ]}
        />
      </section>

      {/* Prominent Final Research Conclusion */}
      <section className="rounded border-2 border-[#40566B] bg-[#ECE9E2]/60 dark:bg-[#18202A] p-6 sm:p-10 space-y-6">
        <div className="border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4">
          <p className="font-mono text-xs font-semibold text-[#C18B61]">
            {lang === 'ar' ? 'الخلاصة البحثية النهائية' : 'FINAL RESEARCH CONCLUSION'}
          </p>
          <h2 className="text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
            {lang === 'ar'
              ? 'الإجابة العلمية الموثقة عن السؤال البحثي الرئيسي'
              : 'Evidence-Based Synthesis Answering the Core Research Question'}
          </h2>
        </div>

        <div className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#14181D] p-4 sm:p-5 text-sm font-semibold text-[#252B30] dark:text-[#EAE6DD]">
          {lang === 'ar' ? siteConfig.researchQuestionAr : siteConfig.researchQuestionEn}
        </div>

        <div className="grid gap-6 md:grid-cols-2 text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar'
                ? '1. أثر تصغير المعالجات على كفاءة العملية الواحدة'
                : '1. Dramatic Efficiency Gains per Computation'}
            </h3>
            <p className="text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
              {lang === 'ar'
                ? 'أثبت البحث أن تصغير المكونات منذ حقبة الصمامات المفرغة (ENIAC) إلى المعالجات النانومترية الحديثة خفض الطاقة لكل عملية حسابية بأكثر من مليون ضعف. وحتى في العصر الحديث بعد 2010، قفزت كفاءة الخوادم في معيار SPECpower_ssj2008 من 2,938 إلى 29,782 عملية/واط (تحسن 10.1×)، ما يمكّن خادمًا حديثًا واحدًا من أداء عمل نحو 14 خادمًا من جيل 2010.'
                : 'Transistor scaling slashed energy per operation by over six orders of magnitude since the 1940s. Between 2010 and 2024 alone, verified SPECpower benchmarks jumped 10.1× (2,938 to 29,782 ssj_ops/W), allowing one modern server to consolidate ~14 legacy servers.'}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#40566B] dark:text-[#C18B61]">
              {lang === 'ar'
                ? '2. لماذا لم ينخفض الاستهلاك الإجمالي للخوادم ومراكز البيانات؟'
                : '2. Why Total Data Center Electricity Still Rose'}
            </h3>
            <p className="text-xs leading-7 text-[#565F66] dark:text-[#B8BEC4]">
              {lang === 'ar'
                ? 'لأن التصغير واجه منذ ~2005 قيودًا فيزيائية (التسرب الكهربائي وسقف الحرارة بعد توقف تحجيم دينارد)، وفي الوقت نفسه تضاعف الطلب العالمي على السحابة والهواتف والذكاء الاصطناعي إلى 5.5 مليار مستخدم واستهلاك 415 TWh في 2024. لذا لا يكفي التصغير وحده لخفض كهرباء الخوادم، بل يتطلب الأمر التكامل بين تقنيات إدارة الطاقة، تحسين التبريد (PUE)، واستخدام مسرعات GPU/TPU في المهام المناسبة لها فقط.'
                : 'Post-2005 Dennard breakdown added static leakage and thermal limits, while rising cloud/AI/mobile demand lifted global data center load to 415 TWh in 2024. Miniaturization lowers energy per unit of work, but reducing aggregate consumption requires combining chip scaling with smart power management, PUE cooling gains, and selective GPU/TPU offloading.'}
            </p>
          </div>
        </div>
      </section>

      <ChapterSequentialFooter chapterId="accelerators" />
    </div>
  );
};

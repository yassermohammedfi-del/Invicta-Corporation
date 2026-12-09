import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Scale,
  Server,
  Sliders,
  Zap,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';
import { MotionSection } from './MotionSection.tsx';

export const ResearchReflectionsSection: React.FC = () => {
  const { lang, siteConfig, navigateTo } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const challenges = [
    {
      icon: Scale,
      num: '01',
      title: {
        ar: 'اختلاف منهجيات القياس عبر الأجيال الزمنية',
        en: 'Cross-Generation Benchmark Methodology Parity',
      },
      body: {
        ar: 'مقارنة خادم من عام 2010 (PowerEdge R610) بخادم حديث (R7615) تتطلب التحقق من تطابق منهجية اختبار SPECpower_ssj2008، وعدم استيفاء نقاط حمل غير منشورة لخادم 2010 بالاكتفاء فقط بالنقاط الموثقة رسميًا (100% والسكون النشط).',
        en: 'Comparing 2010 Dell R610 against modern R7615 required verifying SPECpower_ssj2008 parity and refraining from interpolating undocumented intermediate load points for legacy 2010 hardware.',
      },
    },
    {
      icon: Layers,
      num: '02',
      title: {
        ar: 'الفصل بين التسويق النظري والكفاءة الحقيقية للمسرعات',
        en: 'Separating Peak Datasheet Claims from Real Efficiency',
      },
      body: {
        ar: 'تروّج أوراق المواصفات لأرقام ذروية مثل 989 TFLOPS في H100 أو 459 TFLOPS في TPU v5p، بينما يتوقف الاستهلاك الفعلي على عرض نطاق ذاكرة HBM3، وحجم الدفعات (Batch Size)، وقدرة التبريد الكلية التي تصل إلى 450–700 واط.',
        en: 'Vendor sheets advertise peak BF16 TFLOPS (989 on H100, 459 on TPU v5p), yet real energy efficiency depends heavily on HBM3 memory bandwidth, batch utilization, and 450–700 W cooling overhead.',
      },
    },
    {
      icon: BookCheck,
      num: '03',
      title: {
        ar: 'فرز الحقائق المرصودة عن التقديرات والتوقعات المستقبلية',
        en: 'Distinguishing Empirical Data from Projections',
      },
      body: {
        ar: 'واجهنا تداخلًا شائعًا في المصادر الإعلامية بين استهلاك مراكز البيانات المرصود فعليًا (415 TWh عالميًا في 2024، و176 TWh أمريكيًا في 2023) وبين سيناريوهات التوقع لعام 2030 (~945 TWh)، فالتزمنا بفصلها داخل كل جدول ورسم.',
        en: 'Public commentary often blurs measured electricity demand (415 TWh global in 2024, 176 TWh U.S. in 2023) with 2030 forecasts (~945 TWh). We enforced explicit classification labels across every chart and table.',
      },
    },
    {
      icon: AlertTriangle,
      num: '04',
      title: {
        ar: 'تبسيط فيزياء السيليكون دون الإخلال بالدقة العلمية',
        en: 'Translating Semiconductor Physics with Academic Rigor',
      },
      body: {
        ar: 'صياغة مفاهيم معقدة مثل تحجيم دينارد (Dennard Scaling)، والتسرب الكمومي عبر عازل 1–2 نانومتر، والسيليكون المظلم (Dark Silicon) بأسلوب بصري ومبسط يناسب طلاب المرحلة الثانوية دون تبسيط مخل أو خلط تاريخي.',
        en: 'Explaining Dennard Scaling limits, 1–2 nm quantum gate tunneling, and Dark Silicon power ceilings in accessible Arabic/English visual schematics without compromising scientific accuracy.',
      },
    },
  ];

  const learnings = [
    {
      icon: Cpu,
      tag: '01 · SILICON PHYSICS',
      title: {
        ar: 'قانون مور وتيرة تصنيع لا ضمانة طاقوية مطلقة',
        en: "Moore's Law Is a Density Cadence, Not a Power Guarantee",
      },
      body: {
        ar: 'نجح التصغير لعقود في تقليص الطاقة لكل عملية بأكثر من مليون ضعف مقارنة بالصمامات المفرغة، لكن منذ تعذر خفض الجهد دون ~0.7 فولت نحو عام 2005 أصبحت الحرارة والتسرب الكهربائي قيدًا أساسيًا يفرض إطفاء أجزاء من الشريحة.',
        en: 'Miniaturization slashed per-operation energy over six orders of magnitude since ENIAC, yet once supply voltage stalled near ~0.7 V (~2005), static leakage and thermal density forced Dark Silicon power gating.',
      },
    },
    {
      icon: Server,
      tag: '02 · CONSOLIDATION PARADOX',
      title: {
        ar: 'تحسن الخادم الواحد 10.1× لم يخفض إجمالي كهرباء العالم',
        en: '10.1× Server Efficiency Gains Coexisted with Higher Total Grid Load',
      },
      body: {
        ar: 'يؤدي خادم حديث واحد (341 واط) عمل قرابة 14 خادمًا من جيل 2010 (244 واط لكل خادم)، لكن توسع مستخدمي الإنترنت إلى 5.5 مليار وانتشار السحابة والذكاء الاصطناعي رفع الاستهلاك الكلي لمراكز البيانات إلى 415 TWh.',
        en: 'One modern R7615 consolidates ~14 legacy R610 units at 10.1× higher ssj_ops/W, yet global expansion to 5.5B internet users, cloud services, and AI lifted aggregate data center demand to 415 TWh.',
      },
    },
    {
      icon: Sliders,
      tag: '03 · FULL-STACK EFFICIENCY',
      title: {
        ar: 'كفاءة الطاقة منظومة متكاملة من العتاد والبرمجيات والتبريد',
        en: 'Efficiency Requires Hardware, OS Scheduling, and Cooling Synergy',
      },
      body: {
        ar: 'انخفاض الطاقة لا يتحقق بالنانومتر وحده؛ بل يتكامل مع حالات السكون العميق (CC6)، ومزودات Titanium عالية الكفاءة، وتوجيه الهواء والتبريد السائل، وتحسين معامل PUE من ~2.00 إلى ~1.56.',
        en: 'Nanometer shrinks must pair with per-core CC6 sleep gating, 96%-efficient Titanium PSUs, directed airflow or liquid cooling, and facility PUE reductions (~2.00 down to ~1.56).',
      },
    },
    {
      icon: Zap,
      tag: '04 · WORKLOAD SPECIALIZATION',
      title: {
        ar: 'المسرعات المتخصصة حل انتقائي للمصفوفات لا بديلًا شاملًا',
        en: 'GPUs & TPUs Excel in Parallel Math, Not General Workloads',
      },
      body: {
        ar: 'تتفوق مسرعات GPU وTPU في حسابات المصفوفات الكثيفة وتدريب الذكاء الاصطناعي لكل واط، بينما يظل المعالج المركزي CPU الأعلى كفاءة ومرونة في المهام التتابعية وأنظمة التشغيل وقواعد البيانات.',
        en: 'GPUs and systolic TPUs lead BF16 efficiency per watt for dense matrix AI workloads, while general-purpose CPUs remain essential for sequential control, databases, and low-latency OS tasks.',
      },
    },
  ];

  return (
    <div className="space-y-16">
      {/* 1. Challenges We Faced */}
      <MotionSection id="section-challenges" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-2 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
              {lang === 'ar' ? 'التجربة المنهجية للفريق' : 'Methodological Field Notes'}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? 'التحديات التي واجهتنا' : 'Challenges We Faced'}
            </h2>
          </div>
          <span className="text-xs text-[#565F66] dark:text-[#A4AAB0]">
            {lang === 'ar'
              ? 'عقبات التحقق العلمي ومعايير المقارنة أثناء إعداد البحث'
              : 'Verification & analytical obstacles encountered during research'}
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {challenges.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.num}
                className="group rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 sm:p-6 space-y-3 transition-colors hover:border-[#B8783A]/70 dark:hover:border-[#D49A5E]/70"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#E5E0D6] dark:border-[#252B33] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] text-[#B8783A] dark:text-[#D49A5E] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                      {item.num}
                    </span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
                  {item.title[lang]}
                </h3>
                <p className="text-xs sm:text-[13px] leading-7 text-[#565F66] dark:text-[#B8BEC4]">
                  {item.body[lang]}
                </p>
              </article>
            );
          })}
        </div>
      </MotionSection>

      {/* 2. What We Learned */}
      <MotionSection id="section-learnings" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-2 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#78918A]">
              {lang === 'ar' ? 'الحصيلة المعرفية والهندسية' : 'Key Research Takeaways'}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
              {lang === 'ar' ? 'ما الذي تعلمناه؟' : 'What We Learned'}
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#40566B] dark:text-[#D49A5E]">
            <GraduationCap className="h-4 w-4 text-[#B8783A] dark:text-[#D49A5E]" />
            <span>
              {lang === 'ar' ? 'أربع ركائز علمية مستخلصة من الأدلة' : 'Four evidence-backed engineering lessons'}
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {learnings.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={idx}
                className="flex flex-col justify-between rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5 space-y-4 transition-colors hover:border-[#40566B] dark:hover:border-[#D49A5E]/60"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#40566B] dark:text-[#78918A]">
                      {item.tag}
                    </span>
                    <Icon className="h-4 w-4 text-[#B8783A] dark:text-[#D49A5E] shrink-0" />
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-[#252B30] dark:text-[#EAE6DD]">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                    {item.body[lang]}
                  </p>
                </div>
                <div className="h-[2px] w-12 bg-[#B8783A]/70 dark:bg-[#D49A5E]/70" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </MotionSection>

      {/* 3. Closing: Research Team Opinion & Conclusions */}
      <MotionSection id="section-conclusion" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded border border-[#B8783A]/55 dark:border-[#D49A5E]/45 bg-[#FAF9F6] dark:bg-[#181E26]">
          <div className="h-1 w-full bg-gradient-to-r from-[#B8783A] via-[#D49A5E] to-[#40566B]" aria-hidden="true" />

          <div className="space-y-6 p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 border-b border-[#D8D3C8] dark:border-[#2C333B] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#B8783A] dark:text-[#D49A5E]">
                  <Compass className="h-4 w-4" />
                  <span>
                    {lang === 'ar'
                      ? 'الخاتمة · الموقف العلمي والاستنتاجات النهائية'
                      : 'CLOSING · RESEARCH TEAM OPINION & CONCLUSIONS'}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar'
                    ? 'خاتمة البحث: رأي فريق البحث واستنتاجاته'
                    : 'Conclusion: Research Team Opinion & Final Findings'}
                </h2>
              </div>

              <span className="font-mono text-xs text-[#565F66] dark:text-[#A4AAB0]">
                {siteConfig.projectCode} · 2026–2027
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="text-base font-bold text-[#40566B] dark:text-[#D49A5E]">
                  {lang === 'ar'
                    ? 'رأي فريق البحث في الإجابة عن السؤال البحثي الرئيسي'
                    : "The Research Team's Evidence-Based Position"}
                </h3>
                <p className="text-sm leading-8 text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar'
                    ? 'يرى فريق البحث أن استمرار تصغير حجم المعالجات تطبيقًا لملاحظة مور كان العامل الحاسم تاريخيًا في خفض الطاقة المستهلكة لكل عملية حسابية بأكثر من مليون ضعف مقارنة بالصمامات المفرغة، وفي مضاعفة كفاءة الخوادم الحديثة بمقدار 10.1× منذ عام 2010 في اختبارات SPECpower_ssj2008. غير أننا خلصنا بوضوح إلى أن التصغير وحده لم يعد كافيًا لخفض الاستهلاك الإجمالي للكهرباء في الخوادم ومراكز البيانات؛ لأن الحدود الفيزيائية بعد عام 2005 (توقف تحجيم دينارد، التسرب الكمومي، والسيليكون المظلم) تزامنت مع قفزة هائلة في الطلب العالمي على السحابة والذكاء الاصطناعي إلى 415 TWh في 2024.'
                    : 'Our research team concludes that transistor miniaturization drove historic gains—slashing per-operation energy by over six orders of magnitude since 1940s vacuum tubes and boosting modern server efficiency 10.1× since 2010 in SPECpower benchmarks. However, miniaturization alone can no longer guarantee lower total data-center electricity: post-2005 physical walls (Dennard scaling breakdown, quantum gate leakage, and Dark Silicon) collided with surging cloud and AI demand reaching 415 TWh globally in 2024.'}
                </p>
                <p className="text-xs sm:text-[13px] leading-7 text-[#565F66] dark:text-[#B8BEC4]">
                  {lang === 'ar'
                    ? 'لذلك نؤمن بأن مستقبل الحوسبة المستدامة لا يعتمد على تصغير الترانزستور منفردًا، بل على منظومة هندسية رباعية تشمل: (1) التوسع الذكي في البنى المتخصصة كالمسرعات في مهام المصفوفات المناسبة فقط، (2) الدمج البرمجي لبوابات الطاقة وحالات السكون CC6، (3) خفض فواقد التبريد والتغذية (PUE) بالتبريد السائل ومزودات Titanium، و(4) تصميم برمجيات وخوارزميات أكثر وعيًا باستهلاك الطاقة.'
                    : 'Sustainable computing ahead depends on a four-pillar engineering strategy: selective use of GPU/TPU accelerators strictly for dense parallel workloads, aggressive OS/hardware power-gating (CC6), facility PUE & liquid cooling optimization, and energy-conscious software design.'}
                </p>
              </div>

              <div className="space-y-4 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#F5F3EE] dark:bg-[#14181D] p-5 lg:col-span-5">
                <h3 className="text-sm font-bold text-[#252B30] dark:text-[#EAE6DD]">
                  {lang === 'ar' ? 'الاستنتاجات والتوصيات العملية' : 'Final Conclusions & Recommendations'}
                </h3>
                <ul className="space-y-2.5 text-xs leading-6 text-[#565F66] dark:text-[#B8BEC4]">
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#B8783A] dark:text-[#D49A5E]">1.</span>
                    <span>
                      {lang === 'ar'
                        ? 'استبدال الخوادم القديمة عالية السكون بخوادم عالية الكثافة (مثل الانتقال من R610 إلى R7615) يحقق أكبر خفض فوري في طاقة الخزائن وتبريدها.'
                        : 'Consolidating legacy dual-socket racks onto modern high-density single-socket servers yields immediate facility power savings.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#B8783A] dark:text-[#D49A5E]">2.</span>
                    <span>
                      {lang === 'ar'
                        ? 'عدم استخدام مسرعات GPU/TPU خارج المهام المتوازية الكثيفة حتى لا تتحول قدرتها العالية (450–700 واط) إلى عبء كهربائي وحراري بلا عائد.'
                        : 'Avoid deploying 450–700 W accelerators on sequential workloads where general CPUs remain more energy-proportional.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-[#B8783A] dark:text-[#D49A5E]">3.</span>
                    <span>
                      {lang === 'ar'
                        ? 'تطوير الوعي الطاقوي لدى المبرمجين ومستخدمي السحابة والذكاء الاصطناعي لترشيد الاستعلامات غير الضرورية وكفاءة الخوارزميات.'
                        : 'Encourage energy-aware coding practices and mindful cloud/AI usage so algorithmic efficiency keeps pace with rising global demand.'}
                    </span>
                  </li>
                </ul>

                <div className="border-t border-[#D8D3C8] dark:border-[#2C333B] pt-3.5 space-y-2">
                  <p className="font-mono text-[11px] font-semibold text-[#40566B] dark:text-[#78918A]">
                    {lang === 'ar' ? 'توقيع فريق البحث العلمي (الصف الثاني بكالوريا):' : 'Signed by the Research Team:'}
                  </p>
                  <p className="text-xs leading-6 text-[#252B30] dark:text-[#EAE6DD]">
                    {siteConfig.members
                      .map((m) => (lang === 'ar' ? m.nameAr : m.nameEn))
                      .join(lang === 'ar' ? ' · ' : ' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('accelerators')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#B8783A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9E642D] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'ar' ? 'استعراض الخلاصة الفنية الكاملة' : 'Read Full Technical Synthesis'}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('references')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] px-3.5 py-2 text-xs font-semibold text-[#252B30] dark:text-[#EAE6DD] hover:border-[#B8783A] transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'ar' ? 'المراجع الموثقة' : 'Verified Sources'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
};

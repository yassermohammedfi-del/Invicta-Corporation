import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchPublishedCmsConfig, savePublishedCmsToFirestore } from '../lib/dataService.ts';

export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light';
export type ChapterId = 'evolution' | 'energy' | 'demand' | 'servers' | 'accelerators';
export type PageId =
  | 'home'
  | ChapterId
  | 'references'
  | 'team'
  | 'admin';

export interface BilingualString {
  ar: string;
  en: string;
}

export interface TeamMemberConfig {
  id: string;
  numberLabel: string;
  catalogCode: string;
  nameAr: string;
  nameEn: string;
  chapterId: ChapterId | '';
  roleTitle: BilingualString;
  workSummary: BilingualString;
  sealVariant: 1 | 2 | 3 | 4 | 5;
  imageUrl?: string;
}

export interface ChapterOverride {
  title: BilingualString;
  subtitle: BilingualString;
  deliverables: BilingualString;
  visible: boolean;
}

export interface CustomSectionItem {
  id: string;
  title: BilingualString;
  subtitle: BilingualString;
  body: BilingualString;
  imageUrl?: string;
  imageCaption?: BilingualString;
  referenceLabel?: string;
  referenceUrl?: string;
  visible: boolean;
  placement: 'home';
}

export interface SiteCmsConfig {
  schemaVersion: number;
  projectCode: string;
  projectTitleAr: string;
  projectTitleEn: string;
  teamNameAr: string;
  teamNameEn: string;
  schoolNameAr: string;
  schoolNameEn: string;
  institutionLineAr: string;
  institutionLineEn: string;
  heroTitleAr: string;
  heroTitleEn: string;
  heroSummaryAr: string;
  heroSummaryEn: string;
  researchQuestionAr: string;
  researchQuestionEn: string;
  executiveAbstractAr: string;
  executiveAbstractEn: string;
  supervisorNoteAr: string;
  supervisorNoteEn: string;
  referenceAccessDate: string;
  showTeamSection: boolean;
  showLabSection: boolean;
  showBaselineTable: boolean;
  deletedChapters: ChapterId[];
  chapterOrder: ChapterId[];
  imageOverrides: Record<string, string>;
  customSections: CustomSectionItem[];
  members: TeamMemberConfig[];
  chapters: Record<ChapterId, ChapterOverride>;
}

const STORAGE_KEY = 'computing_beyond_v4';

export const OFFICIAL_STUDENT_MEMBERS: TeamMemberConfig[] = [
  {
    id: 'member-01',
    numberLabel: '01',
    catalogCode: 'CB-01',
    nameAr: 'عبدالله راسم الحديدي المرسي',
    nameEn: 'Abdullah Rasem El-Hadidi El-Morsi',
    chapterId: 'evolution',
    roleTitle: {
      ar: 'المحور 01: تطور الحواسيب والمعالجات منذ الأربعينيات حتى اليوم',
      en: 'Chapter 01: Computer & Processor Evolution (1940s–Today)',
    },
    workSummary: {
      ar: 'توثيق المراحل الخمس لتطور المعالجات (الصمامات المفرغة، الترانزستور، الدوائر المتكاملة، المعالجات الدقيقة، والمعالجات الحديثة) وتحليل الحجم والأداء والطاقة لكل عملية.',
      en: 'Documented all five hardware evolution eras, comparing physical size, performance, and energy per computation.',
    },
    sealVariant: 1,
    imageUrl: './assets/aistudio/1565d3229a8e845c55ec084f3a4f70cb_8d09d824.jpg',
  },
  {
    id: 'member-02',
    numberLabel: '02',
    catalogCode: 'CB-02',
    nameAr: 'زياد عمرو منير أحمد',
    nameEn: 'Ziad Amr Mounir Ahmed',
    chapterId: 'energy',
    roleTitle: {
      ar: 'المحور 02: التحديات الفيزيائية لقانون مور وتأثيرها على الطاقة',
      en: "Chapter 02: Physical Limits of Moore's Law & Energy",
    },
    workSummary: {
      ar: 'تحليل التسرب الكهربائي وتبديد الحرارة وتوقف تحجيم دينارد وظاهرة السيليكون المظلم، ومقارنة منحنى التضاعف النظري لقانون مور بالبيانات الفعلية.',
      en: 'Analyzed subthreshold leakage, thermal dissipation, end of Dennard scaling, Dark Silicon, and theoretical vs. actual transistor curves.',
    },
    sealVariant: 2,
    imageUrl: './assets/aistudio/21d56c5e592c78333fb39a0ae31c3873_d462ff04.jpg',
  },
  {
    id: 'member-03',
    numberLabel: '03',
    catalogCode: 'CB-03',
    nameAr: 'مصطفى أسامة نبيل فريد الدكروري',
    nameEn: 'Mostafa Osama Nabil Farid El-Dakrouri',
    chapterId: 'demand',
    roleTitle: {
      ar: 'المحور 03: انتشار الخدمات الرقمية ومراكز البيانات والاستطلاع الميداني',
      en: 'Chapter 03: Digital Services Growth, Data Centers & Survey',
    },
    workSummary: {
      ar: 'دراسة توسع الحوسبة السحابية والذكاء الاصطناعي والهواتف الذكية (2010–2025) ودور مراكز البيانات ومعامل PUE مع إعداد الاستبيان الميداني التفاعلي.',
      en: 'Studied cloud, AI, and smartphone expansion (2010–2025), data center PUE metrics, and the live field survey.',
    },
    sealVariant: 3,
    imageUrl: './assets/aistudio/9edd0fd0e08d5cfa20c31d0a0557d507_ec40ebf6.jpg',
  },
  {
    id: 'member-04',
    numberLabel: '04',
    catalogCode: 'CB-04',
    nameAr: 'ياسر محمد جمعه محمود',
    nameEn: 'Yasser Mohamed Gomaa Mahmoud',
    chapterId: 'servers',
    roleTitle: {
      ar: 'المحور 04: المقارنة الكمية والنوعية للخوادم وفق SPECpower_ssj2008',
      en: 'Chapter 04: Quantitative & Qualitative Server Comparison',
    },
    workSummary: {
      ar: 'إجراء المقارنة الكمية والنوعية بين خادم Dell PowerEdge R610 (2010) وخادم Dell PowerEdge R7615 الحديث وفق معيار SPECpower_ssj2008 الرسمي.',
      en: 'Conducted the quantitative and architectural SPECpower_ssj2008 comparison between Dell PowerEdge R610 (2010) and R7615.',
    },
    sealVariant: 4,
    imageUrl: './assets/aistudio/979c221ba74ee4bae173eb8f0b431845_204d3866.jpg',
  },
  {
    id: 'member-05',
    numberLabel: '05',
    catalogCode: 'CB-05',
    nameAr: 'إياد شادي أحمد عبد الدايم',
    nameEn: 'Eyad Shady Ahmed Abdel-Dayem',
    chapterId: 'accelerators',
    roleTitle: {
      ar: 'المحور 05: تقييم مسرعات GPU و TPU والخلاصة البحثية النهائية',
      en: 'Chapter 05: GPU & TPU Accelerators & Final Conclusion',
    },
    workSummary: {
      ar: 'تقييم كفاءة الطاقة وآلية العمل في CPU وGPU وTPU وتحليل قيودها الستة وصياغة الخلاصة النهائية المجيبة عن السؤال البحثي.',
      en: 'Evaluated CPU vs. GPU vs. TPU energy efficiency, six deployment limitations, and the final executive research synthesis.',
    },
    sealVariant: 5,
    imageUrl: './assets/aistudio/fae448f3f3e2b3f0e4483cd19a0ac8e4_9da582ce.jpg',
  },
];

export const DEFAULT_SITE_CONFIG: SiteCmsConfig = {
  schemaVersion: 4,
  projectCode: 'COMPUTING & BEYOND',
  projectTitleAr: 'COMPUTING & BEYOND',
  projectTitleEn: 'COMPUTING & BEYOND',
  teamNameAr: 'فريق البحث العلمي',
  teamNameEn: 'Computing Research Team',
  schoolNameAr: 'المدرسة الثانوية — المشروع الأول',
  schoolNameEn: 'Secondary School — Project 1',
  institutionLineAr:
    'مادة البرمجة والذكاء الاصطناعي · الصف الثاني بكالوريا 2026–2027 · وزارة التربية والتعليم المصرية',
  institutionLineEn:
    'Programming & AI · Grade 11 (2nd Year Baccalaureate) 2026–2027 · Ministry of Education',
  heroTitleAr: 'قانون مور وطاقة الخوادم: بين كفاءة المعالجات والطلب المتزايد على الحوسبة',
  heroTitleEn: "Moore's Law and Server Energy: Between Processor Efficiency and Rising Computing Demand",
  heroSummaryAr:
    'مشروع بحث علمي طلابي يوثق تطور الحواسيب والمعالجات منذ الأربعينيات حتى اليوم، ويحلل القيود الفيزيائية لتصغير الترانزستورات أمام التوسع في الخدمات الرقمية ومراكز البيانات، مع مقارنة قياسية للخوادم ومسرعات GPU وTPU.',
  heroSummaryEn:
    'A student scientific research study tracing computing and processor evolution from the 1940s to modern silicon, examining physical scaling limits alongside rising digital service demand, verified SPECpower server benchmarks, and specialized GPU/TPU accelerators.',
  researchQuestionAr:
    'ما أثر استمرار تصغير حجم معالجات الحواسيب (تطبيقًا لقانون مور) على خفض استهلاك الطاقة الكهربائية في أجهزة الخوادم (Servers)؟',
  researchQuestionEn:
    "What is the impact of continued microprocessor miniaturization (applying Moore's Law) on reducing electrical energy consumption in servers?",
  executiveAbstractAr:
    'يرصد هذا البحث التوازن الدقيق بين المكاسب الهندسية الناتجة عن تصغير الترانزستورات والزيادة المتواصلة في الطلب الرقمي العالمي. فمنذ صياغة قانون مور بوصفه ملاحظة تجريبية تاريخية لتضاعف المكونات، أسهم التصغير وتحجيم دينارد حتى منتصف العقد الأول من الألفية في خفض هائل للطاقة لكل عملية حسابية، ثم استمر تحسن كفاءة الخوادم بأكثر من عشرة أضعاف بين 2010 و2024 بفضل التحسينات المعمارية وإدارة الطاقة. غير أن توقف خفض الجهد وارتفاع التسرب الكهربائي والطلب الهائل من السحابة والذكاء الاصطناعي يفرض اليوم الاعتماد على المسرعات المتخصصة وتحسين مراكز البيانات إلى جانب تصغير السيليكون.',
  executiveAbstractEn:
    'This research evaluates the balance between engineering efficiency gains from transistor scaling and surging global computing demand. Guided by Moore’s Law as a historical empirical trend—not an immutable law of physics—microprocessor miniaturization combined with Dennard scaling cut energy per operation dramatically. Even after voltage scaling stalled around 2005, modern server architectures improved performance per watt by over 10× between 2010 and 2024, yet cloud and AI growth pushes global data center electricity higher, requiring specialized accelerators alongside architectural optimization.',
  supervisorNoteAr: 'المشروع الأول في مادة البرمجة والذكاء الاصطناعي — الصف الثاني بكالوريا 2026–2027',
  supervisorNoteEn: 'First Research Project in Programming & AI — Grade 11 (2026–2027)',
  referenceAccessDate: '2026-12-09',
  showTeamSection: false,
  showLabSection: true,
  showBaselineTable: true,
  deletedChapters: [],
  chapterOrder: ['evolution', 'energy', 'demand', 'servers', 'accelerators'],
  imageOverrides: {},
  customSections: [],
  members: OFFICIAL_STUDENT_MEMBERS,
  chapters: {
    evolution: {
      title: {
        ar: 'تطور الحواسيب والمعالجات منذ الأربعينيات حتى اليوم',
        en: 'Evolution of Computers & Processors: 1940s to Today',
      },
      subtitle: {
        ar: 'المحور الأول · خمس حقب هندسية والطاقة لكل عملية',
        en: 'Chapter 1 · Five Hardware Eras & Energy per Operation',
      },
      deliverables: {
        ar: 'شرح المراحل الخمس (الصمامات المفرغة، الترانزستورات، الدوائر المتكاملة، المعالجات الدقيقة، المعالجات الحديثة) مع خط زمني ومقارنة الحجم والأداء والطاقة.',
        en: 'Covers all five eras (Vacuum Tubes, Transistors, ICs, Microprocessors, Modern CPUs) with visual timeline and energy-per-op comparison.',
      },
      visible: true,
    },
    energy: {
      title: {
        ar: 'التحديات الفيزيائية لقانون مور وتأثيرها على الطاقة',
        en: "Physical Limits of Moore's Law & Power Efficiency",
      },
      subtitle: {
        ar: 'المحور الثاني · التسرب الحراري وتضاعف الترانزستورات',
        en: 'Chapter 2 · Leakage, Thermal Limits & Doubling Trajectory',
      },
      deliverables: {
        ar: 'تحليل التسرب الكهربائي، تبديد الحرارة، وحدود تصغير الترانزستورات، مع تمييز قانون مور بوصفه اتجاهًا تجريبيًا تاريخيًا ومقارنة المنحنى النظري بالواقع.',
        en: 'Analyzes leakage currents, heat dissipation, scaling ceilings, and plots theoretical Moore doubling against actual processor data.',
      },
      visible: true,
    },
    demand: {
      title: {
        ar: 'انتشار الخدمات الرقمية ومراكز البيانات والاستطلاع الميداني',
        en: 'Digital Services Growth, Data Centers & Field Survey',
      },
      subtitle: {
        ar: 'المحور الثالث · الطلب الرقمي (2010–2025) والاستطلاع الميداني',
        en: 'Chapter 3 · Cloud/AI/Mobile Growth (2010–2025) & Live Survey',
      },
      deliverables: {
        ar: 'تأثير الحوسبة السحابية والذكاء الاصطناعي والهواتف الذكية، دور مراكز البيانات والخوادم، واستطلاع ميداني تفاعلي لقياس أنماط الاستخدام.',
        en: 'Examines cloud, AI, and mobile service expansion (2010–2025), data center infrastructure, and a live field survey.',
      },
      visible: true,
    },
    servers: {
      title: {
        ar: 'المقارنة الكمية والنوعية للخوادم وفق SPECpower_ssj2008',
        en: 'Quantitative & Qualitative Server Comparison (SPECpower_ssj2008)',
      },
      subtitle: {
        ar: 'المحور الرابع · خادم 2010 مقابل خادم حديث',
        en: 'Chapter 4 · 2010 Server vs. Modern Server Benchmark',
      },
      deliverables: {
        ar: 'مقارنة شاملة بين Dell PowerEdge R610 (2010) وPowerEdge R7615 الحديث تشمل المعالج، النوى، الأداء، الذاكرة، الطاقة، التبريد، التصميم الداخلي، والبرمجيات.',
        en: 'Complete comparison of Dell PowerEdge R610 (2010) and R7615 across CPU, cores, throughput, RAM, wattage, cooling, chassis, and software.',
      },
      visible: true,
    },
    accelerators: {
      title: {
        ar: 'تقييم مسرعات GPU و TPU والخلاصة البحثية النهائية',
        en: 'GPU & TPU Evaluation and Final Research Conclusion',
      },
      subtitle: {
        ar: 'المحور الخامس · مقارنة CPU وGPU وTPU والإجابة عن سؤال البحث',
        en: 'Chapter 5 · CPU vs. GPU vs. TPU & Executive Conclusion',
      },
      deliverables: {
        ar: 'مقارنة معمارية وطاقوية بين CPU وGPU وTPU، متى تكون المسرعات أكثر كفاءة، قيود التكلفة والتبريد والمرونة، والخلاصة النهائية المجيبة عن السؤال البحثي.',
        en: 'Compares CPU, GPU, and TPU mechanics, conditional efficiency advantages, deployment limits, and answers the main research question.',
      },
      visible: true,
    },
  },
};

const VALID_CHAPTERS = new Set<ChapterId>([
  'evolution',
  'energy',
  'demand',
  'servers',
  'accelerators',
]);

function mergeConfig(raw: Partial<SiteCmsConfig> | null): SiteCmsConfig {
  // Ignore outdated pre-v4 configs so old short student names or removed initiatives never leak back in
  if (!raw || typeof raw !== 'object' || raw.schemaVersion !== 4) {
    return DEFAULT_SITE_CONFIG;
  }

  const members =
    Array.isArray(raw.members) && raw.members.length === 5
      ? raw.members.map((m, i) => {
          const base = OFFICIAL_STUDENT_MEMBERS[i];
          const incomingCid: ChapterId | '' =
            typeof m?.chapterId === 'string' && VALID_CHAPTERS.has(m.chapterId as ChapterId)
              ? (m.chapterId as ChapterId)
              : base.chapterId;
          const isPlaceholderRole =
            !m?.roleTitle?.ar || m.roleTitle.ar.includes('الدور قابل للتحديد');
          const isPlaceholderSummary =
            !m?.workSummary?.ar || m.workSummary.ar.startsWith('لم يُحدَّد توزيع المهمة البحثية بعد');
          return {
            ...base,
            chapterId: incomingCid,
            roleTitle: isPlaceholderRole ? base.roleTitle : { ...base.roleTitle, ...m.roleTitle },
            workSummary: isPlaceholderSummary
              ? base.workSummary
              : { ...base.workSummary, ...m.workSummary },
          };
        })
      : OFFICIAL_STUDENT_MEMBERS;

  const chapters: Record<ChapterId, ChapterOverride> = { ...DEFAULT_SITE_CONFIG.chapters };
  if (raw.chapters && typeof raw.chapters === 'object') {
    (['evolution', 'energy', 'demand', 'servers', 'accelerators'] as ChapterId[]).forEach((cid) => {
      const incoming = raw.chapters?.[cid];
      if (incoming) {
        const hasLegacyDbLabel =
          cid === 'demand' &&
          ((incoming.subtitle?.ar && /Cloud SQL|PostgreSQL|محفوظ/i.test(incoming.subtitle.ar)) ||
            (incoming.deliverables?.ar && /Cloud SQL|PostgreSQL|محفوظ/i.test(incoming.deliverables.ar)));
        chapters[cid] = hasLegacyDbLabel
          ? DEFAULT_SITE_CONFIG.chapters[cid]
          : {
              title: { ...DEFAULT_SITE_CONFIG.chapters[cid].title, ...(incoming.title || {}) },
              subtitle: { ...DEFAULT_SITE_CONFIG.chapters[cid].subtitle, ...(incoming.subtitle || {}) },
              deliverables: {
                ...DEFAULT_SITE_CONFIG.chapters[cid].deliverables,
                ...(incoming.deliverables || {}),
              },
              visible: typeof incoming.visible === 'boolean' ? incoming.visible : true,
            };
      }
    });
  }

  const deletedChapters = Array.isArray(raw.deletedChapters)
    ? raw.deletedChapters.filter((c): c is ChapterId => VALID_CHAPTERS.has(c))
    : [];

  const chapterOrder =
    Array.isArray(raw.chapterOrder) && raw.chapterOrder.length === 5
      ? raw.chapterOrder.filter((c): c is ChapterId => VALID_CHAPTERS.has(c))
      : DEFAULT_SITE_CONFIG.chapterOrder;

  const customSections = Array.isArray(raw.customSections)
    ? raw.customSections
        .filter((s) => s && typeof s.id === 'string' && s.title)
        .map((s) => ({ ...s, placement: 'home' as const }))
    : [];

  const imageOverrides =
    raw.imageOverrides && typeof raw.imageOverrides === 'object' ? { ...raw.imageOverrides } : {};

  return {
    ...DEFAULT_SITE_CONFIG,
    ...raw,
    schemaVersion: 4,
    deletedChapters,
    chapterOrder: chapterOrder.length === 5 ? chapterOrder : DEFAULT_SITE_CONFIG.chapterOrder,
    customSections,
    imageOverrides,
    members,
    chapters,
  };
}

function loadSavedSiteConfig(): SiteCmsConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    return mergeConfig(JSON.parse(raw) as Partial<SiteCmsConfig>);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function normalizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  const gdriveFileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveFileMatch && gdriveFileMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${gdriveFileMatch[1]}`;
  }
  const gdriveParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (gdriveParamMatch && gdriveParamMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${gdriveParamMatch[1]}`;
  }
  return trimmed;
}

export function isValidClientImageSrc(url: string): boolean {
  const normalized = normalizeImageUrl(url);
  const trimmed = normalized.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('./assets/') ||
    trimmed.startsWith('./images/')
  ) {
    return true;
  }
  if (/^https:\/\/[^\s<>"']+$/i.test(trimmed)) return true;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) return true;
  return false;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  currentPage: PageId;
  navigateTo: (page: PageId) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  siteConfig: SiteCmsConfig;
  updateSiteConfig: (updater: (prev: SiteCmsConfig) => SiteCmsConfig) => void;
  importSiteConfigJson: (jsonText: string) => { ok: boolean; error?: string };
  resetSiteConfig: () => void;
  publishSiteConfigToDb: (
    token: string,
    configOverride?: SiteCmsConfig,
    uid?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  resolveImage: (imageKey: string, fallbackUrl: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

const VALID_PAGES: Set<PageId> = new Set([
  'home',
  'evolution',
  'energy',
  'demand',
  'servers',
  'accelerators',
  'references',
  'team',
]);

function parseHashRoute(): PageId {
  const raw = window.location.hash.replace('#', '');
  if (raw === 'nawaa-control' || raw === 'project-studio') return 'admin';
  return VALID_PAGES.has(raw as PageId) ? (raw as PageId) : 'home';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('light');
  const [currentPage, setCurrentPage] = useState<PageId>(parseHashRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteCmsConfig>(loadSavedSiteConfig);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetchPublishedCmsConfig()
      .then((incomingRaw) => {
        if (active && incomingRaw && typeof incomingRaw === 'object') {
          const incoming = incomingRaw as Partial<SiteCmsConfig>;
          if (incoming.schemaVersion === 4) {
            const merged = mergeConfig(incoming);
            setSiteConfig(merged);
            try {
              window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            } catch {
              // Ignore quota error
            }
          }
        }
      })
      .catch(() => {
        // Keep local cache if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (page === 'admin') {
      window.location.hash = '#nawaa-control';
    } else {
      window.location.hash = page === 'home' ? '' : `#${page}`;
    }
    window.scrollTo(0, 0);
    setSearchOpen(false);
  }, []);

  const updateSiteConfig = useCallback((updater: (prev: SiteCmsConfig) => SiteCmsConfig) => {
    setSiteConfig((prev) => {
      const next = { ...updater(prev), schemaVersion: 4 };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const importSiteConfigJson = useCallback((jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SiteCmsConfig>;
      const merged = mergeConfig({ ...parsed, schemaVersion: 4 });
      setSiteConfig(merged);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return { ok: true };
    } catch {
      return { ok: false, error: 'صيغة JSON غير صالحة.' };
    }
  }, []);

  const resetSiteConfig = useCallback(() => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem('computing_beyond_cms_v3');
      window.localStorage.removeItem('computing_beyond_cms_v2');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const publishSiteConfigToDb = useCallback(
    async (
      token: string,
      configOverride?: SiteCmsConfig,
      uid?: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const payload = { ...(configOverride || siteConfig), schemaVersion: 4 };
      let firestoreOk = false;

      if (uid) {
        try {
          await savePublishedCmsToFirestore(payload as unknown as Record<string, unknown>, uid);
          firestoreOk = true;
        } catch {
          // Will report below if backend also fails
        }
      }

      try {
        const res = await fetch('/api/cms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ config: payload }),
        });
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = (await res.json()) as { error?: string };
          if (!res.ok) {
            if (res.status === 401 || res.status === 403) {
              return { ok: false, error: data.error || 'Unauthorized admin account.' };
            }
            if (firestoreOk) return { ok: true };
            return { ok: false, error: data.error || 'Failed to publish site changes.' };
          }
          return { ok: true };
        }
        if (firestoreOk) return { ok: true };
        return { ok: false, error: 'Failed to publish site changes.' };
      } catch {
        if (firestoreOk) return { ok: true };
        return { ok: false, error: 'Network error while publishing changes.' };
      }
    },
    [siteConfig]
  );

  const resolveImage = useCallback(
    (imageKey: string, fallbackUrl: string): string => {
      const override = siteConfig.imageOverrides?.[imageKey];
      if (override && isValidClientImageSrc(override)) {
        return normalizeImageUrl(override);
      }
      return fallbackUrl;
    },
    [siteConfig.imageOverrides]
  );

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        currentPage,
        navigateTo,
        searchOpen,
        setSearchOpen,
        siteConfig,
        updateSiteConfig,
        importSiteConfigJson,
        resetSiteConfig,
        publishSiteConfigToDb,
        resolveImage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Check,
  CloudUpload,
  Database,
  Download,
  Eye,
  Globe,
  Image as ImageIcon,
  Layers,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  ChapterId,
  CustomSectionItem,
  isValidClientImageSrc,
  useApp,
} from '../contexts/AppContext.tsx';
import { useAuth } from '../contexts/AuthContext.tsx';
import { IMAGES } from '../data/researchData.ts';
import {
  AdminSurveyRecord,
  deleteAdminSurveyRecord,
  fetchAdminSurveyRecords,
  SurveySummary,
} from '../lib/dataService.ts';

type StudioTab = 'sections' | 'surveys' | 'media' | 'school' | 'team' | 'sync';

const ROLE_LABELS: Record<string, { ar: string; en: string }> = {
  student: { ar: 'طالب', en: 'Student' },
  researcher: { ar: 'باحث أكاديمي', en: 'Academic Researcher' },
  engineer: { ar: 'مهندس تقني', en: 'Engineer' },
  faculty: { ar: 'عضو هيئة تدريس / معلم', en: 'Educator / Faculty' },
  other: { ar: 'مشارك آخر', en: 'Other' },
};

const SURVEY_SERVICE_LABELS: Record<string, { ar: string; en: string }> = {
  ai_assistants: { ar: 'مساعدات الذكاء الاصطناعي', en: 'AI Assistants' },
  video_streaming: { ar: 'بث الفيديو والسحابة', en: 'Video Streaming' },
  cloud_storage: { ar: 'التخزين السحابي', en: 'Cloud Storage' },
  academic_compute: { ar: 'الحوسبة البحثية والبرمجة', en: 'Academic Compute' },
  social_mobile: { ar: 'تطبيقات الهواتف والتواصل', en: 'Mobile & Social' },
};

const AI_FREQ_LABELS: Record<string, { ar: string; en: string }> = {
  never: { ar: 'نادرًا', en: 'Rarely / Never' },
  weekly: { ar: 'أسبوعيًا', en: 'Weekly' },
  daily: { ar: 'يوميًا', en: 'Daily' },
  heavy: { ar: 'مكثف يوميًا', en: 'Heavy Daily' },
};

interface ImageSlotMeta {
  key: keyof typeof IMAGES;
  labelAr: string;
  labelEn: string;
  plateCode: string;
}

const IMAGE_SLOTS: ImageSlotMeta[] = [
  { key: 'heroWafer', labelAr: 'صورة الغلاف (رقاقة السيليكون والخوادم)', labelEn: 'Cover Moore & Server Plate', plateCode: 'Plate 0.1' },
  { key: 'evolutionOverview', labelAr: 'بانوراما الحقب الخمس لتطور المعالجات', labelEn: 'Five-Era Evolution Panorama', plateCode: 'Plate 1.0' },
  { key: 'thermalDie', labelAr: 'مقطع التسرب الحراري والسيليكون المظلم', labelEn: 'Thermal & Dark Silicon Cutaway', plateCode: 'Plate 2.1' },
  { key: 'datacenter', labelAr: 'مقطع الطلب الرقمي ومراكز البيانات', labelEn: 'Digital Demand & Data Center', plateCode: 'Plate 3.1' },
  { key: 'serverChassis', labelAr: 'المقطع التفكيكي للخادم المؤسسي (1U)', labelEn: 'Exploded 1U Server Architecture', plateCode: 'Plate 4.1' },
  { key: 'gpuModule', labelAr: 'المقطع التفكيكي لمسرعات GPU / TPU', labelEn: 'AI Tensor Accelerator Cutaway', plateCode: 'Plate 5.1' },
];

async function compressImageFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const maxWidth = 960;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let quality = 0.82;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 220_000 && quality > 0.45) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > 260_000) {
          reject(new Error('Compressed image is still too large. Please pick a smaller image.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const AdminPage: React.FC = () => {
  const {
    lang,
    toggleLang,
    navigateTo,
    siteConfig,
    updateSiteConfig,
    importSiteConfigJson,
    resetSiteConfig,
    publishSiteConfigToDb,
    resolveImage,
  } = useApp();
  const { user, signInWithGoogle, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<StudioTab>('sections');
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [isAdminVerified, setIsAdminVerified] = useState<boolean | null>(null);
  const [importText, setImportText] = useState('');
  const [surveyTotal, setSurveyTotal] = useState<number | null>(null);
  const [surveySummary, setSurveySummary] = useState<SurveySummary | null>(null);
  const [surveyRecords, setSurveyRecords] = useState<AdminSurveyRecord[]>([]);
  const [surveysLoading, setSurveysLoading] = useState(false);
  const [deletingSurveyId, setDeletingSurveyId] = useState<string | number | null>(null);

  // New Custom Section Draft State
  const [newSecTitleAr, setNewSecTitleAr] = useState('');
  const [newSecTitleEn, setNewSecTitleEn] = useState('');
  const [newSecSubtitleAr, setNewSecSubtitleAr] = useState('');
  const [newSecBodyAr, setNewSecBodyAr] = useState('');
  const [newSecImageUrl, setNewSecImageUrl] = useState('');
  const [newSecCaptionAr, setNewSecCaptionAr] = useState('');
  const [newSecRefLabel, setNewSecRefLabel] = useState('');
  const [newSecRefUrl, setNewSecRefUrl] = useState('');

  // Image URL input drafts per plate key
  const [imageUrlDrafts, setImageUrlDrafts] = useState<Record<string, string>>({});

  const flash = (text: string, type: 'ok' | 'err' = 'ok') => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 3500);
  };

  const loadSurveyData = useCallback(async () => {
    setSurveysLoading(true);
    try {
      const token = user ? await user.getIdToken() : null;
      const data = await fetchAdminSurveyRecords(token);
      setSurveySummary(data.summary);
      setSurveyRecords(data.responses);
      setSurveyTotal(data.summary.totalResponses);
    } catch {
      // Keep previous count if offline
    } finally {
      setSurveysLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadSurveyData();
  }, [loadSurveyData]);

  useEffect(() => {
    if (!user) {
      setIsAdminVerified(null);
      return;
    }
    let active = true;
    user
      .getIdToken()
      .then((token) =>
        fetch('/api/cms/role', { headers: { Authorization: `Bearer ${token}` } })
      )
      .then(async (r) => {
        const ct = r.headers.get('content-type') || '';
        if (r.ok && ct.includes('application/json')) {
          return (await r.json()) as { isAdmin?: boolean };
        }
        return null;
      })
      .then((data) => {
        if (!active) return;
        if (data && typeof data.isAdmin === 'boolean') {
          setIsAdminVerified(data.isAdmin);
        } else {
          setIsAdminVerified(user.email?.toLowerCase() === 'yassermohammedfi@gmail.com');
        }
      })
      .catch(() => {
        if (active) {
          setIsAdminVerified(user.email?.toLowerCase() === 'yassermohammedfi@gmail.com');
        }
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handlePublishCloudSql = async () => {
    let activeUser = user;
    if (!activeUser) {
      activeUser = await signInWithGoogle();
      if (!activeUser) return;
    }
    setPublishing(true);
    try {
      const token = await activeUser.getIdToken();
      const res = await publishSiteConfigToDb(token, siteConfig, activeUser.uid);
      if (res.ok) {
        flash(
          lang === 'ar'
            ? 'تم نشر كافة التعديلات وحفظها للجميع بنجاح.'
            : 'All changes published and saved for all visitors.'
        );
      } else {
        flash(res.error || 'Publish failed', 'err');
      }
    } finally {
      setPublishing(false);
    }
  };

  const handleDeleteSurvey = async (record: AdminSurveyRecord) => {
    setDeletingSurveyId(record.id);
    try {
      const token = user ? await user.getIdToken() : null;
      await deleteAdminSurveyRecord(record, token);
      await loadSurveyData();
      flash(lang === 'ar' ? 'تم حذف الاستجابة من السجل.' : 'Survey response deleted.');
    } catch {
      flash(
        lang === 'ar'
          ? 'تعذر حذف الاستجابة؛ تأكد من تسجيل الدخول بحساب المشرف.'
          : 'Failed to delete survey response; verify admin login.',
        'err'
      );
    } finally {
      setDeletingSurveyId(null);
    }
  };

  const handleMoveChapter = (cid: ChapterId, dir: -1 | 1) => {
    updateSiteConfig((prev) => {
      const order = [...prev.chapterOrder];
      const idx = order.indexOf(cid);
      const targetIdx = idx + dir;
      if (idx < 0 || targetIdx < 0 || targetIdx >= order.length) return prev;
      [order[idx], order[targetIdx]] = [order[targetIdx], order[idx]];
      return { ...prev, chapterOrder: order };
    });
  };

  const handleSoftDeleteChapter = (cid: ChapterId) => {
    updateSiteConfig((prev) => ({
      ...prev,
      deletedChapters: prev.deletedChapters.includes(cid)
        ? prev.deletedChapters
        : [...prev.deletedChapters, cid],
    }));
    flash(lang === 'ar' ? 'تم حذف المحور من الظهور العام (يمكنك استرجاعه في أي وقت).' : 'Chapter removed from public view (recoverable).');
  };

  const handleRestoreChapter = (cid: ChapterId) => {
    updateSiteConfig((prev) => ({
      ...prev,
      deletedChapters: prev.deletedChapters.filter((id) => id !== cid),
    }));
    flash(lang === 'ar' ? 'تمت استعادة المحور إلى الموقع.' : 'Chapter restored.');
  };

  const handleAddCustomSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSecTitleAr.trim().length < 2 || newSecBodyAr.trim().length < 5) {
      flash(
        lang === 'ar'
          ? 'يرجى إدخال عنوان ومحتوى القسم الجديد أولاً.'
          : 'Please enter a title and body for the new section.',
        'err'
      );
      return;
    }
    if (newSecImageUrl.trim() && !isValidClientImageSrc(newSecImageUrl)) {
      flash(
        lang === 'ar'
          ? 'رابط الصورة غير آمن؛ استخدم رابط https:// أو ارفع صورة من الجهاز.'
          : 'Unsafe image URL; use https:// or upload a local file.',
        'err'
      );
      return;
    }

    const newItem: CustomSectionItem = {
      id: `sec_${Date.now()}`,
      title: { ar: newSecTitleAr.trim(), en: newSecTitleEn.trim() || newSecTitleAr.trim() },
      subtitle: { ar: newSecSubtitleAr.trim(), en: newSecSubtitleAr.trim() },
      body: { ar: newSecBodyAr.trim(), en: newSecBodyAr.trim() },
      imageUrl: newSecImageUrl.trim() || undefined,
      imageCaption: newSecCaptionAr.trim()
        ? { ar: newSecCaptionAr.trim(), en: newSecCaptionAr.trim() }
        : undefined,
      referenceLabel: newSecRefLabel.trim() || undefined,
      referenceUrl: newSecRefUrl.trim() || undefined,
      visible: true,
      placement: 'home',
    };

    updateSiteConfig((prev) => ({
      ...prev,
      customSections: [...(prev.customSections || []), newItem],
    }));

    setNewSecTitleAr('');
    setNewSecTitleEn('');
    setNewSecSubtitleAr('');
    setNewSecBodyAr('');
    setNewSecImageUrl('');
    setNewSecCaptionAr('');
    setNewSecRefLabel('');
    setNewSecRefUrl('');
    flash(lang === 'ar' ? 'تمت إضافة القسم المخصص بنجاح.' : 'Custom section added.');
  };

  const handleMoveCustomSection = (id: string, dir: -1 | 1) => {
    updateSiteConfig((prev) => {
      const list = [...(prev.customSections || [])];
      const idx = list.findIndex((s) => s.id === id);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, customSections: list };
    });
  };

  const handleUploadPlateImage = async (key: string, file?: File | null) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      updateSiteConfig((prev) => ({
        ...prev,
        imageOverrides: { ...prev.imageOverrides, [key]: dataUrl },
      }));
      flash(lang === 'ar' ? 'تم تحديث الصورة وضغطها بنجاح.' : 'Image uploaded and compressed.');
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload error', 'err');
    }
  };

  const handleUploadCustomSectionImage = async (file?: File | null, targetId?: string) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      if (targetId) {
        updateSiteConfig((prev) => ({
          ...prev,
          customSections: prev.customSections.map((s) =>
            s.id === targetId ? { ...s, imageUrl: dataUrl } : s
          ),
        }));
        flash(lang === 'ar' ? 'تم تحديث صورة القسم.' : 'Section image updated.');
      } else {
        setNewSecImageUrl(dataUrl);
        flash(lang === 'ar' ? 'تم تجهيز الصورة للقسم الجديد.' : 'Image attached to draft.');
      }
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload error', 'err');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(siteConfig, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'computing-beyond-studio-config.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    flash(lang === 'ar' ? 'تم تنزيل ملف الإعدادات JSON.' : 'JSON exported.');
  };

  const handleImportJson = () => {
    const res = importSiteConfigJson(importText);
    if (res.ok) {
      setImportText('');
      flash(lang === 'ar' ? 'تم استيراد التعديلات بنجاح.' : 'Config imported.');
    } else {
      flash(res.error || 'Invalid JSON', 'err');
    }
  };

  const navTabs: Array<{
    id: StudioTab;
    ar: string;
    en: string;
    icon: React.FC<{ className?: string }>;
    badge?: number | null;
  }> = [
    { id: 'sections', ar: 'إدارة الأقسام (حذف/إضافة)', en: 'Sections Manager', icon: Layers },
    { id: 'surveys', ar: 'نتائج الاستطلاع', en: 'Survey Results', icon: BarChart3, badge: surveyTotal },
    { id: 'media', ar: 'الصور والوسائط', en: 'Media & Images', icon: ImageIcon },
    { id: 'school', ar: 'نصوص المشروع والغلاف', en: 'Project & Cover Copy', icon: Sliders },
    { id: 'team', ar: 'فريق البحث والمحاور', en: 'Team & Chapters', icon: Users },
    { id: 'sync', ar: 'النشر السحابي والنسخ', en: 'Cloud Sync & Backup', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[#0B1016] text-[#E6EDF3]">
      {/* Standalone Distinct Studio Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#212A36] bg-[#111821]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded border border-[#2F4F48] bg-[#142923] text-[#4EC994]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#7EE2B8]">
                <span>BACKSTAGE CONTROL STUDIO</span>
                <span>·</span>
                <span>{siteConfig.projectCode}</span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-white">
                {lang === 'ar' ? 'لوحة التحكم المنفصلة — خلف الكواليس' : 'Standalone Site Control Studio'}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#283342] bg-[#17202B] px-3 py-1.5 text-xs font-medium text-[#C5D1DE] hover:border-[#4EC994] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#4EC994]" />
              <span className="font-mono">{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#283342] bg-[#17202B] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#4EC994] cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-[#4EC994]" />
              <span>{lang === 'ar' ? 'الخروج للموقع العام' : 'Exit to Public Site'}</span>
            </button>

            <button
              type="button"
              disabled={publishing}
              onClick={() => void handlePublishCloudSql()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[#23865F] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1D704F] disabled:opacity-60 cursor-pointer"
            >
              <CloudUpload className="h-3.5 w-3.5" />
              <span>
                {publishing
                  ? lang === 'ar'
                    ? 'جاري النشر...'
                    : 'Publishing...'
                  : lang === 'ar'
                    ? 'نشر التعديلات للجميع'
                    : 'Publish Changes'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Admin Auth & Status Strip */}
        <div className="flex flex-col gap-3 rounded border border-[#212A36] bg-[#131B24] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 text-xs">
            <div className="font-semibold text-white">
              {user
                ? `${lang === 'ar' ? 'مسجل الدخول:' : 'Signed in:'} ${user.email || user.displayName}`
                : lang === 'ar'
                  ? 'وضع التحرير المحلي — سجّل الدخول بحساب Google المعتمد للنشر الدائم'
                  : 'Local Edit Mode — Sign in with authorized Google admin to publish'}
            </div>
            <div className="text-[#8B98A8]">
              {user && isAdminVerified === true && (
                <span className="text-[#4EC994]">
                  {lang === 'ar'
                    ? '✓ حساب مشرف معتمد — يمكنك نشر التغييرات ومراجعة إجابات الاستطلاع.'
                    : '✓ Verified Admin — Authorized to publish changes and manage surveys.'}
                </span>
              )}
              {user && isAdminVerified === false && (
                <span className="text-[#E2B978]">
                  {lang === 'ar'
                    ? '⚠ هذا البريد للمعاينة المحلية فقط (غير مدرج ضمن المشرفين للنشر العام).'
                    : '⚠ Local preview only (email not authorized for public publishing).'}
                </span>
              )}
              {!user && (
                <span>
                  {lang === 'ar'
                    ? 'جميع تعديلاتك تُحفظ لحظيًا على جهازك للمعاينة قبل النشر السحابي.'
                    : 'Edits save immediately in browser storage for preview before cloud publish.'}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('surveys')}
              className="inline-flex min-h-[38px] items-center gap-2 rounded border border-[#2B3748] bg-[#0E141C] px-3 py-1.5 text-xs hover:border-[#4EC994] cursor-pointer"
            >
              <BarChart3 className="h-3.5 w-3.5 text-[#E2B978]" />
              <span className="text-[#9FB0C3]">
                {lang === 'ar' ? 'عداد الاستطلاع:' : 'Survey Count:'}
              </span>
              <span className="font-mono font-bold text-[#7EE2B8] tabular-nums">
                {surveyTotal ?? 0}
              </span>
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#2B3748] bg-[#17202B] px-3 py-1.5 text-xs font-medium text-[#C5D1DE] hover:border-[#C18B61] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#2F4F48] bg-[#142923] px-3.5 py-1.5 text-xs font-semibold text-[#7EE2B8] hover:bg-[#1A352E] cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'دخول المشرف عبر Google' : 'Admin Google Sign-In'}</span>
              </button>
            )}
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded border px-4 py-3 text-xs font-semibold ${
              notice.type === 'ok'
                ? 'border-[#2F4F48] bg-[#142923] text-[#7EE2B8]'
                : 'border-[#7C3A3A] bg-[#281518] text-[#F5A8A8]'
            }`}
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>{notice.text}</span>
          </div>
        )}

        {/* Studio Layout: Sidebar Nav + Main Workspace */}
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto rounded border border-[#212A36] bg-[#131B24] p-2">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-h-[44px] items-center justify-between gap-2.5 rounded px-3 py-2.5 text-start text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#23865F] text-white'
                        : 'text-[#9FB0C3] hover:bg-[#1B2531] hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{tab[lang]}</span>
                    </span>
                    {typeof tab.badge === 'number' && (
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-[#0E141C] text-[#7EE2B8]'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: SECTIONS MANAGER (Toggle, Reorder, Delete, Restore, Add Custom) */}
            {activeTab === 'sections' && (
              <div className="space-y-6">
                {/* Core Sections Visibility */}
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar'
                      ? 'التحكم في إظهار الأقسام الرئيسية بالصفحة الرئيسية والشريط العلوي'
                      : 'Homepage & Navigation Block Toggles'}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        { key: 'showTeamSection', ar: 'قسم فريق البحث العلمي في الرئيسية', en: 'Research Team Section' },
                        { key: 'showLabSection', ar: 'المختبر التفاعلي في الرئيسية', en: 'Homepage Interactive Lab' },
                        { key: 'showBaselineTable', ar: 'جدول المؤشرات المرجعية (الجدول 0.1)', en: 'Empirical Baseline Table' },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="flex min-h-[44px] items-center justify-between gap-3 rounded border border-[#24303F] bg-[#0E141C] px-4 py-2.5 text-xs cursor-pointer"
                      >
                        <span className="font-medium text-[#E6EDF3]">{item[lang]}</span>
                        <input
                          type="checkbox"
                          checked={siteConfig[item.key]}
                          onChange={(e) =>
                            updateSiteConfig((prev) => ({ ...prev, [item.key]: e.target.checked }))
                          }
                          className="h-4 w-4 accent-[#23865F]"
                        />
                      </label>
                    ))}
                  </div>
                </section>

                {/* Five Chapters Order / Visibility / Soft Delete */}
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      {lang === 'ar'
                        ? 'ترتيب وحذف واسترجاع المحاور العلمية الخمسة'
                        : 'Core Research Chapters (Order, Visibility & Delete/Restore)'}
                    </h2>
                    <p className="mt-1 text-xs text-[#8B98A8]">
                      {lang === 'ar'
                        ? 'حذف محور يخفيه من شريط التنقل وفهرس الرئيسية بالكامل دون فقدان بياناته، ويمكنك استرجاعه بنقرة واحدة.'
                        : 'Deleting a chapter removes it from navigation and index while preserving data for instant restore.'}
                    </p>
                  </div>

                  <div className="divide-y divide-[#212A36] rounded border border-[#24303F] bg-[#0E141C]">
                    {siteConfig.chapterOrder.map((cid, idx) => {
                      const ch = siteConfig.chapters[cid];
                      const isDeleted = siteConfig.deletedChapters.includes(cid);
                      return (
                        <div
                          key={cid}
                          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-mono text-[#E2B978]">0{idx + 1}</span>
                              <span className={`font-bold ${isDeleted ? 'line-through text-[#7A8694]' : 'text-white'}`}>
                                {ch.title[lang]}
                              </span>
                              {isDeleted && (
                                <span className="rounded bg-[#3D1D1D] px-2 py-0.5 text-[10px] text-[#F5A8A8]">
                                  {lang === 'ar' ? 'محذوف' : 'Deleted'}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#8B98A8]">{ch.subtitle[lang]}</p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveChapter(cid, -1)}
                              aria-label="Move up"
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#283342] bg-[#17202B] text-[#C5D1DE] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === siteConfig.chapterOrder.length - 1}
                              onClick={() => handleMoveChapter(cid, 1)}
                              aria-label="Move down"
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#283342] bg-[#17202B] text-[#C5D1DE] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            {isDeleted ? (
                              <button
                                type="button"
                                onClick={() => handleRestoreChapter(cid)}
                                className="inline-flex h-8 items-center gap-1 rounded border border-[#2F4F48] bg-[#142923] px-3 text-xs font-semibold text-[#7EE2B8] cursor-pointer"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>{lang === 'ar' ? 'استرجاع' : 'Restore'}</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleSoftDeleteChapter(cid)}
                                className="inline-flex h-8 items-center gap-1 rounded border border-[#5B2B2B] bg-[#281518] px-3 text-xs font-semibold text-[#F5A8A8] hover:bg-[#3A1D21] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>{lang === 'ar' ? 'حذف القسم' : 'Delete'}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Add New Custom Section */}
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar' ? 'إضافة قسم جديد بالكامل (مع صورة ومرجع)' : 'Add New Custom Section (with Image & Reference)'}
                  </h2>

                  <form onSubmit={handleAddCustomSection} className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'عنوان القسم (عربي)*' : 'Section Title (AR)*'}
                      </label>
                      <input
                        type="text"
                        required
                        value={newSecTitleAr}
                        onChange={(e) => setNewSecTitleAr(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'عنوان القسم (إنجليزي)' : 'Section Title (EN)'}
                      </label>
                      <input
                        type="text"
                        value={newSecTitleEn}
                        onChange={(e) => setNewSecTitleEn(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'عنوان فرعي / تصنيف' : 'Subtitle / Tag'}
                      </label>
                      <input
                        type="text"
                        value={newSecSubtitleAr}
                        onChange={(e) => setNewSecSubtitleAr(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'النص العلمي / المحتوى*' : 'Body Content*'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={newSecBodyAr}
                        onChange={(e) => setNewSecBodyAr(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'صورة للقسم (رابط https أو رفع من الجهاز)' : 'Image (https:// URL or File Upload)'}
                      </label>
                      <div className="mt-1 flex gap-2">
                        <input
                          type="text"
                          value={newSecImageUrl}
                          onChange={(e) => setNewSecImageUrl(e.target.value)}
                          placeholder="https://... or upload ->"
                          className="flex-1 rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                        />
                        <label className="inline-flex items-center gap-1 rounded border border-[#2F4F48] bg-[#142923] px-3 py-2 text-xs font-semibold text-[#7EE2B8] cursor-pointer">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{lang === 'ar' ? 'رفع' : 'Upload'}</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => void handleUploadCustomSectionImage(e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'شرح الصورة' : 'Image Caption'}
                      </label>
                      <input
                        type="text"
                        value={newSecCaptionAr}
                        onChange={(e) => setNewSecCaptionAr(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'اسم المرجع' : 'Reference Label'}
                      </label>
                      <input
                        type="text"
                        value={newSecRefLabel}
                        onChange={(e) => setNewSecRefLabel(e.target.value)}
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#9FB0C3]">
                        {lang === 'ar' ? 'رابط المرجع (https://)' : 'Reference URL'}
                      </label>
                      <input
                        type="url"
                        value={newSecRefUrl}
                        onChange={(e) => setNewSecRefUrl(e.target.value)}
                        placeholder="https://..."
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-2 flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#23865F] px-5 py-2 text-xs font-bold text-white hover:bg-[#1D704F] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        <span>{lang === 'ar' ? 'إضافة القسم الآن' : 'Add Custom Section'}</span>
                      </button>
                    </div>
                  </form>

                  {/* Existing Custom Sections List */}
                  {siteConfig.customSections.length > 0 && (
                    <div className="space-y-3 border-t border-[#212A36] pt-4">
                      <h3 className="text-xs font-bold text-[#7EE2B8]">
                        {lang === 'ar'
                          ? `الأقسام المخصصة المضافة (${siteConfig.customSections.length})`
                          : `Custom Sections (${siteConfig.customSections.length})`}
                      </h3>
                      {siteConfig.customSections.map((sec, idx) => (
                        <div
                          key={sec.id}
                          className="space-y-3 rounded border border-[#24303F] bg-[#0E141C] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-[#E2B978]">
                              #{idx + 1} · {lang === 'ar' ? 'الصفحة الرئيسية' : 'Homepage'}
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                              <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={sec.visible}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    updateSiteConfig((prev) => ({
                                      ...prev,
                                      customSections: prev.customSections.map((s) =>
                                        s.id === sec.id ? { ...s, visible: checked } : s
                                      ),
                                    }));
                                  }}
                                  className="accent-[#23865F]"
                                />
                                <span>{lang === 'ar' ? 'ظاهر' : 'Visible'}</span>
                              </label>
                              <button
                                type="button"
                                onClick={() => handleMoveCustomSection(sec.id, -1)}
                                className="rounded border border-[#283342] p-1 text-[#C5D1DE] cursor-pointer"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveCustomSection(sec.id, 1)}
                                className="rounded border border-[#283342] p-1 text-[#C5D1DE] cursor-pointer"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateSiteConfig((prev) => ({
                                    ...prev,
                                    customSections: prev.customSections.filter((s) => s.id !== sec.id),
                                  }))
                                }
                                className="inline-flex items-center gap-1 rounded border border-[#5B2B2B] bg-[#281518] px-2.5 py-1 text-[11px] font-semibold text-[#F5A8A8] cursor-pointer"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>{lang === 'ar' ? 'حذف نهائي' : 'Delete'}</span>
                              </button>
                            </div>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              value={sec.title.ar}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateSiteConfig((prev) => ({
                                  ...prev,
                                  customSections: prev.customSections.map((s) =>
                                    s.id === sec.id ? { ...s, title: { ...s.title, ar: val } } : s
                                  ),
                                }));
                              }}
                              className="rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                            />
                            <label className="inline-flex items-center justify-center gap-1.5 rounded border border-[#2F4F48] bg-[#142923] px-3 py-1.5 text-xs font-semibold text-[#7EE2B8] cursor-pointer">
                              <Upload className="h-3.5 w-3.5" />
                              <span>{lang === 'ar' ? 'تغيير / رفع صورة القسم' : 'Upload Section Image'}</span>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                  void handleUploadCustomSectionImage(e.target.files?.[0], sec.id)
                                }
                              />
                            </label>
                            <textarea
                              rows={2}
                              value={sec.body.ar}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateSiteConfig((prev) => ({
                                  ...prev,
                                  customSections: prev.customSections.map((s) =>
                                    s.id === sec.id ? { ...s, body: { ...s.body, ar: val } } : s
                                  ),
                                }));
                              }}
                              className="sm:col-span-2 rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB 2: FIELD SURVEY COUNTER & RESPONSES */}
            {activeTab === 'surveys' && (
              <div className="space-y-6">
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-white">
                        {lang === 'ar'
                          ? 'سجل المشاركين ونتائج الاستطلاع الميداني'
                          : 'Field Survey Participants & Responses'}
                      </h2>
                      <p className="mt-1 text-xs text-[#8B98A8]">
                        {lang === 'ar'
                          ? 'تظهر هنا جميع الإجابات المرسلة من الزوار بدون الحاجة لتسجيل الدخول، مع العداد الحي لإجمالي المشاركين.'
                          : 'All public visitor survey submissions appear here in real time alongside the participant counter.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={surveysLoading}
                      onClick={() => void loadSurveyData()}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#2F4F48] bg-[#142923] px-3.5 py-1.5 text-xs font-semibold text-[#7EE2B8] hover:bg-[#1A352E] disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${surveysLoading ? 'animate-spin' : ''}`} />
                      <span>{lang === 'ar' ? 'تحديث النتائج' : 'Refresh'}</span>
                    </button>
                  </div>

                  {/* Live Survey Counter & KPI Cards */}
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded border border-[#2F4F48] bg-[#0E141C] p-4 space-y-1">
                      <div className="text-[11px] text-[#9FB0C3]">
                        {lang === 'ar' ? 'عداد المشاركين في الاستطلاع' : 'Survey Participants Counter'}
                      </div>
                      <div className="font-mono text-2xl font-bold text-[#4EC994] tabular-nums">
                        {surveySummary?.totalResponses ?? surveyTotal ?? 0}
                      </div>
                    </div>

                    <div className="rounded border border-[#24303F] bg-[#0E141C] p-4 space-y-1">
                      <div className="text-[11px] text-[#9FB0C3]">
                        {lang === 'ar' ? 'متوسط الاستخدام اليومي' : 'Avg Daily Cloud Hours'}
                      </div>
                      <div className="font-mono text-2xl font-bold text-[#E2B978] tabular-nums">
                        {surveySummary?.avgDailyCloudHours ?? 0} h
                      </div>
                    </div>

                    <div className="rounded border border-[#24303F] bg-[#0E141C] p-4 space-y-1">
                      <div className="text-[11px] text-[#9FB0C3]">
                        {lang === 'ar' ? 'متوسط الأجهزة المتصلة' : 'Avg Connected Devices'}
                      </div>
                      <div className="font-mono text-2xl font-bold text-white tabular-nums">
                        {surveySummary?.avgConnectedDevices ?? 0}
                      </div>
                    </div>

                    <div className="rounded border border-[#24303F] bg-[#0E141C] p-4 space-y-1">
                      <div className="text-[11px] text-[#9FB0C3]">
                        {lang === 'ar' ? 'يفضّلون كفاءة الطاقة' : 'Prefer Energy Efficiency'}
                      </div>
                      <div className="font-mono text-2xl font-bold text-[#7EE2B8] tabular-nums">
                        {surveySummary?.efficiencyPreferencePct ?? 0}%
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h3 className="text-sm font-bold text-white">
                    {lang === 'ar'
                      ? `الإجابات المسجلة (${surveyRecords.length})`
                      : `Submitted Responses (${surveyRecords.length})`}
                  </h3>

                  {surveyRecords.length === 0 ? (
                    <div className="rounded border border-dashed border-[#2B3748] bg-[#0E141C] p-6 text-center text-xs text-[#8B98A8]">
                      {surveysLoading
                        ? lang === 'ar'
                          ? 'جاري تحميل استجابات الاستطلاع...'
                          : 'Loading survey responses...'
                        : lang === 'ar'
                          ? 'لا توجد مشاركات في الاستطلاع حتى الآن.'
                          : 'No survey responses recorded yet.'}
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded border border-[#24303F] bg-[#0E141C]">
                      <table className="w-full min-w-[780px] text-start text-xs">
                        <thead className="border-b border-[#24303F] bg-[#17202B] text-[#9FB0C3]">
                          <tr>
                            <th className="px-3 py-2.5 text-start font-semibold">#</th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الصفة' : 'Role'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الخدمة الأساسية' : 'Primary Service'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الساعات/يوم' : 'Hours/Day'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الأجهزة' : 'Devices'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الذكاء الاصطناعي' : 'AI Freq'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الوعي' : 'Awareness'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'الأولوية للكفاءة' : 'Efficiency'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'ملاحظات' : 'Notes'}
                            </th>
                            <th className="px-3 py-2.5 text-start font-semibold">
                              {lang === 'ar' ? 'التاريخ' : 'Date'}
                            </th>
                            <th className="px-3 py-2.5 text-end font-semibold">
                              {lang === 'ar' ? 'إجراء' : 'Action'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#212A36]">
                          {surveyRecords.map((rec, idx) => (
                            <tr key={`${rec.id}-${idx}`} className="hover:bg-[#131B24]">
                              <td className="px-3 py-2.5 font-mono text-[11px] text-[#8B98A8] tabular-nums">
                                {idx + 1}
                              </td>
                              <td className="px-3 py-2.5 font-medium text-white">
                                {ROLE_LABELS[rec.respondentRole]?.[lang] ?? rec.respondentRole}
                              </td>
                              <td className="px-3 py-2.5 text-[#C5D1DE]">
                                {SURVEY_SERVICE_LABELS[rec.primaryDigitalService]?.[lang] ??
                                  rec.primaryDigitalService}
                              </td>
                              <td className="px-3 py-2.5 font-mono tabular-nums text-[#E2B978]">
                                {rec.dailyCloudHours}h
                              </td>
                              <td className="px-3 py-2.5 font-mono tabular-nums text-[#C5D1DE]">
                                {rec.connectedDevices}
                              </td>
                              <td className="px-3 py-2.5 text-[#C5D1DE]">
                                {AI_FREQ_LABELS[rec.aiToolsFrequency]?.[lang] ?? rec.aiToolsFrequency}
                              </td>
                              <td className="px-3 py-2.5 font-mono tabular-nums text-[#7EE2B8]">
                                {rec.energyAwareness}/5
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                    rec.prefersEfficiencyOverSpeed
                                      ? 'bg-[#142923] text-[#7EE2B8]'
                                      : 'bg-[#281518] text-[#F5A8A8]'
                                  }`}
                                >
                                  {rec.prefersEfficiencyOverSpeed
                                    ? lang === 'ar'
                                      ? 'نعم'
                                      : 'Yes'
                                    : lang === 'ar'
                                      ? 'لا'
                                      : 'No'}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 max-w-[180px] truncate text-[#8B98A8]" title={rec.notes || ''}>
                                {rec.notes || '—'}
                              </td>
                              <td className="px-3 py-2.5 font-mono text-[11px] text-[#8B98A8] tabular-nums whitespace-nowrap">
                                {rec.createdAt ? rec.createdAt.slice(0, 10) : '—'}
                              </td>
                              <td className="px-3 py-2.5 text-end">
                                <button
                                  type="button"
                                  disabled={deletingSurveyId === rec.id}
                                  onClick={() => void handleDeleteSurvey(rec)}
                                  aria-label={lang === 'ar' ? 'حذف الاستجابة' : 'Delete response'}
                                  className="inline-flex items-center justify-center rounded border border-[#5B2B2B] bg-[#281518] p-1.5 text-[#F5A8A8] hover:bg-[#3A1D21] disabled:opacity-40 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB 3: MEDIA & IMAGES MANAGER */}
            {activeTab === 'media' && (
              <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar'
                      ? 'إدارة صور الموقع واللوحات العلمية (استبدال أو رفع صور جديدة)'
                      : 'Site Plates & Media Manager (Replace or Upload Images)'}
                  </h2>
                  <p className="mt-1 text-xs text-[#8B98A8] space-y-1">
                    {lang === 'ar'
                      ? 'يمكنك رفع صورة مباشرة من جهازك (يتم ضغطها تلقائيًا)، أو لصق رابط مشاركة Google Drive (سيتم تحويله وتكييفه تلقائيًا ليعمل لدى الجميع)، أو إدخال رابط https آمن لأي لوحة علمية، ثم نشرها عبر زر «نشر التعديلات للجميع».'
                      : 'Upload a compressed image directly, paste any Google Drive sharing link (auto-converted for public view), or paste an https:// URL, then click «Publish Changes» to persist for all visitors.'}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {IMAGE_SLOTS.map((slot) => {
                    const fallback = IMAGES[slot.key];
                    const currentSrc = resolveImage(slot.key, fallback);
                    const isOverridden = Boolean(siteConfig.imageOverrides?.[slot.key]);
                    const draft = imageUrlDrafts[slot.key] ?? '';

                    return (
                      <div
                        key={slot.key}
                        className="flex flex-col justify-between gap-3 rounded border border-[#24303F] bg-[#0E141C] p-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[#E2B978]">{slot.plateCode}</span>
                            {isOverridden && (
                              <span className="rounded bg-[#142923] px-2 py-0.5 text-[10px] font-semibold text-[#7EE2B8]">
                                {lang === 'ar' ? 'صورة مخصصة' : 'Customized'}
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-white">
                            {lang === 'ar' ? slot.labelAr : slot.labelEn}
                          </h3>
                          <div className="aspect-[16/9] overflow-hidden rounded border border-[#24303F] bg-[#0B1016]">
                            <img
                              src={currentSrc}
                              alt={slot.labelEn}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>

                        <div className="space-y-2 pt-1">
                          <div className="flex gap-2">
                            <input
                              type="url"
                              value={draft}
                              onChange={(e) =>
                                setImageUrlDrafts((prev) => ({ ...prev, [slot.key]: e.target.value }))
                              }
                              placeholder="https://..."
                              className="flex-1 rounded border border-[#283342] bg-[#131B24] px-2.5 py-1.5 text-xs text-white"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!isValidClientImageSrc(draft)) {
                                  flash(
                                    lang === 'ar'
                                      ? 'أدخل رابط https:// صالحًا للصورة.'
                                      : 'Enter a valid https:// image URL.',
                                    'err'
                                  );
                                  return;
                                }
                                updateSiteConfig((prev) => ({
                                  ...prev,
                                  imageOverrides: {
                                    ...prev.imageOverrides,
                                    [slot.key]: draft.trim(),
                                  },
                                }));
                                setImageUrlDrafts((prev) => ({ ...prev, [slot.key]: '' }));
                                flash(lang === 'ar' ? 'تم تطبيق رابط الصورة.' : 'Image URL applied.');
                              }}
                              className="rounded border border-[#283342] bg-[#1B2531] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#4EC994] cursor-pointer"
                            >
                              {lang === 'ar' ? 'تطبيق' : 'Apply'}
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex flex-1 min-h-[36px] items-center justify-center gap-1.5 rounded border border-[#2F4F48] bg-[#142923] px-3 py-1.5 text-xs font-semibold text-[#7EE2B8] cursor-pointer">
                              <Upload className="h-3.5 w-3.5" />
                              <span>{lang === 'ar' ? 'رفع صورة من الجهاز' : 'Upload File'}</span>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                  void handleUploadPlateImage(slot.key, e.target.files?.[0])
                                }
                              />
                            </label>

                            {isOverridden && (
                              <button
                                type="button"
                                onClick={() => {
                                  updateSiteConfig((prev) => {
                                    const nextOverrides = { ...prev.imageOverrides };
                                    delete nextOverrides[slot.key];
                                    return { ...prev, imageOverrides: nextOverrides };
                                  });
                                  flash(lang === 'ar' ? 'تمت استعادة الصورة الأصلية.' : 'Original plate restored.');
                                }}
                                className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[#283342] bg-[#17202B] px-3 py-1.5 text-xs text-[#C5D1DE] hover:border-[#E2B978] cursor-pointer"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>{lang === 'ar' ? 'الأصلية' : 'Reset'}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* TAB 3: SCHOOL, COVER & GREEN COMPUTE TEXTS */}
            {activeTab === 'school' && (
              <section className="grid gap-5 rounded border border-[#212A36] bg-[#131B24] p-5 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#7EE2B8]">
                    {lang === 'ar' ? 'اسم المدرسة (عربي)' : 'School Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.schoolNameAr}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, schoolNameAr: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#7EE2B8]">
                    {lang === 'ar' ? 'اسم المدرسة (إنجليزي)' : 'School Name (English)'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.schoolNameEn}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, schoolNameEn: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#9FB0C3]">
                    {lang === 'ar' ? 'اسم المشروع (عربي)' : 'Project Title (Arabic)'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.projectTitleAr}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, projectTitleAr: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#9FB0C3]">
                    {lang === 'ar' ? 'تاريخ الدخول المرجعي للمصادر' : 'Reference Access Date'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.referenceAccessDate}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, referenceAccessDate: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 font-mono text-xs text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#9FB0C3]">
                    {lang === 'ar' ? 'السطر المؤسسي والصف الدراسي' : 'Institutional Grade Line'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.institutionLineAr}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, institutionLineAr: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#9FB0C3]">
                    {lang === 'ar' ? 'عنوان البحث الرئيسي' : 'Main Research Title'}
                  </label>
                  <input
                    type="text"
                    value={siteConfig.heroTitleAr}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, heroTitleAr: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#9FB0C3]">
                    {lang === 'ar' ? 'نبذة الغلاف' : 'Hero Summary'}
                  </label>
                  <textarea
                    rows={3}
                    value={siteConfig.heroSummaryAr}
                    onChange={(e) =>
                      updateSiteConfig((prev) => ({ ...prev, heroSummaryAr: e.target.value }))
                    }
                    className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="md:col-span-2 border-t border-[#212A36] pt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#7EE2B8]">
                      {lang === 'ar' ? 'السؤال البحثي الرئيسي' : 'Core Research Question'}
                    </label>
                    <textarea
                      rows={2}
                      value={siteConfig.researchQuestionAr}
                      onChange={(e) =>
                        updateSiteConfig((prev) => ({
                          ...prev,
                          researchQuestionAr: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#9FB0C3]">
                      {lang === 'ar' ? 'الملخص التنفيذي للبحث (Abstract)' : 'Executive Abstract'}
                    </label>
                    <textarea
                      rows={4}
                      value={siteConfig.executiveAbstractAr}
                      onChange={(e) =>
                        updateSiteConfig((prev) => ({
                          ...prev,
                          executiveAbstractAr: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      flash(lang === 'ar' ? 'تم حفظ النصوص محليًا؛ اضغط «نشر التعديلات للجميع» للمزامنة الدائمة.' : 'Saved locally; click Publish Changes to persist.')
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#23865F] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'حفظ محلي' : 'Save Locally'}</span>
                  </button>
                </div>
              </section>
            )}

            {/* TAB 4: TEAM & CHAPTERS COPY */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#7EE2B8]">
                        {lang === 'ar' ? 'اسم الفريق العلمي (عربي)' : 'Team Name (AR)'}
                      </label>
                      <input
                        type="text"
                        value={siteConfig.teamNameAr}
                        onChange={(e) =>
                          updateSiteConfig((prev) => ({ ...prev, teamNameAr: e.target.value }))
                        }
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#7EE2B8]">
                        {lang === 'ar' ? 'اسم الفريق العلمي (إنجليزي)' : 'Team Name (EN)'}
                      </label>
                      <input
                        type="text"
                        value={siteConfig.teamNameEn}
                        onChange={(e) =>
                          updateSiteConfig((prev) => ({ ...prev, teamNameEn: e.target.value }))
                        }
                        className="mt-1 w-full rounded border border-[#283342] bg-[#0E141C] px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  {siteConfig.members.map((member, index) => (
                    <div
                      key={member.id}
                      className="grid gap-3 rounded border border-[#24303F] bg-[#0E141C] p-4 md:grid-cols-12"
                    >
                      <div className="space-y-2 md:col-span-4">
                        <span className="font-mono text-xs font-bold text-[#E2B978]">
                          {member.numberLabel} · {member.catalogCode}
                        </span>
                        <input
                          type="text"
                          value={member.nameAr}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateSiteConfig((prev) => ({
                              ...prev,
                              members: prev.members.map((m, i) =>
                                i === index ? { ...m, nameAr: val } : m
                              ),
                            }));
                          }}
                          className="w-full rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs font-bold text-white"
                        />
                        <select
                          value={member.chapterId}
                          onChange={(e) => {
                            const cid = e.target.value as ChapterId | '';
                            updateSiteConfig((prev) => ({
                              ...prev,
                              members: prev.members.map((m, i) =>
                                i === index ? { ...m, chapterId: cid } : m
                              ),
                            }));
                          }}
                          className="w-full rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                        >
                          <option value="">{lang === 'ar' ? 'غير محدد (قابل للتعديل لاحقًا)' : 'Unassigned (Editable)'}</option>
                          <option value="evolution">01. تطور المعالجات</option>
                          <option value="energy">02. التحديات الفيزيائية</option>
                          <option value="demand">03. الطلب الرقمي والاستطلاع</option>
                          <option value="servers">04. مقارنة الخوادم</option>
                          <option value="accelerators">05. GPU و TPU والخلاصة</option>
                        </select>
                      </div>

                      <div className="space-y-2 md:col-span-8">
                        <input
                          type="text"
                          value={member.roleTitle.ar}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateSiteConfig((prev) => ({
                              ...prev,
                              members: prev.members.map((m, i) =>
                                i === index
                                  ? { ...m, roleTitle: { ...m.roleTitle, ar: val } }
                                  : m
                              ),
                            }));
                          }}
                          className="w-full rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                        />
                        <textarea
                          rows={2}
                          value={member.workSummary.ar}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateSiteConfig((prev) => ({
                              ...prev,
                              members: prev.members.map((m, i) =>
                                i === index
                                  ? { ...m, workSummary: { ...m.workSummary, ar: val } }
                                  : m
                              ),
                            }));
                          }}
                          className="w-full rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    </div>
                  ))}
                </section>

                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar' ? 'تعديل عناوين ووصف المحاور العلمية' : 'Edit Research Chapter Titles & Summaries'}
                  </h2>
                  {siteConfig.chapterOrder.map((cid) => {
                    const ch = siteConfig.chapters[cid];
                    return (
                      <div key={cid} className="space-y-2 rounded border border-[#24303F] bg-[#0E141C] p-4">
                        <div className="font-mono text-xs text-[#E2B978]">{cid}</div>
                        <div className="grid gap-3 md:grid-cols-2">
                          <input
                            type="text"
                            value={ch.title.ar}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateSiteConfig((prev) => ({
                                ...prev,
                                chapters: {
                                  ...prev.chapters,
                                  [cid]: { ...prev.chapters[cid], title: { ...prev.chapters[cid].title, ar: val } },
                                },
                              }));
                            }}
                            className="rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                          />
                          <input
                            type="text"
                            value={ch.subtitle.ar}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateSiteConfig((prev) => ({
                                ...prev,
                                chapters: {
                                  ...prev.chapters,
                                  [cid]: { ...prev.chapters[cid], subtitle: { ...prev.chapters[cid].subtitle, ar: val } },
                                },
                              }));
                            }}
                            className="rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={ch.deliverables.ar}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateSiteConfig((prev) => ({
                              ...prev,
                              chapters: {
                                ...prev.chapters,
                                [cid]: { ...prev.chapters[cid], deliverables: { ...prev.chapters[cid].deliverables, ar: val } },
                              },
                            }));
                          }}
                          className="w-full rounded border border-[#283342] bg-[#131B24] px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    );
                  })}
                </section>
              </div>
            )}

            {/* TAB 6: CLOUD SYNC & BACKUP */}
            {activeTab === 'sync' && (
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar' ? 'ملخص الإحصاءات الحية والمزامنة' : 'Live Sync & Survey Metrics'}
                  </h2>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { label: lang === 'ar' ? 'استجابات الاستبيان الميداني المسجلة' : 'Recorded Survey Responses', val: surveyTotal },
                      { label: lang === 'ar' ? 'المحاور العلمية النشطة' : 'Active Research Chapters', val: siteConfig.chapterOrder.length - siteConfig.deletedChapters.length },
                      { label: lang === 'ar' ? 'أعضاء فريق البحث العلمي' : 'Team Members Registered', val: siteConfig.members.length },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between border-b border-[#212A36] pb-2"
                      >
                        <span className="text-[#9FB0C3]">{row.label}</span>
                        <span className="font-mono text-sm font-bold text-[#4EC994] tabular-nums">
                          {row.val !== null ? row.val : '—'}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 space-y-2 text-xs text-[#8B98A8]">
                    <div>
                      {lang === 'ar' ? 'الرابط السري الحصري للوصول:' : 'Exclusive Hidden Route:'}{' '}
                      <span className="font-mono text-[#7EE2B8]">#nawaa-control</span>
                    </div>
                  </div>
                </section>

                <section className="rounded border border-[#212A36] bg-[#131B24] p-5 space-y-4">
                  <h2 className="text-base font-bold text-white">
                    {lang === 'ar' ? 'تصدير واستيراد JSON واستعادة الافتراضي' : 'JSON Backup & Reset'}
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded bg-[#23865F] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'تصدير JSON' : 'Export JSON'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetSiteConfig();
                        flash(lang === 'ar' ? 'تمت استعادة الإعدادات الافتراضية.' : 'Reset to defaults.');
                      }}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded border border-[#7C3A3A] bg-[#281518] px-4 py-2 text-xs font-bold text-[#F5A8A8] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
                    </button>
                  </div>

                  <div className="space-y-2 border-t border-[#212A36] pt-3">
                    <textarea
                      rows={4}
                      value={importText}
                      onChange={(e) => setImportText(e.target.value)}
                      placeholder="{ ... }"
                      className="w-full rounded border border-[#283342] bg-[#0E141C] p-2.5 font-mono text-[11px] text-white"
                    />
                    <button
                      type="button"
                      onClick={handleImportJson}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded border border-[#283342] bg-[#17202B] px-4 py-2 text-xs font-semibold text-white hover:border-[#4EC994] cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'استيراد وتطبيق JSON' : 'Import & Apply JSON'}</span>
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase.ts';

export interface SurveyPayload {
  respondentRole: 'student' | 'researcher' | 'engineer' | 'faculty' | 'other';
  dailyCloudHours: number;
  aiToolsFrequency: 'never' | 'weekly' | 'daily' | 'heavy';
  connectedDevices: number;
  primaryDigitalService:
    | 'ai_assistants'
    | 'video_streaming'
    | 'cloud_storage'
    | 'academic_compute'
    | 'social_mobile';
  energyAwareness: number;
  prefersEfficiencyOverSpeed: boolean;
  notes?: string;
}

export interface SurveySummary {
  totalResponses: number;
  avgDailyCloudHours: number;
  avgConnectedDevices: number;
  avgEnergyAwareness: number;
  efficiencyPreferencePct: number;
  byService: Array<{ service: string; count: number }>;
  byAiFrequency: Array<{ frequency: string; count: number }>;
  firstResponseAt?: string | null;
  lastResponseAt?: string | null;
}

export interface AdminSurveyRecord {
  id: number | string;
  firestoreId?: string;
  respondentRole: string;
  dailyCloudHours: number;
  aiToolsFrequency: string;
  connectedDevices: number;
  primaryDigitalService: string;
  energyAwareness: number;
  prefersEfficiencyOverSpeed: boolean;
  notes: string | null;
  createdAt: string;
}

function buildSummaryFromRows(
  rows: Array<{
    dailyCloudHours: number;
    connectedDevices: number;
    energyAwareness: number;
    prefersEfficiencyOverSpeed: boolean;
    primaryDigitalService: string;
    aiToolsFrequency: string;
    createdAt?: string | null;
  }>
): SurveySummary {
  const total = rows.length;
  if (total === 0) {
    return {
      totalResponses: 0,
      avgDailyCloudHours: 0,
      avgConnectedDevices: 0,
      avgEnergyAwareness: 0,
      efficiencyPreferencePct: 0,
      firstResponseAt: null,
      lastResponseAt: null,
      byService: [],
      byAiFrequency: [],
    };
  }

  let sumHours = 0;
  let sumDevices = 0;
  let sumAwareness = 0;
  let effCount = 0;
  let minTime = Infinity;
  let maxTime = -Infinity;
  const serviceCounts = new Map<string, number>();
  const aiCounts = new Map<string, number>();

  for (const row of rows) {
    sumHours += row.dailyCloudHours;
    sumDevices += row.connectedDevices;
    sumAwareness += row.energyAwareness;
    if (row.prefersEfficiencyOverSpeed) effCount += 1;
    const tMs = row.createdAt ? new Date(row.createdAt).getTime() : NaN;
    if (Number.isFinite(tMs)) {
      if (tMs < minTime) minTime = tMs;
      if (tMs > maxTime) maxTime = tMs;
    }
    serviceCounts.set(
      row.primaryDigitalService,
      (serviceCounts.get(row.primaryDigitalService) ?? 0) + 1
    );
    aiCounts.set(row.aiToolsFrequency, (aiCounts.get(row.aiToolsFrequency) ?? 0) + 1);
  }

  return {
    totalResponses: total,
    avgDailyCloudHours: Number((sumHours / total).toFixed(1)),
    avgConnectedDevices: Number((sumDevices / total).toFixed(1)),
    avgEnergyAwareness: Number((sumAwareness / total).toFixed(1)),
    efficiencyPreferencePct: Math.round((effCount / total) * 100),
    firstResponseAt: Number.isFinite(minTime) ? new Date(minTime).toISOString() : null,
    lastResponseAt: Number.isFinite(maxTime) ? new Date(maxTime).toISOString() : null,
    byService: Array.from(serviceCounts.entries()).map(([service, count]) => ({
      service,
      count,
    })),
    byAiFrequency: Array.from(aiCounts.entries()).map(([frequency, count]) => ({
      frequency,
      count,
    })),
  };
}

async function fetchFirestoreSurveyRows(maxRows = 500): Promise<AdminSurveyRecord[]> {
  const path = 'survey_responses';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc'),
      limit(maxRows)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const createdTs = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
      return {
        id: d.id,
        firestoreId: d.id,
        respondentRole: String(data.respondentRole || 'student'),
        dailyCloudHours: Number(data.dailyCloudHours || 1),
        aiToolsFrequency: String(data.aiToolsFrequency || 'daily'),
        connectedDevices: Number(data.connectedDevices || 1),
        primaryDigitalService: String(data.primaryDigitalService || 'ai_assistants'),
        energyAwareness: Number(data.energyAwareness || 3),
        prefersEfficiencyOverSpeed: Boolean(data.prefersEfficiencyOverSpeed),
        notes: typeof data.notes === 'string' ? data.notes : null,
        createdAt: createdTs,
      };
    });
  } catch (error) {
    // Fallback without orderBy if index isn't built yet
    try {
      const fallbackQ = query(
        collection(db, path),
        where('isPublic', '==', true),
        limit(maxRows)
      );
      const snap = await getDocs(fallbackQ);
      const list = snap.docs.map((d) => {
        const data = d.data();
        const createdTs = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
        return {
          id: d.id,
          firestoreId: d.id,
          respondentRole: String(data.respondentRole || 'student'),
          dailyCloudHours: Number(data.dailyCloudHours || 1),
          aiToolsFrequency: String(data.aiToolsFrequency || 'daily'),
          connectedDevices: Number(data.connectedDevices || 1),
          primaryDigitalService: String(data.primaryDigitalService || 'ai_assistants'),
          energyAwareness: Number(data.energyAwareness || 3),
          prefersEfficiencyOverSpeed: Boolean(data.prefersEfficiencyOverSpeed),
          notes: typeof data.notes === 'string' ? data.notes : null,
          createdAt: createdTs,
        };
      });
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (innerErr) {
      handleFirestoreError(innerErr ?? error, OperationType.LIST, path);
    }
  }
}

export async function fetchSurveySummary(): Promise<SurveySummary> {
  try {
    const res = await fetch('/api/survey/summary');
    if (res.ok) {
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const apiData = (await res.json()) as SurveySummary;
        if (apiData.totalResponses > 0) {
          return apiData;
        }
        // Check Firestore in case submissions came from static hosting
        const fsRows = await fetchFirestoreSurveyRows(500).catch(() => []);
        if (fsRows.length > 0) {
          return buildSummaryFromRows(fsRows);
        }
        return apiData;
      }
    }
  } catch {
    // Static host or offline fallback to Firestore
  }

  const rows = await fetchFirestoreSurveyRows(500);
  return buildSummaryFromRows(rows);
}

export async function submitPublicSurvey(payload: SurveyPayload): Promise<SurveySummary> {
  const cleanNotes = payload.notes?.trim().slice(0, 500);
  const safeId = `srv_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  // 1. Persist to Firestore (works on both full-stack and static hosting)
  const fsDoc: Record<string, unknown> = {
    respondentRole: payload.respondentRole,
    dailyCloudHours: Math.round(payload.dailyCloudHours),
    aiToolsFrequency: payload.aiToolsFrequency,
    connectedDevices: Math.round(payload.connectedDevices),
    primaryDigitalService: payload.primaryDigitalService,
    energyAwareness: Math.round(payload.energyAwareness),
    prefersEfficiencyOverSpeed: Boolean(payload.prefersEfficiencyOverSpeed),
    isPublic: true,
    createdAt: serverTimestamp(),
  };
  if (cleanNotes) {
    fsDoc.notes = cleanNotes;
  }

  let fsSaved = false;
  try {
    await setDoc(doc(db, 'survey_responses', safeId), fsDoc);
    fsSaved = true;
  } catch (err) {
    console.warn('Firestore survey save fallback check:', err);
  }

  // 2. Also persist to Express API if backend is running
  try {
    const res = await fetch('/api/survey', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        notes: cleanNotes || undefined,
      }),
    });
    if (res.ok) {
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = (await res.json()) as { summary?: SurveySummary };
        if (data.summary) return data.summary;
      }
    }
  } catch {
    // Express API unavailable (static GitHub Pages)
  }

  if (!fsSaved) {
    handleFirestoreError(new Error('Unable to persist survey response'), OperationType.CREATE, `survey_responses/${safeId}`);
  }

  const rows = await fetchFirestoreSurveyRows(500);
  return buildSummaryFromRows(rows);
}

export async function fetchAdminSurveyRecords(token?: string | null): Promise<{
  summary: SurveySummary;
  responses: AdminSurveyRecord[];
}> {
  if (token) {
    try {
      const res = await fetch('/api/admin/surveys', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = (await res.json()) as {
            summary: SurveySummary;
            responses: AdminSurveyRecord[];
          };
          if (data.responses.length > 0) {
            return data;
          }
        }
      }
    } catch {
      // Fallback to Firestore
    }
  }

  const fsRows = await fetchFirestoreSurveyRows(250);
  return {
    summary: buildSummaryFromRows(fsRows),
    responses: fsRows,
  };
}

export async function deleteAdminSurveyRecord(
  record: AdminSurveyRecord,
  token?: string | null
): Promise<void> {
  if (typeof record.id === 'number' && token) {
    try {
      await fetch(`/api/admin/surveys/${record.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // Ignore if backend unavailable
    }
  }

  if (record.firestoreId || typeof record.id === 'string') {
    const docId = record.firestoreId || String(record.id);
    try {
      await deleteDoc(doc(db, 'survey_responses', docId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `survey_responses/${docId}`);
    }
  }
}

export async function fetchPublishedCmsConfig(): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetch('/api/cms');
    if (res.ok) {
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = (await res.json()) as { config?: Record<string, unknown> | null };
        if (data?.config && typeof data.config === 'object') {
          return data.config;
        }
      }
    }
  } catch {
    // Fallback to Firestore
  }

  try {
    const snap = await getDoc(doc(db, 'site_cms', 'default'));
    if (snap.exists()) {
      const data = snap.data();
      if (data?.config && typeof data.config === 'object') {
        return data.config as Record<string, unknown>;
      }
    }
  } catch {
    // Offline or not yet published to Firestore
  }
  return null;
}

export async function savePublishedCmsToFirestore(
  config: Record<string, unknown>,
  uid: string
): Promise<void> {
  try {
    await setDoc(doc(db, 'site_cms', 'default'), {
      config,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_cms/default');
  }
}

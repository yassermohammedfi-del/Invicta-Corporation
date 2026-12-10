import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { getOrCreateUser } from './src/db/users.ts';
import { getSiteCmsConfigFromDb, saveSiteCmsConfigToDb } from './src/db/cms.ts';
import {
  createSurveyResponse,
  deleteSurveyResponseById,
  getAllSurveyResponses,
  getSurveyAggregateSummary,
  SurveyInput,
} from './src/db/surveys.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_ROLES = new Set(['student', 'researcher', 'engineer', 'faculty', 'other']);
const ALLOWED_AI_FREQ = new Set(['never', 'weekly', 'daily', 'heavy']);
const ALLOWED_SERVICES = new Set([
  'ai_assistants',
  'video_streaming',
  'cloud_storage',
  'academic_compute',
  'social_mobile',
]);

function validateSurveyInput(
  body: unknown
): { valid: true; data: SurveyInput } | { valid: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request payload.' };
  }
  const b = body as Record<string, unknown>;

  if (typeof b.respondentRole !== 'string' || !ALLOWED_ROLES.has(b.respondentRole)) {
    return { valid: false, error: 'Invalid respondent role.' };
  }
  if (
    typeof b.dailyCloudHours !== 'number' ||
    !Number.isInteger(b.dailyCloudHours) ||
    b.dailyCloudHours < 1 ||
    b.dailyCloudHours > 24
  ) {
    return { valid: false, error: 'Daily cloud hours must be an integer between 1 and 24.' };
  }
  if (typeof b.aiToolsFrequency !== 'string' || !ALLOWED_AI_FREQ.has(b.aiToolsFrequency)) {
    return { valid: false, error: 'Invalid AI tools usage frequency.' };
  }
  if (
    typeof b.connectedDevices !== 'number' ||
    !Number.isInteger(b.connectedDevices) ||
    b.connectedDevices < 1 ||
    b.connectedDevices > 25
  ) {
    return { valid: false, error: 'Connected devices must be an integer between 1 and 25.' };
  }
  if (
    typeof b.primaryDigitalService !== 'string' ||
    !ALLOWED_SERVICES.has(b.primaryDigitalService)
  ) {
    return { valid: false, error: 'Invalid primary digital service.' };
  }
  if (
    typeof b.energyAwareness !== 'number' ||
    !Number.isInteger(b.energyAwareness) ||
    b.energyAwareness < 1 ||
    b.energyAwareness > 5
  ) {
    return { valid: false, error: 'Energy awareness rating must be an integer between 1 and 5.' };
  }
  if (typeof b.prefersEfficiencyOverSpeed !== 'boolean') {
    return { valid: false, error: 'Efficiency preference must be a boolean.' };
  }

  let notes: string | undefined;
  if (b.notes !== undefined && b.notes !== null) {
    if (typeof b.notes !== 'string' || b.notes.length > 500) {
      return { valid: false, error: 'Notes must be a string up to 500 characters.' };
    }
    notes = b.notes;
  }

  return {
    valid: true,
    data: {
      respondentRole: b.respondentRole as SurveyInput['respondentRole'],
      dailyCloudHours: b.dailyCloudHours,
      aiToolsFrequency: b.aiToolsFrequency as SurveyInput['aiToolsFrequency'],
      connectedDevices: b.connectedDevices,
      primaryDigitalService: b.primaryDigitalService as SurveyInput['primaryDigitalService'],
      energyAwareness: b.energyAwareness,
      prefersEfficiencyOverSpeed: b.prefersEfficiencyOverSpeed,
      notes,
    },
  };
}

function isSafeImageSrc(val: unknown): boolean {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('./images/') || trimmed.startsWith('./assets/')) return true;
  if (/^https:\/\/[^\s<>"']+$/i.test(trimmed)) return true;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) return true;
  return false;
}

function isAllowedAdminEmail(email: string | undefined): boolean {
  if (!email) return false;
  const configured = (process.env.ADMIN_EMAILS || 'yassermohammedfi@gmail.com')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return configured.includes(email.trim().toLowerCase());
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = 3000;

  // Dedicated CMS publish endpoint supporting compressed image DataURLs
  app.put('/api/cms', express.json({ limit: '1.5mb' }), requireAuth, async (req: AuthRequest, res) => {
    if (!req.user?.email || req.user.email_verified === false || !isAllowedAdminEmail(req.user.email)) {
      return res
        .status(403)
        .json({ error: 'Forbidden: Only authorized project administrators can publish CMS changes.' });
    }
    const body = req.body as { config?: unknown };
    if (!body || !body.config || typeof body.config !== 'object') {
      return res.status(400).json({ error: 'Invalid CMS payload.' });
    }
    const cfg = body.config as Record<string, unknown>;
    if (cfg.imageOverrides && typeof cfg.imageOverrides === 'object') {
      for (const val of Object.values(cfg.imageOverrides as Record<string, unknown>)) {
        if (!isSafeImageSrc(val)) {
          return res.status(400).json({ error: 'Unsafe or invalid image URL in imageOverrides.' });
        }
      }
    }
    if (Array.isArray(cfg.customSections)) {
      if (cfg.customSections.length > 20) {
        return res.status(400).json({ error: 'Maximum of 20 custom sections allowed.' });
      }
      for (const sec of cfg.customSections) {
        if (sec && typeof sec === 'object' && 'imageUrl' in sec && (sec as { imageUrl?: unknown }).imageUrl) {
          if (!isSafeImageSrc((sec as { imageUrl?: unknown }).imageUrl)) {
            return res.status(400).json({ error: 'Unsafe image URL in custom section.' });
          }
        }
      }
    }

    try {
      await saveSiteCmsConfigToDb(JSON.stringify(cfg), req.user.uid);
      res.json({ ok: true });
    } catch (error) {
      console.error('Failed to persist CMS config:', error);
      res.status(500).json({ error: 'Failed to save CMS configuration.' });
    }
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/cms', async (_req, res) => {
    try {
      const raw = await getSiteCmsConfigFromDb();
      res.json({ config: raw ? JSON.parse(raw) : null });
    } catch (error) {
      console.error('Failed to load CMS config:', error);
      res.status(500).json({ error: 'Failed to load CMS configuration.' });
    }
  });

  app.get('/api/cms/role', requireAuth, (req: AuthRequest, res) => {
    const email = req.user?.email || '';
    const isAdmin = Boolean(email && req.user?.email_verified !== false && isAllowedAdminEmail(email));
    res.json({ isAdmin, email });
  });

  app.get('/api/survey/summary', async (_req, res) => {
    try {
      const summary = await getSurveyAggregateSummary();
      res.json(summary);
    } catch (error) {
      console.error('Failed to get survey summary:', error);
      res.status(500).json({ error: 'Unable to load survey statistics right now.' });
    }
  });

  app.post('/api/survey', async (req, res) => {
    const parsed = validateSurveyInput(req.body);
    if (parsed.valid === false) {
      return res.status(400).json({ error: parsed.error });
    }

    try {
      const user = await getOrCreateUser(
        'public-survey-participant',
        'public-survey@computing-beyond.local',
        'Public Survey Participant'
      );
      const created = await createSurveyResponse(user.id, parsed.data);
      const summary = await getSurveyAggregateSummary();
      res.status(201).json({ response: created, summary });
    } catch (error) {
      console.error('Failed to submit survey:', error);
      res.status(500).json({ error: 'Failed to submit your survey response.' });
    }
  });

  app.get('/api/admin/surveys', requireAuth, async (req: AuthRequest, res) => {
    if (!req.user?.email || req.user.email_verified === false || !isAllowedAdminEmail(req.user.email)) {
      return res.status(403).json({ error: 'Forbidden: Admin access required.' });
    }
    try {
      const [summary, responses] = await Promise.all([
        getSurveyAggregateSummary(),
        getAllSurveyResponses(250),
      ]);
      res.json({ summary, responses });
    } catch (error) {
      console.error('Failed to fetch admin survey list:', error);
      res.status(500).json({ error: 'Failed to load survey responses.' });
    }
  });

  app.delete('/api/admin/surveys/:id', requireAuth, async (req: AuthRequest, res) => {
    if (!req.user?.email || req.user.email_verified === false || !isAllowedAdminEmail(req.user.email)) {
      return res.status(403).json({ error: 'Forbidden: Admin access required.' });
    }
    const rawId = Number(req.params.id);
    if (!Number.isInteger(rawId) || rawId <= 0) {
      return res.status(400).json({ error: 'Invalid response ID.' });
    }
    try {
      const deleted = await deleteSurveyResponseById(rawId);
      if (!deleted) {
        return res.status(404).json({ error: 'Response not found.' });
      }
      const summary = await getSurveyAggregateSummary();
      res.json({ deletedId: deleted.id, summary });
    } catch (error) {
      console.error('Failed to delete survey response as admin:', error);
      res.status(500).json({ error: 'Failed to delete response.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      plugins: disableHmr
        ? [
            {
              name: 'disable-hmr-client-ws',
              enforce: 'post',
              transform(code, id) {
                const cleanId = id.split('?')[0].replace(/\\/g, '/');
                if (cleanId.endsWith('/vite/dist/client/client.mjs')) {
                  return code
                    .replace('transport.connect(createHMRHandler(handleMessage));', '')
                    .replace(
                      'ws.send(JSON.stringify(data));',
                      'if (ws && ws.readyState === 1) ws.send(JSON.stringify(data));'
                    );
                }
                return null;
              },
            },
          ]
        : [],
      server: {
        middlewareMode: true,
        hmr: disableHmr ? false : { server: httpServer },
        ws: disableHmr ? false : { server: httpServer },
        watch: disableHmr ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

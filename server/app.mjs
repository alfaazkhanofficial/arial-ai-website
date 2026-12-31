import express from 'express';
import {
  createRelease,
  createUser,
  deleteRelease,
  findUserByEmail,
  findUserById,
  getAccountDetails,
  getAdminOverview,
  hashPassword,
  listReleases,
  recordDownload,
  recordPageVisit,
  registerDevice,
  removeDevice,
  storageMode,
  verifyPassword,
} from './db.mjs';
import { requireAdmin, requireAuth, signToken } from './auth.mjs';

function sanitizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export const app = express();
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'arial-backend',
    storage: storageMode(),
    founder: 'Alfaaz Khan',
    generation: 'Gen 1',
    repo: 'https://github.com/alfaazkhanofficial/arial',
    community: 'https://www.youtube.com/@TezBuilds/community',
    timestamp: new Date().toISOString(),
  });
});

// Public Releases (managed solely via Admin panel)
app.get('/api/releases', async (_req, res) => {
  const releases = await listReleases();
  const latest = releases.find((r) => Number(r.is_latest) === 1) || releases[0] || null;
  res.json({
    success: true,
    product: 'Arial AI',
    generation: 'Gen 1',
    founder: 'Alfaaz Khan',
    repository: 'https://github.com/alfaazkhanofficial/arial',
    latest,
    releases,
  });
});

// Direct installer download (302 to GitHub CDN so large .exe installers never hit serverless limits)
app.get('/api/download/latest', async (_req, res) => {
  const releases = await listReleases();
  const latest = releases.find((r) => Number(r.is_latest) === 1) || releases[0] || null;
  const targetUrl =
    latest?.download_url ||
    'https://github.com/alfaazkhanofficial/Arial/releases/latest/download/ARIAL-Setup-3.1.28.exe';
  res.redirect(302, targetUrl);
});

app.get('/api/download/:version', async (req, res) => {
  const requested = String(req.params.version || '').trim().replace(/^v/i, '');
  const releases = await listReleases();
  if (!requested || requested.toLowerCase() === 'latest') {
    const latest = releases.find((r) => Number(r.is_latest) === 1) || releases[0] || null;
    const targetUrl =
      latest?.download_url ||
      'https://github.com/alfaazkhanofficial/Arial/releases/latest/download/ARIAL-Setup-3.1.28.exe';
    return res.redirect(302, targetUrl);
  }
  const match = releases.find((r) => String(r.version || '').trim().replace(/^v/i, '') === requested);
  if (!match || !match.download_url) {
    return res.status(404).json({
      success: false,
      error: `Installer not found for release v${requested}`,
    });
  }
  return res.redirect(302, match.download_url);
});

// Track real installer download
app.post('/api/downloads/track', async (req, res) => {
  const version = String(req.body?.version || '3.1.27').trim().slice(0, 32);
  const platform = String(req.body?.platform || 'Windows 10/11 x64').trim().slice(0, 64);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);
  const referrer = String(req.body?.referrer || req.headers.referer || '').slice(0, 300);

  await recordDownload({ version, platform, userAgent, referrer });
  res.status(201).json({ success: true });
});

// Track real page visit
app.post('/api/analytics/visit', async (req, res) => {
  const visitPath = String(req.body?.path || '/').trim().slice(0, 200);
  const referrer = String(req.body?.referrer || '').slice(0, 300);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);

  await recordPageVisit({ path: visitPath, referrer, userAgent });
  res.status(201).json({ success: true });
});

// Auth: Register
app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!name || !email || !email.includes('@') || password.length < 6) {
    return res.status(400).json({
      success: false,
      error: 'Please enter your name, a valid email, and a password of at least 6 characters.',
    });
  }

  const outcome = await createUser({
    name,
    email,
    passwordHash: hashPassword(password),
  });

  if (outcome.conflict) {
    return res.status(409).json({
      success: false,
      error: 'An account with that email already exists. Please sign in instead.',
    });
  }

  const { user } = outcome;
  const token = signToken({ userId: user.id, email: user.email, name: user.name, role: user.role });
  return res.status(201).json({
    success: true,
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.created_at },
  });
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ success: false, error: 'Invalid email or password.' });
  }

  const token = signToken({ userId: user.id, email: user.email, name: user.name, role: user.role });
  return res.json({
    success: true,
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.created_at },
  });
});

// Auth: Current session user
app.get('/api/auth/me', requireAuth, async (req, res) => {
  const user = await findUserById(req.user.userId);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.created_at },
  });
});

// Account Dashboard
app.get('/api/account/me', requireAuth, async (req, res) => {
  const account = await getAccountDetails(req.user.userId);
  if (!account) {
    return res.status(404).json({ success: false, error: 'Account not found.' });
  }
  res.json({ success: true, account });
});

// Register device
app.post('/api/account/devices/register', requireAuth, async (req, res) => {
  const deviceName = String(req.body?.deviceName || '').trim() || 'Windows PC';
  const platform = String(req.body?.platform || '').trim() || 'Windows 11 x64';

  const outcome = await registerDevice({
    userId: req.user.userId,
    deviceName,
    platform,
  });

  if (outcome.limitReached) {
    return res.status(409).json({
      success: false,
      error: `Device limit reached (${outcome.maxDevices}). Remove an existing device first.`,
    });
  }

  res.status(201).json({ success: true, devices: outcome.devices });
});

// Remove device
app.post('/api/account/devices/remove', requireAuth, async (req, res) => {
  const deviceUuid = String(req.body?.deviceUuid || '').trim();
  if (!deviceUuid) {
    return res.status(400).json({ success: false, error: 'deviceUuid is required.' });
  }

  const devices = await removeDevice({ userId: req.user.userId, deviceUuid });
  res.json({ success: true, devices });
});

// Admin Login
app.post('/api/admin/login', async (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  const user = await findUserByEmail(email);
  if (!user || user.role !== 'admin' || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ success: false, error: 'Invalid administrator credentials.' });
  }

  const token = signToken({ userId: user.id, email: user.email, name: user.name, role: 'admin' });
  res.json({
    success: true,
    token,
    admin: { id: user.id, email: user.email, name: user.name },
  });
});

// Admin Overview
app.get('/api/admin/overview', requireAdmin, async (_req, res) => {
  const overview = await getAdminOverview();
  res.json({ success: true, ...overview });
});

// Admin Create Release
app.post('/api/admin/releases', requireAdmin, async (req, res) => {
  const version = String(req.body?.version || '').trim();
  const releaseDate =
    String(req.body?.releaseDate || '').trim() ||
    new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const title = String(req.body?.title || '').trim();
  const summary = String(req.body?.summary || '').trim();
  const downloadUrl =
    String(req.body?.downloadUrl || '').trim() ||
    'https://github.com/alfaazkhanofficial/arial/releases/latest/download/Arial-AI-Setup.exe';
  const size = String(req.body?.size || '429MB').trim();
  const platform = String(req.body?.platform || 'Windows 10/11 x64').trim();
  const isLatest = req.body?.isLatest !== false ? 1 : 0;

  if (!version || !title || !summary) {
    return res.status(400).json({
      success: false,
      error: 'Version, title, and summary are required.',
    });
  }

  try {
    const parsed = new URL(downloadUrl);
    if (
      !['http:', 'https:'].includes(parsed.protocol) ||
      parsed.pathname.includes('http://') ||
      parsed.pathname.includes('https://')
    ) {
      return res.status(400).json({
        success: false,
        error: 'Installer URL is invalid. Please paste a single clean https:// URL.',
      });
    }
  } catch {
    return res.status(400).json({
      success: false,
      error: 'Installer URL is invalid. Please paste a valid https:// URL.',
    });
  }

  const outcome = await createRelease({
    version,
    releaseDate,
    title,
    summary,
    downloadUrl,
    size,
    platform,
    isLatest,
  });

  if (outcome.conflict) {
    return res.status(409).json({
      success: false,
      error: `Version ${version} already exists.`,
    });
  }

  res.status(201).json({ success: true, release: outcome.release });
});

// Admin Delete Release
app.delete('/api/admin/releases/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ success: false, error: 'Invalid release ID.' });
  }

  const releases = await deleteRelease(id);
  res.json({ success: true, releases });
});

app.use((err, _req, res, _next) => {
  console.error('Arial backend error:', err);
  res.status(500).json({
    success: false,
    error: err instanceof Error ? err.message : 'Internal server error.',
  });
});

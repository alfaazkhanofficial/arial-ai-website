import crypto from 'node:crypto';
import express from 'express';
import { hashPassword, mutateState, readState, storageMode, verifyPassword } from './db.mjs';
import { requireAdmin, requireAuth, signToken } from './auth.mjs';

function sanitizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function sortReleases(releases) {
  return [...releases].sort((a, b) => {
    if (Number(b.is_latest) !== Number(a.is_latest)) {
      return Number(b.is_latest) - Number(a.is_latest);
    }
    return Number(b.id) - Number(a.id);
  });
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
  const state = await readState();
  const releases = sortReleases(state.releases);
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
  const state = await readState();
  const releases = sortReleases(state.releases);
  const latest = releases.find((r) => Number(r.is_latest) === 1) || releases[0] || null;
  const targetUrl =
    latest?.download_url ||
    'https://github.com/alfaazkhanofficial/Arial/releases/latest/download/ARIAL-Setup-3.1.28.exe';
  res.redirect(302, targetUrl);
});

app.get('/api/download/:version', async (req, res) => {
  const requested = String(req.params.version || '').trim().replace(/^v/i, '');
  const state = await readState();
  const releases = sortReleases(state.releases);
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
  const now = new Date().toISOString();

  await mutateState((state) => {
    state.downloads.push({
      id: state.nextIds.downloads++,
      version,
      platform,
      user_agent: userAgent,
      referrer,
      created_at: now,
    });
  });

  res.status(201).json({ success: true });
});

// Track real page visit
app.post('/api/analytics/visit', async (req, res) => {
  const visitPath = String(req.body?.path || '/').trim().slice(0, 200);
  const referrer = String(req.body?.referrer || '').slice(0, 300);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);
  const now = new Date().toISOString();

  await mutateState((state) => {
    state.page_visits.push({
      id: state.nextIds.page_visits++,
      path: visitPath,
      referrer,
      user_agent: userAgent,
      created_at: now,
    });
  });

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

  const outcome = await mutateState((state) => {
    const existing = state.users.find((u) => sanitizeEmail(u.email) === email);
    if (existing) {
      return { conflict: true };
    }

    const now = new Date().toISOString();
    const userId = state.nextIds.users++;
    state.users.push({
      id: userId,
      email,
      name,
      password_hash: hashPassword(password),
      role: 'user',
      created_at: now,
    });
    state.licenses.push({
      id: state.nextIds.licenses++,
      user_id: userId,
      plan_code: 'free',
      plan_name: 'Arial AI Gen 1 (Free)',
      status: 'active',
      max_devices: 5,
      created_at: now,
    });

    return { conflict: false, userId, now };
  });

  if (outcome.conflict) {
    return res.status(409).json({
      success: false,
      error: 'An account with that email already exists. Please sign in instead.',
    });
  }

  const token = signToken({ userId: outcome.userId, email, name, role: 'user' });
  return res.status(201).json({
    success: true,
    token,
    user: { id: outcome.userId, email, name, role: 'user', createdAt: outcome.now },
  });
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const state = await readState();
  const user = state.users.find((u) => sanitizeEmail(u.email) === email);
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
  const state = await readState();
  const user = state.users.find((u) => Number(u.id) === Number(req.user.userId));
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
  const state = await readState();
  const user = state.users.find((u) => Number(u.id) === Number(req.user.userId));
  if (!user) {
    return res.status(404).json({ success: false, error: 'Account not found.' });
  }

  const licenses = state.licenses
    .filter((l) => Number(l.user_id) === Number(user.id))
    .sort((a, b) => Number(b.id) - Number(a.id));
  const activeLicense = licenses.find((l) => l.status === 'active') || null;
  const maxDevices = activeLicense ? Number(activeLicense.max_devices) : 5;

  const devices = state.devices
    .filter((d) => Number(d.user_id) === Number(user.id))
    .sort((a, b) => Number(b.id) - Number(a.id));

  res.json({
    success: true,
    account: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      memberSince: user.created_at,
      activeLicense,
      devices,
      deviceCount: devices.length,
      maxDevices,
    },
  });
});

// Register device
app.post('/api/account/devices/register', requireAuth, async (req, res) => {
  const deviceName = String(req.body?.deviceName || '').trim() || 'Windows PC';
  const platform = String(req.body?.platform || '').trim() || 'Windows 11 x64';

  const outcome = await mutateState((state) => {
    const licenses = state.licenses
      .filter((l) => Number(l.user_id) === Number(req.user.userId) && l.status === 'active')
      .sort((a, b) => Number(b.id) - Number(a.id));
    const activeLicense = licenses[0] || null;
    const maxDevices = activeLicense ? Number(activeLicense.max_devices) : 5;

    const userDevices = state.devices.filter((d) => Number(d.user_id) === Number(req.user.userId));
    if (userDevices.length >= maxDevices) {
      return { limitReached: true, maxDevices };
    }

    const now = new Date().toISOString();
    state.devices.push({
      id: state.nextIds.devices++,
      user_id: req.user.userId,
      device_uuid: crypto.randomUUID(),
      device_name: deviceName,
      platform,
      registered_at: now,
    });

    const updated = state.devices
      .filter((d) => Number(d.user_id) === Number(req.user.userId))
      .sort((a, b) => Number(b.id) - Number(a.id));
    return { limitReached: false, devices: updated };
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

  const devices = await mutateState((state) => {
    state.devices = state.devices.filter(
      (d) => !(Number(d.user_id) === Number(req.user.userId) && d.device_uuid === deviceUuid)
    );
    return state.devices
      .filter((d) => Number(d.user_id) === Number(req.user.userId))
      .sort((a, b) => Number(b.id) - Number(a.id));
  });

  res.json({ success: true, devices });
});

// Admin Login
app.post('/api/admin/login', async (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  const state = await readState();
  const user = state.users.find((u) => sanitizeEmail(u.email) === email && u.role === 'admin');
  if (!user || !verifyPassword(password, user.password_hash)) {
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
  const state = await readState();

  const totalDownloads = state.downloads.length;
  const todayPrefix = new Date().toISOString().slice(0, 10);
  const downloadsToday = state.downloads.filter((d) =>
    String(d.created_at || '').startsWith(todayPrefix)
  ).length;

  const versionMap = new Map();
  for (const d of state.downloads) {
    versionMap.set(d.version, (versionMap.get(d.version) || 0) + 1);
  }
  const downloadsByVersion = Array.from(versionMap.entries())
    .map(([version, count]) => ({ version, count }))
    .sort((a, b) => b.count - a.count);

  const recentDownloads = [...state.downloads]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 25)
    .map(({ id, version, platform, referrer, created_at }) => ({
      id,
      version,
      platform,
      referrer,
      created_at,
    }));

  const totalVisits = state.page_visits.length;
  const pathMap = new Map();
  for (const v of state.page_visits) {
    pathMap.set(v.path, (pathMap.get(v.path) || 0) + 1);
  }
  const visitsByPath = Array.from(pathMap.entries())
    .map(([visitPath, count]) => ({ path: visitPath, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  const users = [...state.users]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .map(({ id, name, email, role, created_at }) => ({ id, name, email, role, created_at }));

  const userEmailById = new Map(state.users.map((u) => [Number(u.id), u.email]));
  const devices = [...state.devices]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .map((d) => ({
      id: d.id,
      device_name: d.device_name,
      platform: d.platform,
      registered_at: d.registered_at,
      user_email: userEmailById.get(Number(d.user_id)) || '',
    }));

  const releases = sortReleases(state.releases);

  res.json({
    success: true,
    stats: {
      totalDownloads,
      downloadsToday,
      totalVisits,
      totalUsers: users.length,
      totalDevices: devices.length,
      totalReleases: releases.length,
    },
    downloadsByVersion,
    recentDownloads,
    visitsByPath,
    users,
    devices,
    releases,
  });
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
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.pathname.includes('http://') || parsed.pathname.includes('https://')) {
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

  const outcome = await mutateState((state) => {
    if (state.releases.some((r) => r.version === version)) {
      return { conflict: true };
    }

    if (isLatest === 1) {
      for (const r of state.releases) {
        r.is_latest = 0;
      }
    }

    const now = new Date().toISOString();
    const created = {
      id: state.nextIds.releases++,
      version,
      release_date: releaseDate,
      title,
      summary,
      download_url: downloadUrl,
      size,
      platform,
      is_latest: isLatest,
      created_at: now,
    };
    state.releases.push(created);
    return { conflict: false, release: created };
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

  const releases = await mutateState((state) => {
    state.releases = state.releases.filter((r) => Number(r.id) !== id);
    const sorted = sortReleases(state.releases);
    if (sorted.length > 0 && !sorted.some((r) => Number(r.is_latest) === 1)) {
      sorted[0].is_latest = 1;
    }
    return sorted;
  });

  res.json({ success: true, releases });
});

app.use((err, _req, res, _next) => {
  console.error('Arial backend error:', err);
  res.status(500).json({
    success: false,
    error: err instanceof Error ? err.message : 'Internal server error.',
  });
});

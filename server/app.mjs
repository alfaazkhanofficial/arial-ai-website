import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import express from 'express';
import { db, hashPassword, verifyPassword } from './db.mjs';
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
    founder: 'Alfaaz Khan',
    generation: 'Gen 1',
    repo: 'https://github.com/alfaazkhanofficial/arial',
    community: 'https://www.youtube.com/@TezBuilds/community',
    timestamp: new Date().toISOString(),
  });
});

// Public Releases (managed solely via Admin panel)
app.get('/api/releases', (_req, res) => {
  const releases = db.prepare('SELECT * FROM releases ORDER BY is_latest DESC, id DESC').all();
  const latest = releases.find((r) => r.is_latest === 1) || releases[0] || null;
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

// Direct installer download stream (no page redirect)
app.get('/api/download/latest', async (_req, res) => {
  const latest = db.prepare('SELECT * FROM releases ORDER BY is_latest DESC, id DESC LIMIT 1').get();
  const version = latest?.version || '3.1.27';
  const targetUrl =
    latest?.download_url ||
    'https://github.com/alfaazkhanofficial/arial/releases/latest/download/Arial-AI-Setup.exe';
  const filename = `Arial-AI-Setup-${version}.exe`;

  try {
    const upstream = await fetch(targetUrl, { redirect: 'follow' });
    if (!upstream.ok || !upstream.body) {
      return res.status(502).json({
        success: false,
        error: `Installer not yet reachable at ${targetUrl} (HTTP ${upstream.status}).`,
      });
    }

    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    const contentLength = upstream.headers.get('content-length');
    if (contentLength) res.setHeader('Content-Length', contentLength);

    Readable.fromWeb(upstream.body).pipe(res);
  } catch (err) {
    res.status(502).json({
      success: false,
      error: err instanceof Error ? err.message : 'Download stream failed.',
    });
  }
});

// Track real installer download
app.post('/api/downloads/track', (req, res) => {
  const version = String(req.body?.version || '3.1.27').trim().slice(0, 32);
  const platform = String(req.body?.platform || 'Windows 10/11 x64').trim().slice(0, 64);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);
  const referrer = String(req.body?.referrer || req.headers.referer || '').slice(0, 300);
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO downloads (version, platform, user_agent, referrer, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(version, platform, userAgent, referrer, now);

  res.status(201).json({ success: true });
});

// Track real page visit
app.post('/api/analytics/visit', (req, res) => {
  const visitPath = String(req.body?.path || '/').trim().slice(0, 200);
  const referrer = String(req.body?.referrer || '').slice(0, 300);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO page_visits (path, referrer, user_agent, created_at) VALUES (?, ?, ?, ?)'
  ).run(visitPath, referrer, userAgent, now);

  res.status(201).json({ success: true });
});

// Auth: Register
app.post('/api/auth/register', (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!name || !email || !email.includes('@') || password.length < 6) {
    return res.status(400).json({
      success: false,
      error: 'Please enter your name, a valid email, and a password of at least 6 characters.',
    });
  }

  const existing = db.prepare('SELECT id FROM users WHERE lower(email) = ?').get(email);
  if (existing) {
    return res.status(409).json({
      success: false,
      error: 'An account with that email already exists. Please sign in instead.',
    });
  }

  const now = new Date().toISOString();
  const result = db
    .prepare('INSERT INTO users (email, name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(email, name, hashPassword(password), 'user', now);
  const userId = Number(result.lastInsertRowid);

  db.prepare(
    'INSERT INTO licenses (user_id, plan_code, plan_name, status, max_devices, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(userId, 'free', 'Arial AI Gen 1 (Free)', 'active', 5, now);

  const token = signToken({ userId, email, name, role: 'user' });
  return res.status(201).json({
    success: true,
    token,
    user: { id: userId, email, name, role: 'user', createdAt: now },
  });
});

// Auth: Login
app.post('/api/auth/login', (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const user = db.prepare('SELECT * FROM users WHERE lower(email) = ?').get(email);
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
app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = db
    .prepare('SELECT id, email, name, role, created_at FROM users WHERE id = ?')
    .get(req.user.userId);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.created_at },
  });
});

// Account Dashboard
app.get('/api/account/me', requireAuth, (req, res) => {
  const user = db
    .prepare('SELECT id, email, name, role, created_at FROM users WHERE id = ?')
    .get(req.user.userId);
  if (!user) {
    return res.status(404).json({ success: false, error: 'Account not found.' });
  }

  const licenses = db
    .prepare('SELECT * FROM licenses WHERE user_id = ? ORDER BY id DESC')
    .all(user.id);
  const activeLicense = licenses.find((l) => l.status === 'active') || null;
  const maxDevices = activeLicense ? Number(activeLicense.max_devices) : 5;

  const devices = db
    .prepare('SELECT * FROM devices WHERE user_id = ? ORDER BY id DESC')
    .all(user.id);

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
app.post('/api/account/devices/register', requireAuth, (req, res) => {
  const deviceName = String(req.body?.deviceName || '').trim() || 'Windows PC';
  const platform = String(req.body?.platform || '').trim() || 'Windows 11 x64';

  const activeLicense = db
    .prepare("SELECT * FROM licenses WHERE user_id = ? AND status = 'active' ORDER BY id DESC LIMIT 1")
    .get(req.user.userId);
  const maxDevices = activeLicense ? Number(activeLicense.max_devices) : 5;

  const devices = db.prepare('SELECT * FROM devices WHERE user_id = ?').all(req.user.userId);
  if (devices.length >= maxDevices) {
    return res.status(409).json({
      success: false,
      error: `Device limit reached (${maxDevices}). Remove an existing device first.`,
    });
  }

  const now = new Date().toISOString();
  const deviceUuid = crypto.randomUUID();
  db.prepare(
    'INSERT INTO devices (user_id, device_uuid, device_name, platform, registered_at) VALUES (?, ?, ?, ?, ?)'
  ).run(req.user.userId, deviceUuid, deviceName, platform, now);

  const updated = db
    .prepare('SELECT * FROM devices WHERE user_id = ? ORDER BY id DESC')
    .all(req.user.userId);
  res.status(201).json({ success: true, devices: updated });
});

// Remove device
app.post('/api/account/devices/remove', requireAuth, (req, res) => {
  const deviceUuid = String(req.body?.deviceUuid || '').trim();
  if (!deviceUuid) {
    return res.status(400).json({ success: false, error: 'deviceUuid is required.' });
  }
  db.prepare('DELETE FROM devices WHERE user_id = ? AND device_uuid = ?').run(
    req.user.userId,
    deviceUuid
  );
  const updated = db
    .prepare('SELECT * FROM devices WHERE user_id = ? ORDER BY id DESC')
    .all(req.user.userId);
  res.json({ success: true, devices: updated });
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const email = sanitizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  const user = db.prepare("SELECT * FROM users WHERE lower(email) = ? AND role = 'admin'").get(email);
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
app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const totalDownloads = Number(db.prepare('SELECT COUNT(*) AS cnt FROM downloads').get()?.cnt || 0);
  const todayPrefix = new Date().toISOString().slice(0, 10);
  const downloadsToday = Number(
    db.prepare('SELECT COUNT(*) AS cnt FROM downloads WHERE created_at LIKE ?').get(`${todayPrefix}%`)?.cnt || 0
  );
  const downloadsByVersion = db
    .prepare('SELECT version, COUNT(*) AS count FROM downloads GROUP BY version ORDER BY count DESC')
    .all();
  const recentDownloads = db
    .prepare('SELECT id, version, platform, referrer, created_at FROM downloads ORDER BY id DESC LIMIT 25')
    .all();

  const totalVisits = Number(db.prepare('SELECT COUNT(*) AS cnt FROM page_visits').get()?.cnt || 0);
  const visitsByPath = db
    .prepare('SELECT path, COUNT(*) AS count FROM page_visits GROUP BY path ORDER BY count DESC LIMIT 15')
    .all();

  const users = db
    .prepare('SELECT id, name, email, role, created_at FROM users ORDER BY id DESC')
    .all();
  const devices = db
    .prepare(
      'SELECT d.id, d.device_name, d.platform, d.registered_at, u.email AS user_email FROM devices d LEFT JOIN users u ON u.id = d.user_id ORDER BY d.id DESC'
    )
    .all();
  const releases = db.prepare('SELECT * FROM releases ORDER BY is_latest DESC, id DESC').all();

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
app.post('/api/admin/releases', requireAdmin, (req, res) => {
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

  const existing = db.prepare('SELECT id FROM releases WHERE version = ?').get(version);
  if (existing) {
    return res.status(409).json({
      success: false,
      error: `Version ${version} already exists.`,
    });
  }

  if (isLatest === 1) {
    db.prepare('UPDATE releases SET is_latest = 0').run();
  }

  const now = new Date().toISOString();
  const result = db
    .prepare(
      `INSERT INTO releases (version, release_date, title, summary, download_url, size, platform, is_latest, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(version, releaseDate, title, summary, downloadUrl, size, platform, isLatest, now);

  const created = db.prepare('SELECT * FROM releases WHERE id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ success: true, release: created });
});

// Admin Delete Release
app.delete('/api/admin/releases/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ success: false, error: 'Invalid release ID.' });
  }
  db.prepare('DELETE FROM releases WHERE id = ?').run(id);
  const releases = db.prepare('SELECT * FROM releases ORDER BY is_latest DESC, id DESC').all();
  if (releases.length > 0 && !releases.some((r) => r.is_latest === 1)) {
    db.prepare('UPDATE releases SET is_latest = 1 WHERE id = ?').run(releases[0].id);
  }
  res.json({ success: true, releases: db.prepare('SELECT * FROM releases ORDER BY is_latest DESC, id DESC').all() });
});

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DB_PATH = path.join(__dirname, 'data', 'arial-db.json');

const DEFAULT_RELEASE = {
  version: '3.1.27',
  release_date: 'December 2026',
  title: 'Arial AI Gen 1 — Version 3.1.27',
  summary:
    'Official Windows release of Arial AI Gen 1 by Alfaaz Khan. Includes Memory, Skills, Character, Agent Hub, Visual Hub, Voice & Notes, and Arial Remote companion support.',
  download_url:
    'https://github.com/alfaazkhanofficial/arial/releases/latest/download/Arial-AI-Setup.exe',
  size: '429MB',
  platform: 'Windows 10/11 x64',
  is_latest: 1,
};

function sanitizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function getAdminDefaults() {
  return {
    email: sanitizeEmail(process.env.ARIAL_ADMIN_EMAIL || 'alfaaz@arial.local'),
    password: process.env.ARIAL_ADMIN_PASSWORD || 'Alfaaz@Admin2026',
    name: 'Alfaaz Khan',
  };
}

function getDatabaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
}

function hasDatabaseUrl() {
  return Boolean(getDatabaseUrl());
}

export function storageMode() {
  return hasDatabaseUrl() ? 'neon-postgres' : 'local-json';
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, stored) {
  const [salt, keyHex] = String(stored || '').split(':');
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

function toIso(value) {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function sortReleases(releases) {
  return [...releases].sort((a, b) => {
    if (Number(b.is_latest) !== Number(a.is_latest)) {
      return Number(b.is_latest) - Number(a.is_latest);
    }
    return Number(b.id) - Number(a.id);
  });
}

function normalizeReleaseRow(r) {
  let downloadUrl = r.download_url;
  if (typeof downloadUrl === 'string' && downloadUrl.includes('https://', 8)) {
    const match = downloadUrl.match(/https:\/\/[^\s]+?\.exe/i);
    if (match) downloadUrl = match[0];
  }
  return {
    id: Number(r.id),
    version: r.version,
    release_date: r.release_date,
    title: r.title,
    summary: r.summary,
    download_url: downloadUrl,
    size: r.size,
    platform: r.platform,
    is_latest: Number(r.is_latest),
    created_at: toIso(r.created_at),
  };
}

// ---------------------------------------------------------------------------
// Neon Postgres client + lazy schema initialization
// ---------------------------------------------------------------------------

let _sql = null;
let _schemaPromise = null;

function getSql() {
  if (!_sql) {
    _sql = neon(getDatabaseUrl());
  }
  return _sql;
}

async function ensureSchema() {
  if (_schemaPromise) return _schemaPromise;

  _schemaPromise = (async () => {
    const sql = getSql();

    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS licenses (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        plan_code TEXT NOT NULL,
        plan_name TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        max_devices INTEGER NOT NULL DEFAULT 5,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS devices (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        device_uuid TEXT UNIQUE NOT NULL,
        device_name TEXT NOT NULL,
        platform TEXT NOT NULL,
        registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS releases (
        id SERIAL PRIMARY KEY,
        version TEXT UNIQUE NOT NULL,
        release_date TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        download_url TEXT NOT NULL,
        size TEXT NOT NULL,
        platform TEXT NOT NULL,
        is_latest INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS downloads (
        id SERIAL PRIMARY KEY,
        version TEXT NOT NULL,
        platform TEXT NOT NULL,
        user_agent TEXT NOT NULL DEFAULT '',
        referrer TEXT NOT NULL DEFAULT '',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS page_visits (
        id SERIAL PRIMARY KEY,
        path TEXT NOT NULL,
        referrer TEXT NOT NULL DEFAULT '',
        user_agent TEXT NOT NULL DEFAULT '',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    // Ensure an admin account always exists
    const admins = await sql`SELECT id FROM users WHERE role = 'admin' LIMIT 1`;
    if (admins.length === 0) {
      const admin = getAdminDefaults();
      const existing = await sql`SELECT id FROM users WHERE LOWER(email) = ${admin.email} LIMIT 1`;
      let adminId;
      if (existing.length > 0) {
        adminId = Number(existing[0].id);
        await sql`UPDATE users SET role = 'admin' WHERE id = ${adminId}`;
      } else {
        const inserted = await sql`
          INSERT INTO users (email, name, password_hash, role)
          VALUES (${admin.email}, ${admin.name}, ${hashPassword(admin.password)}, 'admin')
          RETURNING id
        `;
        adminId = Number(inserted[0].id);
      }

      const activeLic = await sql`
        SELECT id FROM licenses WHERE user_id = ${adminId} AND status = 'active' LIMIT 1
      `;
      if (activeLic.length === 0) {
        await sql`
          INSERT INTO licenses (user_id, plan_code, plan_name, status, max_devices)
          VALUES (${adminId}, 'free', 'Arial AI Gen 1 (Free)', 'active', 5)
        `;
      }
    }

    // Seed initial release if table is empty
    const relCount = await sql`SELECT COUNT(*)::int AS count FROM releases`;
    if (Number(relCount[0]?.count || 0) === 0) {
      await sql`
        INSERT INTO releases (version, release_date, title, summary, download_url, size, platform, is_latest)
        VALUES (
          ${DEFAULT_RELEASE.version},
          ${DEFAULT_RELEASE.release_date},
          ${DEFAULT_RELEASE.title},
          ${DEFAULT_RELEASE.summary},
          ${DEFAULT_RELEASE.download_url},
          ${DEFAULT_RELEASE.size},
          ${DEFAULT_RELEASE.platform},
          ${DEFAULT_RELEASE.is_latest}
        )
        ON CONFLICT (version) DO NOTHING
      `;
    }
  })().catch((err) => {
    _schemaPromise = null;
    throw err;
  });

  return _schemaPromise;
}

async function db() {
  await ensureSchema();
  return getSql();
}

// ---------------------------------------------------------------------------
// Local JSON fallback (for offline local development without DATABASE_URL)
// ---------------------------------------------------------------------------

function createSeedState() {
  const now = new Date().toISOString();
  const admin = getAdminDefaults();

  return {
    nextIds: {
      users: 2,
      licenses: 2,
      devices: 1,
      releases: 2,
      downloads: 1,
      page_visits: 1,
    },
    users: [
      {
        id: 1,
        email: admin.email,
        name: admin.name,
        password_hash: hashPassword(admin.password),
        role: 'admin',
        created_at: now,
      },
    ],
    licenses: [
      {
        id: 1,
        user_id: 1,
        plan_code: 'free',
        plan_name: 'Arial AI Gen 1 (Free)',
        status: 'active',
        max_devices: 5,
        created_at: now,
      },
    ],
    devices: [],
    releases: [{ id: 1, ...DEFAULT_RELEASE, created_at: now }],
    downloads: [],
    page_visits: [],
  };
}

function normalizeState(raw) {
  const base = createSeedState();
  if (!raw || typeof raw !== 'object') return base;

  const state = {
    nextIds: { ...base.nextIds, ...(raw.nextIds || {}) },
    users: Array.isArray(raw.users) ? raw.users : base.users,
    licenses: Array.isArray(raw.licenses) ? raw.licenses : base.licenses,
    devices: Array.isArray(raw.devices) ? raw.devices : [],
    releases: Array.isArray(raw.releases)
      ? raw.releases.map(normalizeReleaseRow)
      : base.releases,
    downloads: Array.isArray(raw.downloads) ? raw.downloads : [],
    page_visits: Array.isArray(raw.page_visits) ? raw.page_visits : [],
  };

  if (!state.users.some((u) => u.role === 'admin')) {
    const admin = getAdminDefaults();
    const existing = state.users.find((u) => sanitizeEmail(u.email) === admin.email);
    if (existing) {
      existing.role = 'admin';
    } else {
      const now = new Date().toISOString();
      const id = state.nextIds.users++;
      state.users.push({
        id,
        email: admin.email,
        name: admin.name,
        password_hash: hashPassword(admin.password),
        role: 'admin',
        created_at: now,
      });
      state.licenses.push({
        id: state.nextIds.licenses++,
        user_id: id,
        plan_code: 'free',
        plan_name: 'Arial AI Gen 1 (Free)',
        status: 'active',
        max_devices: 5,
        created_at: now,
      });
    }
  }

  return state;
}

async function readLocalState() {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, 'utf8');
    return normalizeState(JSON.parse(raw));
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      const seed = createSeedState();
      await writeLocalState(seed);
      return seed;
    }
    throw err;
  }
}

async function writeLocalState(state) {
  await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(state), 'utf8');
}

let writeQueue = Promise.resolve();

function mutateLocalState(updater) {
  const run = async () => {
    const state = await readLocalState();
    const result = await updater(state);
    await writeLocalState(state);
    return result;
  };
  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => {});
  return next;
}

// ---------------------------------------------------------------------------
// Public data-access API
// ---------------------------------------------------------------------------

export async function listReleases() {
  if (hasDatabaseUrl()) {
    const sql = await db();
    const rows = await sql`
      SELECT id, version, release_date, title, summary, download_url, size, platform, is_latest, created_at
      FROM releases
      ORDER BY is_latest DESC, id DESC
    `;
    return rows.map(normalizeReleaseRow);
  }
  const state = await readLocalState();
  return sortReleases(state.releases);
}

export async function createRelease({
  version,
  releaseDate,
  title,
  summary,
  downloadUrl,
  size,
  platform,
  isLatest,
}) {
  if (hasDatabaseUrl()) {
    const sql = await db();
    const existing = await sql`SELECT id FROM releases WHERE version = ${version} LIMIT 1`;
    if (existing.length > 0) return { conflict: true };

    if (isLatest === 1) {
      await sql`UPDATE releases SET is_latest = 0 WHERE is_latest = 1`;
    }

    try {
      const rows = await sql`
        INSERT INTO releases (version, release_date, title, summary, download_url, size, platform, is_latest)
        VALUES (${version}, ${releaseDate}, ${title}, ${summary}, ${downloadUrl}, ${size}, ${platform}, ${isLatest})
        RETURNING id, version, release_date, title, summary, download_url, size, platform, is_latest, created_at
      `;
      return { conflict: false, release: normalizeReleaseRow(rows[0]) };
    } catch (err) {
      if (err && err.code === '23505') return { conflict: true };
      throw err;
    }
  }

  return mutateLocalState((state) => {
    if (state.releases.some((r) => r.version === version)) {
      return { conflict: true };
    }
    if (isLatest === 1) {
      for (const r of state.releases) r.is_latest = 0;
    }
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
      created_at: new Date().toISOString(),
    };
    state.releases.push(created);
    return { conflict: false, release: created };
  });
}

export async function deleteRelease(id) {
  if (hasDatabaseUrl()) {
    const sql = await db();
    await sql`DELETE FROM releases WHERE id = ${id}`;
    const latestCheck = await sql`SELECT id FROM releases WHERE is_latest = 1 LIMIT 1`;
    if (latestCheck.length === 0) {
      const newest = await sql`SELECT id FROM releases ORDER BY id DESC LIMIT 1`;
      if (newest.length > 0) {
        await sql`UPDATE releases SET is_latest = 1 WHERE id = ${Number(newest[0].id)}`;
      }
    }
    return listReleases();
  }

  return mutateLocalState((state) => {
    state.releases = state.releases.filter((r) => Number(r.id) !== id);
    const sorted = sortReleases(state.releases);
    if (sorted.length > 0 && !sorted.some((r) => Number(r.is_latest) === 1)) {
      sorted[0].is_latest = 1;
    }
    return sorted;
  });
}

export async function recordDownload({ version, platform, userAgent, referrer }) {
  if (hasDatabaseUrl()) {
    const sql = await db();
    await sql`
      INSERT INTO downloads (version, platform, user_agent, referrer)
      VALUES (${version}, ${platform}, ${userAgent}, ${referrer})
    `;
    return;
  }

  await mutateLocalState((state) => {
    state.downloads.push({
      id: state.nextIds.downloads++,
      version,
      platform,
      user_agent: userAgent,
      referrer,
      created_at: new Date().toISOString(),
    });
  });
}

export async function recordPageVisit({ path: visitPath, referrer, userAgent }) {
  if (hasDatabaseUrl()) {
    const sql = await db();
    await sql`
      INSERT INTO page_visits (path, referrer, user_agent)
      VALUES (${visitPath}, ${referrer}, ${userAgent})
    `;
    return;
  }

  await mutateLocalState((state) => {
    state.page_visits.push({
      id: state.nextIds.page_visits++,
      path: visitPath,
      referrer,
      user_agent: userAgent,
      created_at: new Date().toISOString(),
    });
  });
}

export async function findUserByEmail(email) {
  const normalized = sanitizeEmail(email);
  if (hasDatabaseUrl()) {
    const sql = await db();
    const rows = await sql`
      SELECT id, email, name, password_hash, role, created_at
      FROM users
      WHERE LOWER(email) = ${normalized}
      LIMIT 1
    `;
    if (rows.length === 0) return null;
    const u = rows[0];
    return { ...u, id: Number(u.id), created_at: toIso(u.created_at) };
  }
  const state = await readLocalState();
  return state.users.find((u) => sanitizeEmail(u.email) === normalized) || null;
}

export async function findUserById(userId) {
  if (hasDatabaseUrl()) {
    const sql = await db();
    const rows = await sql`
      SELECT id, email, name, password_hash, role, created_at
      FROM users
      WHERE id = ${Number(userId)}
      LIMIT 1
    `;
    if (rows.length === 0) return null;
    const u = rows[0];
    return { ...u, id: Number(u.id), created_at: toIso(u.created_at) };
  }
  const state = await readLocalState();
  return state.users.find((u) => Number(u.id) === Number(userId)) || null;
}

export async function createUser({ name, email, passwordHash }) {
  const normalized = sanitizeEmail(email);
  if (hasDatabaseUrl()) {
    const sql = await db();
    const existing = await sql`SELECT id FROM users WHERE LOWER(email) = ${normalized} LIMIT 1`;
    if (existing.length > 0) return { conflict: true };

    try {
      const inserted = await sql`
        INSERT INTO users (email, name, password_hash, role)
        VALUES (${normalized}, ${name}, ${passwordHash}, 'user')
        RETURNING id, email, name, role, created_at
      `;
      const user = inserted[0];
      const userId = Number(user.id);
      await sql`
        INSERT INTO licenses (user_id, plan_code, plan_name, status, max_devices)
        VALUES (${userId}, 'free', 'Arial AI Gen 1 (Free)', 'active', 5)
      `;
      return {
        conflict: false,
        user: {
          id: userId,
          email: user.email,
          name: user.name,
          role: user.role,
          created_at: toIso(user.created_at),
        },
      };
    } catch (err) {
      if (err && err.code === '23505') return { conflict: true };
      throw err;
    }
  }

  return mutateLocalState((state) => {
    if (state.users.some((u) => sanitizeEmail(u.email) === normalized)) {
      return { conflict: true };
    }
    const now = new Date().toISOString();
    const userId = state.nextIds.users++;
    const user = {
      id: userId,
      email: normalized,
      name,
      password_hash: passwordHash,
      role: 'user',
      created_at: now,
    };
    state.users.push(user);
    state.licenses.push({
      id: state.nextIds.licenses++,
      user_id: userId,
      plan_code: 'free',
      plan_name: 'Arial AI Gen 1 (Free)',
      status: 'active',
      max_devices: 5,
      created_at: now,
    });
    return {
      conflict: false,
      user: { id: userId, email: normalized, name, role: 'user', created_at: now },
    };
  });
}

export async function getAccountDetails(userId) {
  const uid = Number(userId);
  if (hasDatabaseUrl()) {
    const sql = await db();
    const userRows = await sql`
      SELECT id, email, name, role, created_at FROM users WHERE id = ${uid} LIMIT 1
    `;
    if (userRows.length === 0) return null;
    const u = userRows[0];

    const licRows = await sql`
      SELECT id, user_id, plan_code, plan_name, status, max_devices, created_at
      FROM licenses
      WHERE user_id = ${uid} AND status = 'active'
      ORDER BY id DESC
      LIMIT 1
    `;
    const activeLicense = licRows[0]
      ? {
          ...licRows[0],
          id: Number(licRows[0].id),
          user_id: Number(licRows[0].user_id),
          max_devices: Number(licRows[0].max_devices),
          created_at: toIso(licRows[0].created_at),
        }
      : null;

    const deviceRows = await sql`
      SELECT id, user_id, device_uuid, device_name, platform, registered_at
      FROM devices
      WHERE user_id = ${uid}
      ORDER BY id DESC
    `;
    const devices = deviceRows.map((d) => ({
      ...d,
      id: Number(d.id),
      user_id: Number(d.user_id),
      registered_at: toIso(d.registered_at),
    }));

    return {
      id: Number(u.id),
      email: u.email,
      name: u.name,
      role: u.role,
      memberSince: toIso(u.created_at),
      activeLicense,
      devices,
      deviceCount: devices.length,
      maxDevices: activeLicense ? activeLicense.max_devices : 5,
    };
  }

  const state = await readLocalState();
  const user = state.users.find((u) => Number(u.id) === uid);
  if (!user) return null;

  const licenses = state.licenses
    .filter((l) => Number(l.user_id) === uid)
    .sort((a, b) => Number(b.id) - Number(a.id));
  const activeLicense = licenses.find((l) => l.status === 'active') || null;
  const maxDevices = activeLicense ? Number(activeLicense.max_devices) : 5;
  const devices = state.devices
    .filter((d) => Number(d.user_id) === uid)
    .sort((a, b) => Number(b.id) - Number(a.id));

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    memberSince: user.created_at,
    activeLicense,
    devices,
    deviceCount: devices.length,
    maxDevices,
  };
}

export async function registerDevice({ userId, deviceName, platform }) {
  const uid = Number(userId);
  if (hasDatabaseUrl()) {
    const sql = await db();
    const licRows = await sql`
      SELECT max_devices FROM licenses
      WHERE user_id = ${uid} AND status = 'active'
      ORDER BY id DESC LIMIT 1
    `;
    const maxDevices = licRows[0] ? Number(licRows[0].max_devices) : 5;
    const countRows = await sql`
      SELECT COUNT(*)::int AS count FROM devices WHERE user_id = ${uid}
    `;
    if (Number(countRows[0]?.count || 0) >= maxDevices) {
      return { limitReached: true, maxDevices };
    }

    await sql`
      INSERT INTO devices (user_id, device_uuid, device_name, platform)
      VALUES (${uid}, ${crypto.randomUUID()}, ${deviceName}, ${platform})
    `;

    const deviceRows = await sql`
      SELECT id, user_id, device_uuid, device_name, platform, registered_at
      FROM devices
      WHERE user_id = ${uid}
      ORDER BY id DESC
    `;
    return {
      limitReached: false,
      devices: deviceRows.map((d) => ({
        ...d,
        id: Number(d.id),
        user_id: Number(d.user_id),
        registered_at: toIso(d.registered_at),
      })),
    };
  }

  return mutateLocalState((state) => {
    const licenses = state.licenses
      .filter((l) => Number(l.user_id) === uid && l.status === 'active')
      .sort((a, b) => Number(b.id) - Number(a.id));
    const maxDevices = licenses[0] ? Number(licenses[0].max_devices) : 5;
    const userDevices = state.devices.filter((d) => Number(d.user_id) === uid);
    if (userDevices.length >= maxDevices) {
      return { limitReached: true, maxDevices };
    }
    state.devices.push({
      id: state.nextIds.devices++,
      user_id: uid,
      device_uuid: crypto.randomUUID(),
      device_name: deviceName,
      platform,
      registered_at: new Date().toISOString(),
    });
    const updated = state.devices
      .filter((d) => Number(d.user_id) === uid)
      .sort((a, b) => Number(b.id) - Number(a.id));
    return { limitReached: false, devices: updated };
  });
}

export async function removeDevice({ userId, deviceUuid }) {
  const uid = Number(userId);
  if (hasDatabaseUrl()) {
    const sql = await db();
    await sql`DELETE FROM devices WHERE user_id = ${uid} AND device_uuid = ${deviceUuid}`;
    const deviceRows = await sql`
      SELECT id, user_id, device_uuid, device_name, platform, registered_at
      FROM devices
      WHERE user_id = ${uid}
      ORDER BY id DESC
    `;
    return deviceRows.map((d) => ({
      ...d,
      id: Number(d.id),
      user_id: Number(d.user_id),
      registered_at: toIso(d.registered_at),
    }));
  }

  return mutateLocalState((state) => {
    state.devices = state.devices.filter(
      (d) => !(Number(d.user_id) === uid && d.device_uuid === deviceUuid)
    );
    return state.devices
      .filter((d) => Number(d.user_id) === uid)
      .sort((a, b) => Number(b.id) - Number(a.id));
  });
}

export async function getAdminOverview() {
  if (hasDatabaseUrl()) {
    const sql = await db();
    const todayPrefix = new Date().toISOString().slice(0, 10);

    const [
      dlTotalRows,
      dlTodayRows,
      dlByVersionRows,
      recentDlRows,
      visitTotalRows,
      visitsByPathRows,
      userRows,
      deviceRows,
      releaseRows,
    ] = await Promise.all([
      sql`SELECT COUNT(*)::int AS count FROM downloads`,
      sql`SELECT COUNT(*)::int AS count FROM downloads WHERE TO_CHAR(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') = ${todayPrefix}`,
      sql`SELECT version, COUNT(*)::int AS count FROM downloads GROUP BY version ORDER BY count DESC`,
      sql`SELECT id, version, platform, referrer, created_at FROM downloads ORDER BY id DESC LIMIT 25`,
      sql`SELECT COUNT(*)::int AS count FROM page_visits`,
      sql`SELECT path, COUNT(*)::int AS count FROM page_visits GROUP BY path ORDER BY count DESC LIMIT 15`,
      sql`SELECT id, name, email, role, created_at FROM users ORDER BY id DESC`,
      sql`
        SELECT d.id, d.device_name, d.platform, d.registered_at, COALESCE(u.email, '') AS user_email
        FROM devices d
        LEFT JOIN users u ON u.id = d.user_id
        ORDER BY d.id DESC
      `,
      sql`
        SELECT id, version, release_date, title, summary, download_url, size, platform, is_latest, created_at
        FROM releases
        ORDER BY is_latest DESC, id DESC
      `,
    ]);

    const users = userRows.map((u) => ({
      id: Number(u.id),
      name: u.name,
      email: u.email,
      role: u.role,
      created_at: toIso(u.created_at),
    }));
    const devices = deviceRows.map((d) => ({
      id: Number(d.id),
      device_name: d.device_name,
      platform: d.platform,
      registered_at: toIso(d.registered_at),
      user_email: d.user_email,
    }));
    const releases = releaseRows.map(normalizeReleaseRow);

    return {
      stats: {
        totalDownloads: Number(dlTotalRows[0]?.count || 0),
        downloadsToday: Number(dlTodayRows[0]?.count || 0),
        totalVisits: Number(visitTotalRows[0]?.count || 0),
        totalUsers: users.length,
        totalDevices: devices.length,
        totalReleases: releases.length,
      },
      downloadsByVersion: dlByVersionRows.map((r) => ({
        version: r.version,
        count: Number(r.count),
      })),
      recentDownloads: recentDlRows.map((d) => ({
        id: Number(d.id),
        version: d.version,
        platform: d.platform,
        referrer: d.referrer,
        created_at: toIso(d.created_at),
      })),
      visitsByPath: visitsByPathRows.map((v) => ({
        path: v.path,
        count: Number(v.count),
      })),
      users,
      devices,
      releases,
    };
  }

  const state = await readLocalState();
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

  return {
    stats: {
      totalDownloads,
      downloadsToday,
      totalVisits: state.page_visits.length,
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
  };
}

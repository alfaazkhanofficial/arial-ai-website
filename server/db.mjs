import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { get as getBlob, put as putBlob } from '@vercel/blob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DB_PATH = path.join(__dirname, 'data', 'arial-db.json');
const BLOB_PATHNAME = 'arial-db.json';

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

function createSeedState() {
  const now = new Date().toISOString();
  const adminEmail = (process.env.ARIAL_ADMIN_EMAIL || 'alfaaz@arial.local').trim().toLowerCase();
  const adminPassword = process.env.ARIAL_ADMIN_PASSWORD || 'Alfaaz@Admin2026';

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
        email: adminEmail,
        name: 'Alfaaz Khan',
        password_hash: hashPassword(adminPassword),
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
    releases: [
      {
        id: 1,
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
        created_at: now,
      },
    ],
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
      ? raw.releases.map((r) => {
          if (typeof r.download_url === 'string' && r.download_url.includes('https://', 8)) {
            const match = r.download_url.match(/https:\/\/[^\s]+?\.exe/i);
            if (match) return { ...r, download_url: match[0] };
          }
          return r;
        })
      : base.releases,
    downloads: Array.isArray(raw.downloads) ? raw.downloads : [],
    page_visits: Array.isArray(raw.page_visits) ? raw.page_visits : [],
  };

  // Ensure an admin account always exists
  if (!state.users.some((u) => u.role === 'admin')) {
    const adminEmail = (process.env.ARIAL_ADMIN_EMAIL || 'alfaaz@arial.local').trim().toLowerCase();
    const adminPassword = process.env.ARIAL_ADMIN_PASSWORD || 'Alfaaz@Admin2026';
    const existing = state.users.find((u) => String(u.email || '').toLowerCase() === adminEmail);
    if (existing) {
      existing.role = 'admin';
    } else {
      const now = new Date().toISOString();
      const id = state.nextIds.users++;
      state.users.push({
        id,
        email: adminEmail,
        name: 'Alfaaz Khan',
        password_hash: hashPassword(adminPassword),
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

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function readRawFromStore() {
  if (hasBlobToken()) {
    try {
      const res = await getBlob(BLOB_PATHNAME, { access: 'private', useCache: false });
      if (!res || res.statusCode !== 200 || !res.stream) return null;
      return await new Response(res.stream).json();
    } catch (err) {
      if (err && (err.name === 'BlobNotFoundError' || err.code === 'not_found')) {
        return null;
      }
      throw err;
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err && err.code === 'ENOENT') return null;
    throw err;
  }
}

async function writeRawToStore(state) {
  const payload = JSON.stringify(state);
  if (hasBlobToken()) {
    await putBlob(BLOB_PATHNAME, payload, {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return;
  }

  await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, payload, 'utf8');
}

let writeQueue = Promise.resolve();

export async function readState() {
  const raw = await readRawFromStore();
  if (!raw) {
    const seed = createSeedState();
    await writeRawToStore(seed);
    return seed;
  }
  return normalizeState(raw);
}

export function mutateState(updater) {
  const run = async () => {
    const raw = await readRawFromStore();
    const state = raw ? normalizeState(raw) : createSeedState();
    const result = await updater(state);
    await writeRawToStore(state);
    return result;
  };
  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => {});
  return next;
}

export function storageMode() {
  return hasBlobToken() ? 'vercel-blob' : 'local-json';
}

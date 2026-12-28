import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.VERCEL ? '/tmp' : path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(path.join(dataDir, 'arial.db'));

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS licenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    plan_code TEXT NOT NULL DEFAULT 'free',
    plan_name TEXT NOT NULL DEFAULT 'Arial AI Gen 1 (Free)',
    status TEXT NOT NULL DEFAULT 'active',
    max_devices INTEGER NOT NULL DEFAULT 5,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS devices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    device_uuid TEXT NOT NULL,
    device_name TEXT NOT NULL,
    platform TEXT NOT NULL DEFAULT 'Windows 11 x64',
    registered_at TEXT NOT NULL,
    UNIQUE(user_id, device_uuid),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS releases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    version TEXT UNIQUE NOT NULL,
    release_date TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    download_url TEXT NOT NULL,
    size TEXT NOT NULL DEFAULT '429MB',
    platform TEXT NOT NULL DEFAULT 'Windows 10/11 x64',
    is_latest INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS downloads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    version TEXT NOT NULL,
    platform TEXT NOT NULL,
    user_agent TEXT,
    referrer TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS page_visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL,
    referrer TEXT,
    user_agent TEXT,
    created_at TEXT NOT NULL
  );
`);

// Add role column safely if migrating an older arial.db
const userCols = db.prepare('PRAGMA table_info(users)').all();
if (!userCols.some((c) => c.name === 'role')) {
  db.exec("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'");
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

// Seed only the actual initial release (3.1.27) if releases table is empty
const relCount = db.prepare('SELECT COUNT(*) AS cnt FROM releases').get();
if (relCount && Number(relCount.cnt) === 0) {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO releases (version, release_date, title, summary, download_url, size, platform, is_latest, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    '3.1.27',
    'December 2026',
    'Arial AI Gen 1 — Version 3.1.27',
    'Official Windows release of Arial AI Gen 1 by Alfaaz Khan. Includes Memory, Skills, Character, Agent Hub, Visual Hub, Voice & Notes, and Arial Remote companion support.',
    'https://github.com/alfaazkhanofficial/arial/releases/latest/download/Arial-AI-Setup.exe',
    '429MB',
    'Windows 10/11 x64',
    1,
    now
  );
}

// Ensure an admin account exists (no demo button exposed on frontend)
const adminEmail = (process.env.ARIAL_ADMIN_EMAIL || 'alfaaz@arial.local').trim().toLowerCase();
const adminPassword = process.env.ARIAL_ADMIN_PASSWORD || 'Alfaaz@Admin2026';
const existingAdmin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
if (!existingAdmin) {
  const now = new Date().toISOString();
  const existingByEmail = db.prepare('SELECT id FROM users WHERE lower(email) = ?').get(adminEmail);
  if (existingByEmail) {
    db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(existingByEmail.id);
  } else {
    const res = db
      .prepare('INSERT INTO users (email, name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(adminEmail, 'Alfaaz Khan', hashPassword(adminPassword), 'admin', now);
    db.prepare(
      'INSERT INTO licenses (user_id, plan_code, plan_name, status, max_devices, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(Number(res.lastInsertRowid), 'free', 'Arial AI Gen 1 (Free)', 'active', 5, now);
  }
}

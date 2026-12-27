import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export function openDb(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA secure_delete = ON;
    CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS guests (
      id INTEGER PRIMARY KEY, phone TEXT NOT NULL UNIQUE, name TEXT NOT NULL DEFAULT '', usual TEXT NOT NULL DEFAULT '',
      stamps INTEGER NOT NULL DEFAULT 0, marketing INTEGER NOT NULL DEFAULT 0, reminded INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS staff (
      id INTEGER PRIMARY KEY, login TEXT NOT NULL UNIQUE, name TEXT NOT NULL, pass TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('owner','barista')), active INTEGER NOT NULL DEFAULT 1);
    CREATE TABLE IF NOT EXISTS visits (
      id INTEGER PRIMARY KEY, guest INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
      staff INTEGER REFERENCES staff(id), kind TEXT NOT NULL CHECK (kind IN ('visit','gift')), before INTEGER NOT NULL, t INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS visits_guest ON visits(guest, t);
    CREATE INDEX IF NOT EXISTS visits_t ON visits(t);
    CREATE TABLE IF NOT EXISTS promos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, text TEXT NOT NULL, t INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS promo_to (
      promo INTEGER NOT NULL REFERENCES promos(id) ON DELETE CASCADE, guest INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
      PRIMARY KEY (guest, promo)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS sessions (
      hash TEXT PRIMARY KEY, guest INTEGER REFERENCES guests(id) ON DELETE CASCADE, staff INTEGER REFERENCES staff(id) ON DELETE CASCADE, exp INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS codes (phone TEXT PRIMARY KEY, hash TEXT NOT NULL, tries INTEGER NOT NULL DEFAULT 0, exp INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS hits (k TEXT NOT NULL, t INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS hits_k ON hits(k, t);
    CREATE TABLE IF NOT EXISTS push (endpoint TEXT PRIMARY KEY, guest INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE, sub TEXT NOT NULL);
  `);
  const cache = new Map();
  const q = sql => cache.get(sql) ?? cache.set(sql, db.prepare(sql)).get(sql);
  return {
    raw: db,
    get: (sql, ...a) => q(sql).get(...a),
    all: (sql, ...a) => q(sql).all(...a),
    run: (sql, ...a) => q(sql).run(...a),
    tx(fn) {
      db.exec('BEGIN IMMEDIATE');
      try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; }
    },
    meta(k, make) {
      let r = this.get('SELECT v FROM meta WHERE k=?', k);
      if (!r && make) { this.run('INSERT INTO meta VALUES (?,?)', k, make()); r = this.get('SELECT v FROM meta WHERE k=?', k); }
      return r?.v;
    },
    setMeta(k, v) { this.run('INSERT INTO meta VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v', k, v); },
    close: () => db.close(),
  };
}

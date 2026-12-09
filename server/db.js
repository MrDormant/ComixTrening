/**
 * База данных SQLite.
 *
 * Почему SQLite, а не PostgreSQL:
 * один файл, не нужен Docker, можно открыть глазами (DB Browser for SQLite).
 * Для учёбы этого достаточно. В проде для тысяч пользователей берут Postgres.
 *
 * Мы используем встроенный модуль Node 22: `node:sqlite`.
 * Не нужно ставить better-sqlite3 и компилировать C++ на Windows.
 *
 * Таблицы:
 * - users     — аккаунты (пароль хранится КАК ХЕШ, не как текст)
 * - progress  — чек-лист миссии у каждого пользователя
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "app.sqlite");
export const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER PRIMARY KEY,
    checks TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

export function findUserByEmail(email) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

export function findUserById(id) {
  return db.prepare(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
  ).get(id);
}

export function createUser({ name, email, passwordHash }) {
  const result = db
    .prepare(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    )
    .run(name, email, passwordHash);
  return findUserById(result.lastInsertRowid);
}

export function getProgress(userId) {
  const row = db
    .prepare("SELECT checks FROM progress WHERE user_id = ?")
    .get(userId);
  if (!row) return [];
  try {
    return JSON.parse(row.checks);
  } catch {
    return [];
  }
}

export function saveProgress(userId, checks) {
  db.prepare(
    `
    INSERT INTO progress (user_id, checks, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(user_id) DO UPDATE SET
      checks = excluded.checks,
      updated_at = excluded.updated_at
    `,
  ).run(userId, JSON.stringify(checks));
}

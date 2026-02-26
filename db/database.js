import * as SQLite from 'expo-sqlite';

let _db = null;

export async function getDatabase() {
  if (!_db) {
    _db = await SQLite.openDatabaseAsync('studyvault.db');
  }
  return _db;
}

export async function initDatabase() {
  const db = await getDatabase();

  await db.execAsync(`PRAGMA journal_mode = WAL;`);
  await db.execAsync(`PRAGMA foreign_keys = ON;`);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS articles (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      title     TEXT    NOT NULL,
      authors   TEXT,
      year      INTEGER,
      journal   TEXT,
      link      TEXT,
      abstract  TEXT,
      createdAt TEXT    NOT NULL,
      updatedAt TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS highlights (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      articleId INTEGER NOT NULL,
      text      TEXT    NOT NULL,
      color     TEXT    NOT NULL DEFAULT 'yellow',
      page      INTEGER,
      createdAt TEXT    NOT NULL,
      FOREIGN KEY (articleId) REFERENCES articles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notes (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      articleId INTEGER NOT NULL,
      content   TEXT    NOT NULL,
      createdAt TEXT    NOT NULL,
      FOREIGN KEY (articleId) REFERENCES articles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tags (
      id   INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS article_tags (
      articleId INTEGER NOT NULL,
      tagId     INTEGER NOT NULL,
      PRIMARY KEY (articleId, tagId),
      FOREIGN KEY (articleId) REFERENCES articles(id) ON DELETE CASCADE,
      FOREIGN KEY (tagId)     REFERENCES tags(id)     ON DELETE CASCADE
    );
  `);
}

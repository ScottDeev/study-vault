import { getDatabase } from '../db/database';

export async function getAllArticles() {
  const db = await getDatabase();
  return db.getAllAsync('SELECT * FROM articles ORDER BY createdAt DESC');
}

export async function getArticleById(id) {
  const db = await getDatabase();
  return db.getFirstAsync('SELECT * FROM articles WHERE id = ?', [id]);
}

export async function insertArticle(data) {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO articles (title, authors, year, journal, link, abstract, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.title,
      data.authors ?? null,
      data.year ?? null,
      data.journal ?? null,
      data.link ?? null,
      data.abstract ?? null,
      now,
      now,
    ],
  );

  return {
    id: result.lastInsertRowId,
    title: data.title,
    authors: data.authors ?? null,
    year: data.year ?? null,
    journal: data.journal ?? null,
    link: data.link ?? null,
    abstract: data.abstract ?? null,
    createdAt: now,
    updatedAt: now,
  };
}

export async function updateArticle(id, changes) {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const fields = ['title', 'authors', 'year', 'journal', 'link', 'abstract'];
  const setClauses = [];
  const values = [];

  for (const field of fields) {
    if (field in changes) {
      setClauses.push(`${field} = ?`);
      values.push(changes[field] ?? null);
    }
  }

  setClauses.push('updatedAt = ?');
  values.push(now);
  values.push(id);

  await db.runAsync(
    `UPDATE articles SET ${setClauses.join(', ')} WHERE id = ?`,
    values,
  );

  return getArticleById(id);
}

export async function deleteArticle(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM articles WHERE id = ?', [id]);
}

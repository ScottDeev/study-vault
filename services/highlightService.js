import { getDatabase } from '../db/database';

export async function getAllHighlights() {
  const db = await getDatabase();
  return db.getAllAsync(
    'SELECT * FROM highlights ORDER BY articleId, createdAt ASC',
    [],
  );
}

export async function getHighlightsByArticle(articleId) {
  const db = await getDatabase();
  return db.getAllAsync(
    'SELECT * FROM highlights WHERE articleId = ? ORDER BY createdAt ASC',
    [articleId],
  );
}

export async function insertHighlight(data) {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO highlights (articleId, text, color, page, createdAt)
     VALUES (?, ?, ?, ?, ?)`,
    [
      data.articleId,
      data.text,
      data.color ?? 'yellow',
      data.page ?? null,
      now,
    ],
  );

  return {
    id: result.lastInsertRowId,
    articleId: data.articleId,
    text: data.text,
    color: data.color ?? 'yellow',
    page: data.page ?? null,
    createdAt: now,
  };
}

export async function updateHighlight(id, changes) {
  const db = await getDatabase();

  const fields = ['text', 'color', 'page'];
  const setClauses = [];
  const values = [];

  for (const field of fields) {
    if (field in changes) {
      setClauses.push(`${field} = ?`);
      values.push(changes[field] ?? null);
    }
  }

  values.push(id);

  await db.runAsync(
    `UPDATE highlights SET ${setClauses.join(', ')} WHERE id = ?`,
    values,
  );

  return db.getFirstAsync('SELECT * FROM highlights WHERE id = ?', [id]);
}

export async function deleteHighlight(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM highlights WHERE id = ?', [id]);
}

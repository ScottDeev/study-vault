import { getDatabase } from '../db/database';

export async function getAllNotes() {
  const db = await getDatabase();
  return db.getAllAsync(
    'SELECT * FROM notes ORDER BY articleId, createdAt ASC',
    [],
  );
}

export async function getNotesByArticle(articleId) {
  const db = await getDatabase();
  return db.getAllAsync(
    'SELECT * FROM notes WHERE articleId = ? ORDER BY createdAt ASC',
    [articleId],
  );
}

export async function insertNote(data) {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO notes (articleId, content, createdAt)
     VALUES (?, ?, ?)`,
    [data.articleId, data.content, now],
  );

  return {
    id: result.lastInsertRowId,
    articleId: data.articleId,
    content: data.content,
    createdAt: now,
  };
}

export async function updateNote(id, changes) {
  const db = await getDatabase();

  await db.runAsync(
    'UPDATE notes SET content = ? WHERE id = ?',
    [changes.content, id],
  );

  return db.getFirstAsync('SELECT * FROM notes WHERE id = ?', [id]);
}

export async function deleteNote(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM notes WHERE id = ?', [id]);
}

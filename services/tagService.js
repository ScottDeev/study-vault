import { getDatabase } from '../db/database';

export async function getAllArticleTags() {
  const db = await getDatabase();
  return db.getAllAsync(
    `SELECT at.articleId, t.id AS tagId, t.name
     FROM article_tags at
     INNER JOIN tags t ON t.id = at.tagId`,
  );
}

export async function getAllTags() {
  const db = await getDatabase();
  return db.getAllAsync('SELECT * FROM tags ORDER BY name ASC');
}

export async function insertTag(name) {
  const db = await getDatabase();

  const result = await db.runAsync(
    'INSERT INTO tags (name) VALUES (?)',
    [name],
  );

  return {
    id: result.lastInsertRowId,
    name,
  };
}

export async function deleteTag(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM tags WHERE id = ?', [id]);
}

export async function getTagsForArticle(articleId) {
  const db = await getDatabase();
  return db.getAllAsync(
    `SELECT t.id, t.name
     FROM tags t
     INNER JOIN article_tags at ON at.tagId = t.id
     WHERE at.articleId = ?
     ORDER BY t.name ASC`,
    [articleId],
  );
}

export async function attachTagToArticle(articleId, tagId) {
  const db = await getDatabase();
  await db.runAsync(
    'INSERT OR IGNORE INTO article_tags (articleId, tagId) VALUES (?, ?)',
    [articleId, tagId],
  );
}

export async function detachTagFromArticle(articleId, tagId) {
  const db = await getDatabase();
  await db.runAsync(
    'DELETE FROM article_tags WHERE articleId = ? AND tagId = ?',
    [articleId, tagId],
  );
}

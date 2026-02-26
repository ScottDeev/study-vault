export function searchArticles(query, articles, highlights, notes) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const lower = trimmed.toLowerCase();

  const highlightsByArticle = {};
  for (const h of highlights) {
    if (!highlightsByArticle[h.articleId]) highlightsByArticle[h.articleId] = [];
    highlightsByArticle[h.articleId].push(h);
  }

  const notesByArticle = {};
  for (const n of notes) {
    if (!notesByArticle[n.articleId]) notesByArticle[n.articleId] = [];
    notesByArticle[n.articleId].push(n);
  }

  const results = [];

  for (const article of articles) {
    const matchContext = [];

    if (article.title && article.title.toLowerCase().includes(lower)) {
      matchContext.push({
        field: 'title',
        snippet: article.title,
      });
    }

    if (article.authors && article.authors.toLowerCase().includes(lower)) {
      matchContext.push({
        field: 'authors',
        snippet: article.authors,
      });
    }

    if (article.journal && article.journal.toLowerCase().includes(lower)) {
      matchContext.push({
        field: 'journal',
        snippet: article.journal,
      });
    }

    if (article.abstract && article.abstract.toLowerCase().includes(lower)) {
      matchContext.push({
        field: 'abstract',
        snippet: extractSnippet(article.abstract, lower),
      });
    }

    const articleHighlights = highlightsByArticle[article.id] ?? [];
    for (const h of articleHighlights) {
      if (h.text && h.text.toLowerCase().includes(lower)) {
        matchContext.push({
          field: 'highlight',
          snippet: extractSnippet(h.text, lower),
          highlightId: h.id,
          color: h.color,
        });
        break;
      }
    }

    const articleNotes = notesByArticle[article.id] ?? [];
    for (const n of articleNotes) {
      if (n.content && n.content.toLowerCase().includes(lower)) {
        matchContext.push({
          field: 'note',
          snippet: extractSnippet(n.content, lower),
          noteId: n.id,
        });
        break;
      }
    }

    if (matchContext.length > 0) {
      results.push({ ...article, matchContext });
    }
  }

  return results;
}

function extractSnippet(text, lower, radius = 55) {
  const idx = text.toLowerCase().indexOf(lower);
  if (idx === -1) return text.slice(0, 120);

  const start = Math.max(0, idx - radius);
  const end = Math.min(text.length, idx + lower.length + radius);

  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';

  return prefix + text.slice(start, end) + suffix;
}

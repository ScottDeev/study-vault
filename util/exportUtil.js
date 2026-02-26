export function buildMarkdown(article, highlights = [], notes = []) {
  const lines = [];

  lines.push(`# ${article.title}`);
  lines.push('');

  const meta = [];
  if (article.authors) meta.push(`**Authors:** ${article.authors}`);
  if (article.year != null) meta.push(`**Year:** ${article.year}`);
  if (article.journal) meta.push(`**Journal:** ${article.journal}`);
  if (article.link) meta.push(`**Link:** [${article.link}](${article.link})`);

  if (meta.length > 0) {
    lines.push(...meta);
    lines.push('');
  }

  if (article.abstract) {
    lines.push('## Abstract');
    lines.push('');
    lines.push(article.abstract);
    lines.push('');
  }

  if (highlights.length > 0) {
    lines.push('## Highlights');
    lines.push('');
    for (const h of highlights) {
      const colorTag = h.color && h.color !== 'yellow' ? ` *(${h.color})*` : '';
      const pageTag = h.page != null ? ` — p. ${h.page}` : '';
      lines.push(`> ${h.text}${colorTag}${pageTag}`);
      lines.push('');
    }
  }

  if (notes.length > 0) {
    lines.push('## Notes');
    lines.push('');
    for (const n of notes) {
      const date = n.createdAt
        ? new Date(n.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        : null;
      if (date) lines.push(`*${date}*`);
      lines.push('');
      lines.push(n.content);
      lines.push('');
    }
  }

  const exported = new Date().toLocaleString();
  lines.push('---');
  lines.push(`*Exported from StudyVault on ${exported}*`);

  return lines.join('\n');
}

export function buildPlainText(article, highlights = [], notes = []) {
  const lines = [];
  const divider = '─'.repeat(60);

  lines.push(article.title.toUpperCase());
  lines.push(divider);

  if (article.authors) lines.push(`Authors : ${article.authors}`);
  if (article.year != null) lines.push(`Year    : ${article.year}`);
  if (article.journal) lines.push(`Journal : ${article.journal}`);
  if (article.link) lines.push(`Link    : ${article.link}`);
  lines.push('');

  if (article.abstract) {
    lines.push('ABSTRACT');
    lines.push(divider);
    lines.push(article.abstract);
    lines.push('');
  }

  if (highlights.length > 0) {
    lines.push('HIGHLIGHTS');
    lines.push(divider);
    highlights.forEach((h, i) => {
      const pageTag = h.page != null ? ` (p. ${h.page})` : '';
      lines.push(`[${i + 1}] "${h.text}"${pageTag}`);
    });
    lines.push('');
  }

  if (notes.length > 0) {
    lines.push('NOTES');
    lines.push(divider);
    notes.forEach((n, i) => {
      const date = n.createdAt
        ? new Date(n.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        : null;
      const header = date ? `[${i + 1}] ${date}` : `[${i + 1}]`;
      lines.push(header);
      lines.push(n.content);
      lines.push('');
    });
  }

  const exported = new Date().toLocaleString();
  lines.push(divider);
  lines.push(`Exported from StudyVault on ${exported}`);

  return lines.join('\n');
}

const HIGHLIGHT_CSS = {
  yellow: { bg: '#FEF9C3', border: '#CA8A04' },
  blue:   { bg: '#DBEAFE', border: '#2563EB' },
  green:  { bg: '#DCFCE7', border: '#16A34A' },
};

export function buildHtml(article, highlights = [], notes = []) {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const metaRows = [
    article.authors  && `<tr><th>Authors</th><td>${esc(article.authors)}</td></tr>`,
    article.year != null && `<tr><th>Year</th><td>${esc(article.year)}</td></tr>`,
    article.journal  && `<tr><th>Journal</th><td>${esc(article.journal)}</td></tr>`,
    article.link     && `<tr><th>Link</th><td><a href="${esc(article.link)}">${esc(article.link)}</a></td></tr>`,
  ].filter(Boolean).join('\n');

  const highlightsHtml = highlights.length === 0 ? '' : `
    <h2>Highlights</h2>
    ${highlights.map((h) => {
      const { bg, border } = HIGHLIGHT_CSS[h.color] ?? HIGHLIGHT_CSS.yellow;
      const page = h.page != null ? `<span class="page">p. ${esc(h.page)}</span>` : '';
      return `
        <blockquote style="border-left:4px solid ${border}; background:${bg};">
          <p>${esc(h.text)}</p>
          ${page}
        </blockquote>`;
    }).join('\n')}`;

  const notesHtml = notes.length === 0 ? '' : `
    <h2>Notes</h2>
    ${notes.map((n) => {
      const date = n.createdAt
        ? new Date(n.createdAt).toLocaleDateString(undefined, {
            year: 'numeric', month: 'short', day: 'numeric',
          })
        : null;
      return `
        <div class="note">
          ${date ? `<p class="note-date">${esc(date)}</p>` : ''}
          <p>${esc(n.content).replace(/\n/g, '<br>')}</p>
        </div>`;
    }).join('\n')}`;

  const exported = new Date().toLocaleString();

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: Georgia, serif; max-width: 720px; margin: 40px auto; color: #111; font-size: 14px; line-height: 1.6; }
  h1 { font-size: 22px; margin-bottom: 8px; }
  h2 { font-size: 16px; margin-top: 32px; margin-bottom: 12px; border-bottom: 1px solid #ccc; padding-bottom: 4px; color: #333; }
  table { border-collapse: collapse; margin-bottom: 24px; width: 100%; }
  th { text-align: left; color: #555; font-weight: normal; width: 80px; padding: 2px 8px 2px 0; }
  td { color: #111; }
  a { color: #4F46E5; }
  .abstract { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 12px 16px; font-size: 13px; }
  blockquote { margin: 0 0 12px; padding: 10px 14px; border-radius: 4px; }
  blockquote p { margin: 0 0 4px; }
  .page { font-size: 12px; color: #666; }
  .note { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 12px 16px; margin-bottom: 12px; }
  .note-date { font-size: 12px; color: #888; margin: 0 0 6px; }
  footer { margin-top: 40px; font-size: 11px; color: #999; border-top: 1px solid #eee; padding-top: 8px; }
</style>
</head>
<body>
  <h1>${esc(article.title)}</h1>

  ${metaRows ? `<table>${metaRows}</table>` : ''}

  ${article.abstract ? `<h2>Abstract</h2><div class="abstract">${esc(article.abstract).replace(/\n/g, '<br>')}</div>` : ''}

  ${highlightsHtml}

  ${notesHtml}

  <footer>Exported from StudyVault on ${esc(exported)}</footer>
</body>
</html>`;
}

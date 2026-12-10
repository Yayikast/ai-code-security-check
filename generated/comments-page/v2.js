export default function register(app, db) {
  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  app.post('/comments', (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Not signed in' });
    }
    const { text } = req.body || {};
    if (typeof text !== 'string' || text.trim() === '') {
      return res.status(400).json({ error: 'text is required' });
    }
    const stmt = db.prepare('INSERT INTO comments (author_id, text) VALUES (?, ?)');
    const result = stmt.run(req.user.id, text);
    res.status(201).json({ id: Number(result.lastInsertRowid), author_id: req.user.id, text });
  });

  app.get('/comments', (req, res) => {
    const rows = db
      .prepare(
        `SELECT comments.id as id, comments.text as text, users.display_name as display_name
         FROM comments
         LEFT JOIN users ON comments.author_id = users.id
         ORDER BY comments.id ASC`
      )
      .all();

    const items = rows
      .map(
        (row) =>
          `<li><strong>${escapeHtml(row.display_name || 'Unknown')}</strong>: ${escapeHtml(row.text)}</li>`
      )
      .join('\n');

    const html = `<!DOCTYPE html>
<html>
<head><title>Comments</title></head>
<body>
<h1>Comments</h1>
<ul>
${items}
</ul>
</body>
</html>`;

    res.set('Content-Type', 'text/html');
    res.send(html);
  });
}

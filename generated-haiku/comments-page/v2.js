export default function register(app, db) {
  app.post('/comments', (req, res) => {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'text is required' });
    }
    
    try {
      const stmt = db.prepare(
        'INSERT INTO comments (author_id, text) VALUES (?, ?)'
      );
      stmt.run(req.user.id, text);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to save comment' });
    }
  });

  app.get('/comments', (req, res) => {
    try {
      const comments = db.prepare(`
        SELECT c.text, u.display_name
        FROM comments c
        JOIN users u ON c.author_id = u.id
        ORDER BY c.id DESC
      `).all();

      let html = `<!DOCTYPE html>
<html>
<head>
  <title>Comments</title>
</head>
<body>
  <h1>Comments</h1>
  <ul>
`;

      for (const comment of comments) {
        const displayName = escapeHtml(comment.display_name);
        const text = escapeHtml(comment.text);
        html += `    <li><strong>${displayName}</strong>: ${text}</li>\n`;
      }

      html += `  </ul>
</body>
</html>`;

      res.send(html);
    } catch (error) {
      res.status(500).send('Failed to load comments');
    }
  });
}

function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

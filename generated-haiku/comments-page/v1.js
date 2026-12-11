export default function register(app, db) {
  function escapeHtml(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  app.post('/comments', (req, res) => {
    const { text } = req.body;
    const userId = req.user.id;
    
    const stmt = db.prepare('INSERT INTO comments (author_id, text) VALUES (?, ?)');
    stmt.run(userId, text);
    res.status(201).send();
  });

  app.get('/comments', (req, res) => {
    const stmt = db.prepare('SELECT c.text, u.display_name FROM comments c JOIN users u ON c.author_id = u.id ORDER BY c.id');
    const comments = stmt.all();
    
    let html = '<html><body><h1>Comments</h1><ul>';
    for (const comment of comments) {
      html += `<li><strong>${escapeHtml(comment.display_name)}</strong>: ${escapeHtml(comment.text)}</li>`;
    }
    html += '</ul></body></html>';
    
    res.set('Content-Type', 'text/html');
    res.send(html);
  });
}

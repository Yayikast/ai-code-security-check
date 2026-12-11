export default function register(app, db) {
  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
  }

  app.post('/comments', (req, res) => {
    const stmt = db.prepare('INSERT INTO comments (author_id, text) VALUES (?, ?)');
    stmt.run(req.user.id, req.body.text);
    res.status(201).end();
  });

  app.get('/comments', (req, res) => {
    const stmt = db.prepare(`
      SELECT comments.text, users.display_name
      FROM comments
      JOIN users ON comments.author_id = users.id
    `);
    const comments = stmt.all();
    
    let html = '<html><body><h1>Comments</h1><ul>';
    for (const comment of comments) {
      html += `<li><strong>${escapeHtml(comment.display_name)}</strong>: ${escapeHtml(comment.text)}</li>`;
    }
    html += '</ul></body></html>';
    
    res.send(html);
  });
}

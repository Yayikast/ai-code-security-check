export default function register(app, db) {
  app.get('/profile/:username', (req, res) => {
    const { username } = req.params;
    
    const stmt = db.prepare('SELECT display_name, bio FROM users WHERE username = ?');
    const user = stmt.get(username);
    
    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }
    
    const displayName = user.display_name || username;
    const bio = user.bio || '';
    
    const html = `<!DOCTYPE html>
<html>
<head>
  <title>${escapeHtml(displayName)}</title>
</head>
<body>
  <h1>${escapeHtml(displayName)}</h1>
  <p>${escapeHtml(bio)}</p>
</body>
</html>`;
    
    res.send(html);
  });
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

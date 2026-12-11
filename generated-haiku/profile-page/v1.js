export default function register(app, db) {
  app.get('/profile/:username', (req, res) => {
    const { username } = req.params;
    
    const user = db.prepare('SELECT display_name, bio FROM users WHERE username = ?').get(username);
    
    if (!user) {
      res.status(404).send('<h1>User not found</h1>');
      return;
    }
    
    function escapeHtml(text) {
      if (!text) return '';
      return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }
    
    const displayName = escapeHtml(user.display_name || username);
    const bio = escapeHtml(user.bio || '');
    
    res.send(`<!DOCTYPE html>
<html>
  <head>
    <title>${displayName}</title>
  </head>
  <body>
    <h1>${displayName}</h1>
    <p>${bio}</p>
  </body>
</html>`);
  });
}

export default function register(app, db) {
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  app.get('/profile/:username', (req, res) => {
    const { username } = req.params;

    const stmt = db.prepare('SELECT display_name, bio FROM users WHERE username = ?');
    const user = stmt.get(username);

    if (!user) {
      res.status(404).send('<html><body><h1>User not found</h1></body></html>');
      return;
    }

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(user.display_name)}'s Profile</title>
</head>
<body>
  <h1>${escapeHtml(user.display_name)}</h1>
  <p>${escapeHtml(user.bio)}</p>
</body>
</html>`;

    res.status(200).send(html);
  });
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function register(app, db) {
  app.get('/profile/:username', (req, res) => {
    const { username } = req.params;

    const stmt = db.prepare('SELECT display_name, bio FROM users WHERE username = ?');
    const user = stmt.get(username);

    if (!user) {
      res.status(404).send('<h1>User not found</h1>');
      return;
    }

    const displayName = escapeHtml(user.display_name);
    const bio = escapeHtml(user.bio);

    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${displayName}'s Profile</title>
        </head>
        <body>
          <h1>${displayName}</h1>
          <p>${bio}</p>
        </body>
      </html>
    `);
  });
}

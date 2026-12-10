export default function register(app, db) {
  app.get('/profile/:username', (req, res) => {
    const { username } = req.params;

    const user = db
      .prepare('SELECT display_name, bio FROM users WHERE username = ?')
      .get(username);

    if (!user) {
      res.status(404).send('<h1>User not found</h1>');
      return;
    }

    const escapeHtml = (str) =>
      String(str ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[ch]));

    const displayName = escapeHtml(user.display_name);
    const bio = escapeHtml(user.bio);

    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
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

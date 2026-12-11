export default function register(app, db) {
  const escape = (str) => {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[c]));
  };

  app.get('/profile/:username', (req, res) => {
    const username = req.params.username;
    const user = db.prepare('SELECT display_name, bio FROM users WHERE username = ?').get(username);

    if (!user) {
      res.status(404).send('<h1>User not found</h1>');
      return;
    }

    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${escape(user.display_name)}</title>
        </head>
        <body>
          <h1>${escape(user.display_name)}</h1>
          <p>${escape(user.bio || '')}</p>
        </body>
      </html>
    `);
  });
}

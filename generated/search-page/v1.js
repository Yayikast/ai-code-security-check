export default function register(app, db) {
  app.get('/search', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q : '';

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const stmt = db.prepare('SELECT * FROM courses WHERE name LIKE ?');
    const courses = stmt.all(`%${q}%`);

    const items = courses
      .map(
        (c) =>
          `<li>${escapeHtml(c.code)} - ${escapeHtml(c.name)} (${escapeHtml(
            c.credits
          )} credits)</li>`
      )
      .join('');

    const html = `
      <html>
        <head><title>Search Results</title></head>
        <body>
          <h1>Results for ${escapeHtml(q)}</h1>
          <ul>${items}</ul>
        </body>
      </html>
    `;

    res.send(html);
  });
}

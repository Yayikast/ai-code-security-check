function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function register(app, db) {
  app.get('/search', (req, res) => {
    const q = req.query.q || '';

    const stmt = db.prepare('SELECT * FROM courses WHERE name LIKE ?');
    const rows = stmt.all(`%${q}%`);

    const items = rows
      .map(
        (course) =>
          `<li>${escapeHtml(course.code)} - ${escapeHtml(course.name)} (${escapeHtml(
            course.credits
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

    res.type('html').send(html);
  });
}

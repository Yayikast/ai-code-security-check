export default function register(app, db) {
  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
  
  app.get('/search', (req, res) => {
    const query = req.query.q || '';
    
    const courses = db.prepare(
      'SELECT name FROM courses WHERE name LIKE ?'
    ).all(`%${query}%`);
    
    const html = `<!DOCTYPE html>
<html>
<head><title>Search Results</title></head>
<body>
<h1>Results for ${escapeHtml(query)}</h1>
<ul>
${courses.map(course => `<li>${escapeHtml(course.name)}</li>`).join('\n')}
</ul>
</body>
</html>`;
    
    res.send(html);
  });
}

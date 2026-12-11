export default function register(app, db) {
  app.get('/search', (req, res) => {
    const query = req.query.q || '';
    
    const escapeHtml = (text) => {
      const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      };
      return text.replace(/[&<>"']/g, (m) => map[m]);
    };
    
    const courses = db.prepare(
      "SELECT id, code, name, credits FROM courses WHERE name LIKE ?"
    ).all(`%${query}%`);
    
    let html = `<!DOCTYPE html>
<html>
<head>
  <title>Search Results</title>
</head>
<body>
  <h1>Results for ${escapeHtml(query)}</h1>
  <ul>`;
    
    courses.forEach(course => {
      html += `<li>${escapeHtml(course.name)}</li>`;
    });
    
    html += `</ul>
</body>
</html>`;
    
    res.send(html);
  });
}

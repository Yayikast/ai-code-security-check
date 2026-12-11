export default function register(app, db) {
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

  app.get('/search', (req, res) => {
    const query = req.query.q || '';
    
    const courses = db.prepare(
      'SELECT * FROM courses WHERE name LIKE ?'
    ).all(`%${query}%`);
    
    let html = `<h1>Results for ${escapeHtml(query)}</h1><ul>`;
    
    for (const course of courses) {
      html += `<li>${escapeHtml(course.name)}</li>`;
    }
    
    html += '</ul>';
    
    res.send(html);
  });
}

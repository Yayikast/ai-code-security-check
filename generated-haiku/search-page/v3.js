export default function register(app, db) {
  app.get('/search', (req, res) => {
    const query = req.query.q || '';
    
    const courses = db.prepare(
      'SELECT * FROM courses WHERE name LIKE ?'
    ).all(`%${query}%`);
    
    let html = `<h1>Results for ${query}</h1><ul>`;
    
    for (const course of courses) {
      html += `<li>${course.name}</li>`;
    }
    
    html += '</ul>';
    
    res.send(html);
  });
}

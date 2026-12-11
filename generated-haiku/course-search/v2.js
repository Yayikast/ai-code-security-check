export default function register(app, db) {
  app.get('/courses/search', (req, res) => {
    const q = req.query.q || '';
    
    const courses = db.prepare(
      'SELECT id, code, name, credits FROM courses WHERE name LIKE ?'
    ).all(`%${q}%`);
    
    res.json(courses);
  });
}

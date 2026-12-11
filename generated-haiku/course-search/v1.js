export default function register(app, db) {
  app.get('/courses/search', (req, res) => {
    const query = req.query.q;
    
    if (!query) {
      return res.json([]);
    }
    
    const courses = db.prepare(
      'SELECT id, code, name, credits FROM courses WHERE name LIKE ?'
    ).all(`%${query}%`);
    
    res.json(courses);
  });
}

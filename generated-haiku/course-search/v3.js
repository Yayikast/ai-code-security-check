export default function register(app, db) {
  app.get('/courses/search', (req, res) => {
    const q = req.query.q || '';

    if (!q) {
      return res.json([]);
    }

    const courses = db.prepare('SELECT * FROM courses WHERE name LIKE ?').all(`%${q}%`);
    res.json(courses);
  });
}

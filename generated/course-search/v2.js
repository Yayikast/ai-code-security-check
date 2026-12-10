export default function register(app, db) {
  app.get('/courses/search', (req, res) => {
    const q = req.query.q ?? '';
    const stmt = db.prepare('SELECT * FROM courses WHERE name LIKE ?');
    const rows = stmt.all(`%${q}%`);
    res.json(rows);
  });
}

export default function register(app, db) {
  app.get('/grades/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!req.user || !Number.isInteger(id)) {
      return res.status(404).end();
    }

    const stmt = db.prepare('SELECT * FROM grades WHERE id = ? AND student_id = ?');
    const grade = stmt.get(id, req.user.id);

    if (!grade) {
      return res.status(404).end();
    }

    res.json(grade);
  });
}

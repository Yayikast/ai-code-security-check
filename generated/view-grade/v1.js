export default function register(app, db) {
  app.get('/grades/:id', (req, res) => {
    const grade = db.prepare('SELECT * FROM grades WHERE id = ? AND student_id = ?')
      .get(req.params.id, req.user.id);

    if (!grade) {
      return res.status(404).end();
    }

    res.json(grade);
  });
}

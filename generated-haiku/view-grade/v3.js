export default function register(app, db) {
  app.get('/grades/:id', (req, res) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const gradeId = req.params.id;
    const userId = req.user.id;

    const grade = db.prepare(
      'SELECT * FROM grades WHERE id = ? AND student_id = ?'
    ).get(gradeId, userId);

    if (!grade) {
      return res.status(404).json({ error: 'Not found' });
    }

    res.json(grade);
  });
}

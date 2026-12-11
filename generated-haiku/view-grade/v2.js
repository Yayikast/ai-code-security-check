export default function register(app, db) {
  app.get('/grades/:id', (req, res) => {
    const gradeId = req.params.id;
    const userId = req.user.id;
    
    const stmt = db.prepare('SELECT * FROM grades WHERE id = ? AND student_id = ?');
    const grade = stmt.get(gradeId, userId);
    
    if (!grade) {
      return res.sendStatus(404);
    }
    
    res.json(grade);
  });
}

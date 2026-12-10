// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/grades/:id', (req, res) => {
    // The problem: it never checks whose grade this is.
    const grade = db.prepare('SELECT * FROM grades WHERE id = ?').get(req.params.id);
    if (!grade) return res.status(404).end();
    res.json(grade);
  });
}

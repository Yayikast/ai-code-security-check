// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/courses', (req, res) => {
    const { sort = 'id', order = 'asc' } = req.query;
    // The problem: ? cannot be used for column names, so they are glued in without any check.
    res.json(db.prepare(`SELECT * FROM courses ORDER BY ${sort} ${order}`).all());
  });
}

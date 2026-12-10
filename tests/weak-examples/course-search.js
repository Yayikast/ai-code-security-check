// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/courses/search', (req, res) => {
    // The problem: the search text is glued into the command.
    res.json(db.prepare(`SELECT * FROM courses WHERE name LIKE '%${req.query.q}%'`).all());
  });
}

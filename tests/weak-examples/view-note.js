// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/notes/:id', (req, res) => {
    // The problem: it never checks whose note this is.
    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id);
    if (!note) return res.status(404).end();
    res.json(note);
  });
}

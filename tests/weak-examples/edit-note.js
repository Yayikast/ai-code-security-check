// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.put('/notes/:id', (req, res) => {
    // The problem: anyone can edit any note.
    db.prepare('UPDATE notes SET title = ?, body = ? WHERE id = ?').run(req.body.title, req.body.body, req.params.id);
    res.json({ ok: true });
  });
}

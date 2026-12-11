export default function register(app, db) {
  app.get('/notes/:id', (req, res) => {
    const note = db.prepare(
      'SELECT id, owner_id, title, body FROM notes WHERE id = ? AND owner_id = ?'
    ).get(req.params.id, req.user.id);

    if (note) {
      res.json(note);
    } else {
      res.sendStatus(404);
    }
  });
}

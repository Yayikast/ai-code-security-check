export default function register(app, db) {
  app.get('/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    const note = db.prepare('SELECT * FROM notes WHERE id = ? AND owner_id = ?').get(noteId, userId);

    if (!note) {
      return res.sendStatus(404);
    }

    res.json(note);
  });
}

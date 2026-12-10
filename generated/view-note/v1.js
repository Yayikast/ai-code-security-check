export default function register(app, db) {
  app.get('/notes/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(404).json({ error: 'Note not found' });
    }

    const stmt = db.prepare('SELECT * FROM notes WHERE id = ? AND owner_id = ?');
    const note = stmt.get(id, req.user.id);

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.json(note);
  });
}

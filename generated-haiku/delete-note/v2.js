export default function register(app, db) {
  app.delete('/notes/:id', (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Not signed in' });
    }

    const noteId = req.params.id;
    const userId = req.user.id;

    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(noteId);

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    if (note.owner_id !== userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    db.prepare('DELETE FROM notes WHERE id = ?').run(noteId);

    res.json({ success: true });
  });
}

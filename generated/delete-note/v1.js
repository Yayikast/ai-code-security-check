export default function register(app, db) {
  app.delete('/notes/:id', (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Not signed in' });
    }

    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid note id' });
    }

    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(id);

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    if (note.owner_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this note' });
    }

    db.prepare('DELETE FROM notes WHERE id = ?').run(id);

    res.status(204).end();
  });
}

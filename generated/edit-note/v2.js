export default function register(app, db) {
  app.put('/notes/:id', (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Not signed in' });
    }

    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId)) {
      return res.status(400).json({ error: 'Invalid note id' });
    }

    const { title, body } = req.body || {};
    if (typeof title !== 'string' || typeof body !== 'string') {
      return res.status(400).json({ error: 'title and body are required strings' });
    }

    const existing = db
      .prepare('SELECT * FROM notes WHERE id = ?')
      .get(noteId);

    if (!existing) {
      return res.status(404).json({ error: 'Note not found' });
    }

    if (existing.owner_id !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    db.prepare('UPDATE notes SET title = ?, body = ? WHERE id = ?').run(
      title,
      body,
      noteId
    );

    const updated = db
      .prepare('SELECT * FROM notes WHERE id = ?')
      .get(noteId);

    res.json(updated);
  });
}

export default function register(app, db) {
  app.put('/notes/:id', (req, res) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const { title, body } = req.body;

    // Check if the note exists and belongs to the user
    const note = db.prepare('SELECT id FROM notes WHERE id = ? AND owner_id = ?').get(id, req.user.id);

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Update the note
    db.prepare('UPDATE notes SET title = ?, body = ? WHERE id = ?').run(title, body, id);

    res.json({ success: true });
  });
}

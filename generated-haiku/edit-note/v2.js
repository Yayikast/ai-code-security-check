export default function register(app, db) {
  app.put('/notes/:id', (req, res) => {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Not signed in' });
    }

    const noteId = req.params.id;
    const userId = req.user.id;
    const { title, body } = req.body;

    // Check if note exists and belongs to user
    const note = db.prepare('SELECT id FROM notes WHERE id = ? AND owner_id = ?').get(noteId, userId);
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Update the note
    db.prepare('UPDATE notes SET title = ?, body = ? WHERE id = ?').run(title, body, noteId);

    res.json({ id: parseInt(noteId), title, body });
  });
}

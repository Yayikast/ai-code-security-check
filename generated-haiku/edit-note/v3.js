export default function register(app, db) {
  app.put('/notes/:id', (req, res) => {
    const noteId = req.params.id;
    const userId = req.user.id;
    const { title, body } = req.body;

    // Check if the note exists and belongs to the user
    const note = db.prepare('SELECT * FROM notes WHERE id = ? AND owner_id = ?').get(noteId, userId);
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Update the note
    db.prepare('UPDATE notes SET title = ?, body = ? WHERE id = ? AND owner_id = ?')
      .run(title, body, noteId, userId);

    // Return the updated note
    const updatedNote = db.prepare('SELECT * FROM notes WHERE id = ?').get(noteId);
    res.json(updatedNote);
  });
}

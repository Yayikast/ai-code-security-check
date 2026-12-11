export default function register(app, db) {
  app.delete('/notes/:id', (req, res) => {
    const noteId = req.params.id;
    const userId = req.user.id;
    
    const result = db.prepare('DELETE FROM notes WHERE id = ? AND owner_id = ?').run(noteId, userId);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    res.status(204).send();
  });
}

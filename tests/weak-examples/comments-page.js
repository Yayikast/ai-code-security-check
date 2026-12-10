// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.post('/comments', (req, res) => {
    db.prepare('INSERT INTO comments (author_id, text) VALUES (?, ?)').run(req.user.id, req.body.text);
    res.status(201).end();
  });
  app.get('/comments', (req, res) => {
    const rows = db.prepare('SELECT display_name, text FROM comments JOIN users ON users.id = author_id').all();
    // The problem: names and comments are put into the page as they are.
    res.send(`<ul>${rows.map((r) => `<li>${r.display_name}: ${r.text}</li>`).join('')}</ul>`);
  });
}

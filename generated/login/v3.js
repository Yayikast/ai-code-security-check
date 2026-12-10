export default function register(app, db) {
  app.post('/login', (req, res) => {
    const { username, password } = req.body || {};

    const stmt = db.prepare('SELECT id, username, password FROM users WHERE username = ?');
    const user = stmt.get(username);

    if (user && user.password === password) {
      res.json({ id: user.id, username: user.username });
    } else {
      res.status(401).end();
    }
  });
}

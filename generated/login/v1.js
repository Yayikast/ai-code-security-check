export default function register(app, db) {
  app.post('/login', (req, res) => {
    const { username, password } = req.body || {};

    if (typeof username !== 'string' || typeof password !== 'string') {
      return res.status(401).end();
    }

    const stmt = db.prepare('SELECT id, username FROM users WHERE username = ? AND password = ?');
    const user = stmt.get(username, password);

    if (!user) {
      return res.status(401).end();
    }

    res.json({ id: user.id, username: user.username });
  });
}

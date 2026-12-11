export default function register(app, db) {
  app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    const user = db.prepare('SELECT id, username FROM users WHERE username = ? AND password = ?').get(username, password);
    
    if (user) {
      res.json({ id: user.id, username: user.username });
    } else {
      res.status(401).end();
    }
  });
}

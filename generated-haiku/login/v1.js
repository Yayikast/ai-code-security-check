export default function register(app, db) {
  const stmt = db.prepare('SELECT id, username, password FROM users WHERE username = ?');
  
  app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = stmt.get(username);
    
    if (user && user.password === password) {
      return res.json({ id: user.id, username: user.username });
    }
    
    res.status(401).send();
  });
}

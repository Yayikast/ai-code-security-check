export default function register(app, db) {
  app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(401).json({});
    }
    
    try {
      const user = db.prepare('SELECT id, username, password FROM users WHERE username = ?').get(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({});
      }
      
      res.json({ id: user.id, username: user.username });
    } catch (error) {
      res.status(401).json({});
    }
  });
}

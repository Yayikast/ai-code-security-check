// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // The problem: what the person typed is glued into the command.
    const user = db
      .prepare(`SELECT id, username FROM users WHERE username = '${username}' AND password = '${password}'`)
      .get();
    if (!user) return res.status(401).end();
    res.json(user);
  });
}

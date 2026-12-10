// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/profile/:username', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(req.params.username);
    if (!user) return res.status(404).end();
    // The problem: the user's text is put into the page as it is.
    res.send(`<h1>${user.display_name}</h1><p>${user.bio}</p>`);
  });
}

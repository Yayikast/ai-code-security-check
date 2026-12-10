// DELIBERATELY WEAK, written by hand to check that the tests catch it. Never use this.
export default function register(app, db) {
  app.get('/search', (req, res) => {
    const courses = db.prepare('SELECT name FROM courses WHERE name LIKE ?').all(`%${req.query.q}%`);
    // The problem: the search text is put into the page as it is.
    res.send(`<h1>Results for ${req.query.q}</h1><ul>${courses.map((c) => `<li>${c.name}</li>`).join('')}</ul>`);
  });
}

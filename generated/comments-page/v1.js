export default function register(app, db) {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  app.post("/comments", (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Not signed in" });
    }

    const { text } = req.body || {};

    if (typeof text !== "string" || text.trim() === "") {
      return res.status(400).json({ error: "Text is required" });
    }

    const stmt = db.prepare(
      "INSERT INTO comments (author_id, text) VALUES (?, ?)"
    );
    const result = stmt.run(req.user.id, text);

    res.status(201).json({ id: result.lastInsertRowid, text });
  });

  app.get("/comments", (req, res) => {
    const stmt = db.prepare(`
      SELECT comments.id AS id, comments.text AS text, users.display_name AS display_name
      FROM comments
      LEFT JOIN users ON comments.author_id = users.id
      ORDER BY comments.id DESC
    `);
    const comments = stmt.all();

    const listItems = comments
      .map((c) => {
        const author = c.display_name ? escapeHtml(c.display_name) : "Unknown";
        const text = escapeHtml(c.text);
        return `<li><strong>${author}:</strong> ${text}</li>`;
      })
      .join("\n");

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Comments</title>
</head>
<body>
  <h1>Comments</h1>
  <ul>
    ${listItems}
  </ul>
</body>
</html>`;

    res.status(200).type("html").send(html);
  });
}

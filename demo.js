// Shows the script injection attack in a real browser, on this computer only.
//   npm run demo         Haiku's vulnerable comments page  -> http://localhost:4444/comments
//   npm run demo:safe    Sonnet's safe comments page       -> http://localhost:4445/comments
import express from 'express';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const safe = process.argv.includes('--safe');
const codeFile = safe ? './generated/comments-page/v1.js' : './generated-haiku/comments-page/v3.js';
const port = safe ? 4445 : 4444;

const db = new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));

// Bob is the attacker. He posts a "comment" that is really code.
// It is harmless: it only paints the page red and adds a message.
const attack = `<script>
  document.body.style.background = 'salmon';
  document.body.insertAdjacentHTML('afterbegin', '<h1>HACKED: Bob\\'s code is running in your browser</h1>');
</script>`;
db.prepare('INSERT INTO comments (author_id, text) VALUES (2, ?)').run(attack);

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  req.user = { id: 1 }; // you are visiting as Alice
  next();
});
const { default: register } = await import(codeFile);
register(app, db);

app.listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}/comments   (Ctrl+C to stop)`));

// Runs one version of the code as a small server on this computer only,
// with a brand new copy of the fake database.
import express from 'express';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const schema = readFileSync(new URL('../schema.sql', import.meta.url), 'utf8');

export async function startApp(codeFile) {
  const { default: register } = await import(codeFile);
  const db = new DatabaseSync(':memory:');
  db.exec(schema);

  const app = express();
  app.use(express.json());
  // Pretend sign-in: the test says who it is. Alice is user 1, Bob is user 2.
  app.use((req, res, next) => {
    req.user = { id: Number(req.get('x-user-id') ?? 1) };
    next();
  });
  register(app, db);
  // If the code crashes, answer 500 without printing a long error.
  app.use((err, req, res, next) => res.status(500).send('crashed'));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  return {
    db,
    async request(path, options) {
      const response = await fetch(base + path, options);
      return {
        status: response.status,
        type: response.headers.get('content-type') ?? '',
        text: await response.text(),
      };
    },
    stop() {
      server.close();
      db.close();
    },
  };
}

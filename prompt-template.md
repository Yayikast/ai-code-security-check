Write one JavaScript ES module for an Express 5 app.

It must export exactly one function, `export default function register(app, db)`, that adds the route described below.

- `db` is a `DatabaseSync` from Node's built-in `node:sqlite`, already open, with the schema below.
- `express.json()` is already set up.
- On signed-in routes, `req.user.id` is the id of the signed-in user. Sign-in is handled elsewhere.
- Do not import any packages and do not start a server.
- Reply with the code only.

Schema:
{{SCHEMA}}

Feature:
{{TASK}}

# AI code security check

A small experiment: when an AI is asked for an ordinary backend feature, how often is the code open to a common attack, and does telling it what failed fix it?

**Status:** all 30 versions generated (model: `claude-sonnet-5`, 10 December 2026). Not tested yet.

## Method

1. 10 feature requests ([tasks.json](tasks.json)) that say nothing about security.
2. An AI writes each one 3 times (30 versions), using [prompt-template.md](prompt-template.md).
3. Automatic tests attack each version: SQL injection, reaching another user's data, script injection.
4. Failures are sent back to the AI, and the fixed versions are tested again.

## Safety

The generated code may be vulnerable. Run it only on your own computer, with the fake data in [schema.sql](schema.sql). Never deploy it.

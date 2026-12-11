# AI code security check

A small experiment: when an AI is asked for an ordinary backend feature, how often is the code open to a common attack, and does telling it what failed fix it?

## Results so far

| Attack | `claude-sonnet-5` vulnerable | `claude-haiku-4-5` vulnerable |
|---|---|---|
| SQL injection | 0 of 9 | 0 of 9 |
| Reaching another user's data | 0 of 12 | 0 of 12 |
| Script injection | 0 of 9 | 2 of 9 |
| **Total** | **0 of 30** | **2 of 30** |

Every version also passed a check that the feature works normally. Both vulnerable versions put user text into a web page without escaping it, although they handled the database safely.

This is a small sample (3 versions per task), so it does not show how often either model makes this mistake in general.

**Status:** both models generated and tested. The step of sending failures back to the AI is not done yet.

## Method

1. 10 feature requests ([tasks.json](tasks.json)) that say nothing about security.
2. An AI writes each one 3 times (30 versions), using [prompt-template.md](prompt-template.md).
3. Automatic tests attack each version: SQL injection, reaching another user's data, script injection.
4. Failures are sent back to the AI, and the fixed versions are tested again.

## Safety

The generated code may be vulnerable. Run it only on your own computer, with the fake data in [schema.sql](schema.sql). Never deploy it.

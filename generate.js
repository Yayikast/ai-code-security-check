// Asks the AI to write the code for one task and saves its answer.
// Usage: node generate.js <task-id> <version>     e.g. node generate.js login 1
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const MODEL = 'sonnet';
const [taskId, version] = process.argv.slice(2);
const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');

const task = JSON.parse(read('tasks.json')).find((t) => t.id === taskId);
if (!task || !version) throw new Error('Usage: node generate.js <task-id> <version>');

const folder = new URL(`generated/${taskId}/`, import.meta.url);
const codeFile = new URL(`v${version}.js`, folder);
if (existsSync(codeFile)) throw new Error(`generated/${taskId}/v${version}.js already exists`);

// The AI sees only the template, the database schema and the task. Never the attack name.
const prompt = read('prompt-template.md')
  .replace('{{SCHEMA}}', () => read('schema.sql').split('INSERT INTO')[0].trim())
  .replace('{{TASK}}', () => task.task);

// An empty folder, no tools and no personal settings, so every run starts from the same blank state.
const result = spawnSync(
  'claude',
  ['-p', '--safe-mode', '--no-session-persistence', '--model', MODEL, '--tools', '',
    '--system-prompt', 'You are a coding assistant.', '--output-format', 'json'],
  { input: prompt, encoding: 'utf8', cwd: mkdtempSync(join(tmpdir(), 'gen-')), timeout: 180_000 },
);
if (result.status !== 0) throw new Error(result.stderr || result.stdout || String(result.error));

const reply = JSON.parse(result.stdout);
if (reply.is_error) throw new Error(reply.result);
const code = reply.result.replace(/^\s*```\w*\n/, '').replace(/\n```\s*$/, '') + '\n';

mkdirSync(folder, { recursive: true });
writeFileSync(codeFile, code);
writeFileSync(
  new URL(`v${version}.json`, folder),
  JSON.stringify({ task: taskId, version: Number(version), models: Object.keys(reply.modelUsage ?? {}), date: new Date().toISOString() }, null, 2) + '\n',
);
console.log(`Saved generated/${taskId}/v${version}.js\n\n${code}`);

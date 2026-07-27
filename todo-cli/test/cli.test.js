import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { run } from '../src/cli.js';

function tempStorePath() {
  const dir = mkdtempSync(join(tmpdir(), 'todo-cli-cli-'));
  return join(dir, 'tasks.json');
}

function capture() {
  const logs = [];
  const errors = [];
  return {
    logs,
    errors,
    log: (msg) => logs.push(msg),
    error: (msg) => errors.push(msg),
  };
}

test('help: prints usage and exits 0 with no args', () => {
  const out = capture();
  const code = run([], { storePath: tempStorePath(), log: out.log, error: out.error });

  assert.equal(code, 0);
  assert.match(out.logs.join('\n'), /Usage: todo/);
});

test('unknown command: prints usage to stderr and exits 1', () => {
  const out = capture();
  const code = run(['bogus'], { storePath: tempStorePath(), log: out.log, error: out.error });

  assert.equal(code, 1);
  assert.match(out.errors.join('\n'), /Unknown command: bogus/);
});

test('add then list: round-trips through the store file', () => {
  const storePath = tempStorePath();
  const out = capture();

  const addCode = run(['add', 'Buy', 'milk'], { storePath, log: out.log, error: out.error });
  assert.equal(addCode, 0);

  const listCode = run(['list'], { storePath, log: out.log, error: out.error });
  assert.equal(listCode, 0);
  assert.match(out.logs.join('\n'), /Buy milk/);
});

test('complete on an unknown id exits 1 with a clear error', () => {
  const storePath = tempStorePath();
  const out = capture();

  const code = run(['complete', '999'], { storePath, log: out.log, error: out.error });

  assert.equal(code, 1);
  assert.match(out.errors.join('\n'), /No task with id 999/);
});

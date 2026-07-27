import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadTasks, saveTasks } from '../src/store.js';

function tempStorePath() {
  const dir = mkdtempSync(join(tmpdir(), 'todo-cli-store-'));
  return join(dir, 'tasks.json');
}

test('loadTasks returns [] when the file does not exist', () => {
  const storePath = tempStorePath();
  assert.deepEqual(loadTasks(storePath), []);
});

test('saveTasks then loadTasks round-trips the data', () => {
  const storePath = tempStorePath();
  const tasks = [{ id: 1, text: 'Buy milk', done: false, createdAt: '2026-01-01T00:00:00.000Z' }];

  saveTasks(tasks, storePath);

  assert.deepEqual(loadTasks(storePath), tasks);
});

test('loadTasks throws a descriptive error on corrupt JSON', () => {
  const storePath = tempStorePath();
  writeFileSync(storePath, '{not valid json', 'utf8');

  assert.throws(() => loadTasks(storePath), /Could not read task file/);
});

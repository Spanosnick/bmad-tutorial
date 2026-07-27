import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/commands/add.js';
import { list } from '../src/commands/list.js';
import { complete } from '../src/commands/complete.js';
import { del } from '../src/commands/delete.js';

test('add: appends a task with an incrementing id', () => {
  const result = add([{ id: 1, text: 'first', done: false, createdAt: 'x' }], 'second');

  assert.equal(result.ok, true);
  assert.equal(result.tasks.length, 2);
  assert.equal(result.tasks[1].id, 2);
  assert.equal(result.tasks[1].text, 'second');
  assert.equal(result.tasks[1].done, false);
});

test('add: rejects empty text', () => {
  const result = add([], '   ');

  assert.equal(result.ok, false);
  assert.equal(result.tasks.length, 0);
});

test('list: reports empty when there are no tasks', () => {
  const result = list([]);

  assert.equal(result.empty, true);
  assert.deepEqual(result.items, []);
});

test('list: returns all tasks unchanged', () => {
  const tasks = [{ id: 1, text: 'a', done: false, createdAt: 'x' }];
  const result = list(tasks);

  assert.equal(result.empty, false);
  assert.deepEqual(result.items, tasks);
});

test('complete: marks a known task done', () => {
  const tasks = [{ id: 1, text: 'a', done: false, createdAt: 'x' }];
  const result = complete(tasks, '1');

  assert.equal(result.ok, true);
  assert.equal(result.tasks[0].done, true);
});

test('complete: is idempotent on an already-done task', () => {
  const tasks = [{ id: 1, text: 'a', done: true, createdAt: 'x' }];
  const result = complete(tasks, '1');

  assert.equal(result.ok, true);
  assert.equal(result.tasks[0].done, true);
});

test('complete: errors on an unknown id', () => {
  const result = complete([], '99');

  assert.equal(result.ok, false);
  assert.match(result.message, /No task with id 99/);
});

test('delete: removes a known task and never reassigns its id', () => {
  const tasks = [
    { id: 1, text: 'a', done: false, createdAt: 'x' },
    { id: 2, text: 'b', done: false, createdAt: 'x' },
  ];
  const deleted = del(tasks, '1');

  assert.equal(deleted.ok, true);
  assert.deepEqual(deleted.tasks.map((t) => t.id), [2]);

  const added = add(deleted.tasks, 'c');
  assert.equal(added.tasks.at(-1).id, 3);
});

test('delete: errors on an unknown id', () => {
  const result = del([], '99');

  assert.equal(result.ok, false);
  assert.match(result.message, /No task with id 99/);
});

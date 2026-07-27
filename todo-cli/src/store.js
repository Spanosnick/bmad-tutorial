import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

export function defaultStorePath() {
  return join(process.cwd(), '.todo-cli', 'tasks.json');
}

export function loadTasks(storePath = defaultStorePath()) {
  if (!existsSync(storePath)) {
    return [];
  }

  const raw = readFileSync(storePath, 'utf8');

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('expected a JSON array');
    }
    return parsed;
  } catch (err) {
    throw new Error(`Could not read task file at ${storePath}: ${err.message}`);
  }
}

export function saveTasks(tasks, storePath = defaultStorePath()) {
  mkdirSync(dirname(storePath), { recursive: true });
  writeFileSync(storePath, JSON.stringify(tasks, null, 2) + '\n', 'utf8');
}

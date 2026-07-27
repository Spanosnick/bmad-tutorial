import { loadTasks, saveTasks, defaultStorePath } from './store.js';
import { add } from './commands/add.js';
import { list } from './commands/list.js';
import { complete } from './commands/complete.js';
import { del } from './commands/delete.js';

const USAGE = `Usage: todo <command> [args]

Commands:
  add <text>       Add a new task
  list             List all tasks
  complete <id>    Mark a task as done
  delete <id>      Remove a task
  help             Show this message
`;

export function run(argv, { storePath = defaultStorePath(), log = console.log, error = console.error } = {}) {
  const [command, ...rest] = argv;

  if (!command || command === 'help' || command === '--help' || command === '-h') {
    log(USAGE);
    return 0;
  }

  let tasks;
  try {
    tasks = loadTasks(storePath);
  } catch (err) {
    error(err.message);
    return 1;
  }

  let result;

  switch (command) {
    case 'add':
      result = add(tasks, rest.join(' '));
      break;
    case 'list':
      result = list(tasks);
      break;
    case 'complete':
      result = complete(tasks, rest[0]);
      break;
    case 'delete':
      result = del(tasks, rest[0]);
      break;
    default:
      error(`Unknown command: ${command}\n`);
      error(USAGE);
      return 1;
  }

  if (command === 'list') {
    if (result.empty) {
      log('No tasks yet.');
    } else {
      for (const t of result.items) {
        log(`[${t.done ? 'x' : ' '}] ${t.id}  ${t.text}`);
      }
    }
    return 0;
  }

  if (!result.ok) {
    error(result.message);
    return 1;
  }

  saveTasks(result.tasks, storePath);
  log(result.message);
  return 0;
}

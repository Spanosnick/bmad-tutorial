export function list(tasks) {
  return { tasks, ok: true, empty: tasks.length === 0, items: tasks };
}

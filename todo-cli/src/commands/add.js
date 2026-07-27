export function add(tasks, text) {
  const trimmed = (text ?? '').trim();

  if (!trimmed) {
    return { tasks, ok: false, message: 'Task text is required.' };
  }

  const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const task = {
    id: nextId,
    text: trimmed,
    done: false,
    createdAt: new Date().toISOString(),
  };

  return { tasks: [...tasks, task], ok: true, message: `Added task ${nextId}.`, task };
}

export function complete(tasks, rawId) {
  const id = Number(rawId);

  if (!Number.isInteger(id)) {
    return { tasks, ok: false, message: `Invalid task id: ${rawId}` };
  }

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return { tasks, ok: false, message: `No task with id ${id}.` };
  }

  const updated = tasks.map((t) => (t.id === id ? { ...t, done: true } : t));

  return { tasks: updated, ok: true, message: `Completed task ${id}.`, task: { ...task, done: true } };
}

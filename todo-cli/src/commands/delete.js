export function del(tasks, rawId) {
  const id = Number(rawId);

  if (!Number.isInteger(id)) {
    return { tasks, ok: false, message: `Invalid task id: ${rawId}` };
  }

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return { tasks, ok: false, message: `No task with id ${id}.` };
  }

  const updated = tasks.filter((t) => t.id !== id);

  return { tasks: updated, ok: true, message: `Deleted task ${id}.` };
}

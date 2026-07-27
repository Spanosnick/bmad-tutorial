---
title: Todo CLI - Architecture
status: draft
created: 2026-07-27
updated: 2026-07-27
source: prd.md
---

# Architecture: Todo CLI

## Purpose

The "spine" that keeps the stories in `epics-and-stories.md` consistent with each other:
module layout, data shape, invariants, and testing approach. Scaled to a quick spine, not a
full architecture doc, per the size of the product (see `brief.md`).

## Module Layout

```
todo-cli/
  bin/
    todo.js          # executable entry point, shebang, calls src/cli.js
  src/
    cli.js            # arg parsing (util.parseArgs) + subcommand dispatch
    store.js           # load/save the JSON task file
    commands/
      add.js
      list.js
      complete.js
      delete.js
  test/
    store.test.js
    commands.test.js
    cli.test.js
  package.json
```

- **`bin/todo.js`** — thin executable shim; the only file with a shebang line. Delegates
  immediately to `src/cli.js`.
- **`src/cli.js`** — parses `process.argv`, resolves the subcommand, calls the matching
  `commands/*.js` function, and is the single place that formats output / sets exit codes. No
  command module talks to stdout directly (see Invariants) — this is what keeps `commands/*`
  independently unit-testable.
- **`src/store.js`** — the only module that touches the filesystem. Exposes `loadTasks()` and
  `saveTasks(tasks)`. Owns the storage path resolution and JSON parse-error handling (FR5,
  NFR4).
- **`src/commands/*.js`** — one pure-ish function per subcommand: `(tasks, args) => { tasks,
  result }`. Takes the current task list and parsed args, returns the updated task list plus a
  result object describing what happened (for `cli.js` to render and for tests to assert on
  directly, without parsing printed output).

## Data Shape

```json
{
  "id": 1,
  "text": "Buy milk",
  "done": false,
  "createdAt": "2026-07-27T12:00:00.000Z"
}
```

Stored file: `./.todo-cli/tasks.json`, a JSON array of task objects as above. Directory is
created on first write if missing (FR5).

## Invariants

1. **Commands never touch stdout or the filesystem directly.** Only `cli.js` prints; only
   `store.js` reads/writes files. This keeps `commands/*` and `store.js` each testable in
   isolation without capturing process output or mocking fs.
2. **IDs are assigned by `store.js`/`add.js` as `max(existing ids, 0) + 1`** — never reused
   after delete, so a deleted ID is never silently reassigned to a new task.
3. **Every command that fails (unknown ID, empty text) returns a result with `ok: false` and a
   human-readable `message`; `cli.js` maps `ok: false` to exit code 1.** No command throws for
   expected error conditions — throwing is reserved for genuinely unexpected states (e.g.
   corrupt JSON file, per NFR4).
4. **No runtime dependencies.** Argument parsing uses Node's built-in `util.parseArgs`; tests
   use the built-in `node:test` + `node:assert` — matching NFR1/NFR3.

## Error Handling Convention

- Expected, user-facing failures (bad/missing arg, unknown ID) -> returned as
  `{ ok: false, message }` from the command, printed to stderr by `cli.js`, exit code 1.
- Unexpected failures (corrupt task file JSON) -> `store.js` throws a descriptive `Error`;
  `cli.js` catches at the top level, prints the message to stderr, exit code 1. This keeps
  `cli.js` as the single try/catch boundary (no scattered error handling).

## Test Strategy

- `store.test.js` — load/save round-trip, missing file -> empty list, corrupt file -> throws.
- `commands.test.js` — each command function against an in-memory task array (no fs
  involved), covering the happy path and the documented error path from `prd.md`.
- `cli.test.js` — thin smoke test that `cli.js` dispatches to the right command and maps
  `ok: false` to a non-zero exit code, using a temp directory for the store path so tests
  don't touch the real `.todo-cli/`.
- Run via `node --test`, wired to `npm test` in `package.json` (NFR3).

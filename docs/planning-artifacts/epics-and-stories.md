---
title: Todo CLI - Epics and Stories
status: draft
created: 2026-07-27
updated: 2026-07-27
source: prd.md, architecture.md
---

# Epics and Stories: Todo CLI

## Epic 1: Todo CLI MVP

Deliver the full add/list/complete/delete workflow described in `prd.md`, structured per
`architecture.md`.

### Story 1.1 — Project scaffold + storage module

**As a** developer, **I want** a `todo-cli` package with a working storage module, **so that**
later stories have a persistence layer to build commands on.

- `package.json` with `"type": "module"`, `bin` entry (`todo`), `test` script.
- `src/store.js`: `loadTasks()` (missing file -> `[]`, corrupt JSON -> throws descriptive
  error) and `saveTasks(tasks)` (creates `./.todo-cli/` if missing).
- `test/store.test.js` covering load/save round-trip, missing file, corrupt file.

### Story 1.2 — Add task command

**As a** user, **I want** `todo add <text>`, **so that** I can record a new task.

- `src/commands/add.js`: rejects empty/whitespace text (`ok: false`), otherwise assigns
  `id = max(existing) + 1`, `done: false`, `createdAt` timestamp, appends to the list.
- Unit tests for both paths.

### Story 1.3 — List tasks command

**As a** user, **I want** `todo list`, **so that** I can see all my tasks and their status.

- `src/commands/list.js`: returns tasks as-is for `cli.js` to render; empty list -> result
  flag so `cli.js` can print a "no tasks" message.
- Unit test for empty and non-empty lists.

### Story 1.4 — Complete task command

**As a** user, **I want** `todo complete <id>`, **so that** I can mark a task done.

- `src/commands/complete.js`: unknown id -> `ok: false`; known id -> sets `done: true`
  (idempotent if already done).
- Unit tests for unknown id, not-yet-done id, already-done id.

### Story 1.5 — Delete task command

**As a** user, **I want** `todo delete <id>`, **so that** I can remove a task I no longer
need.

- `src/commands/delete.js`: unknown id -> `ok: false`; known id -> removes it from the list.
  Deleted IDs are never reused (architecture invariant #2).
- Unit tests for unknown id and known id.

### Story 1.6 — CLI entry point + help text

**As a** user, **I want** a `todo` command with clear help, **so that** I can discover and use
the subcommands.

- `bin/todo.js` shim -> `src/cli.js`.
- `src/cli.js`: `util.parseArgs`-based dispatch to the four commands; no subcommand or
  `--help` prints usage; unknown subcommand prints error + usage, exit 1; `ok: false` results
  from any command print to stderr and exit 1.
- `test/cli.test.js` smoke-tests dispatch and exit-code mapping against a temp store path.

### Story 1.7 — End-to-end pass + README usage docs

**As a** learner reading this repo, **I want** the full command set demoed and documented,
**so that** the artifact chain (brief -> PRD -> architecture -> stories -> code) is easy to
verify.

- Manual run through the golden path (add -> list -> complete -> list -> delete -> list) plus
  the unknown-id error case, confirmed against `prd.md` FR1-FR7.
- `README.md` updated with install/usage instructions for `todo-cli`.
- `node --test` green across all suites.

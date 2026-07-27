---
title: Todo CLI - PRD
status: draft
created: 2026-07-27
updated: 2026-07-27
source: brief.md
---

# PRD: Todo CLI

## Overview

Derived from [`brief.md`](./brief.md). Todo CLI is a single-user, offline, terminal-based
todo list manager with four operations (add, list, complete, delete) backed by a local JSON
file.

## Functional Requirements

| ID | Requirement | Notes |
|----|-------------|-------|
| FR1 | `todo add <text>` creates a new task with the given text, status "not done", a unique numeric ID, and a creation timestamp. | Text is required; empty/whitespace-only text is rejected with an error. |
| FR2 | `todo list` prints all tasks with their ID, status marker, and text. | If there are no tasks, prints a friendly "no tasks" message instead of an empty table. |
| FR3 | `todo complete <id>` marks the task with the given ID as done. | Unknown ID -> clear error, exit code 1. Already-complete task -> succeeds idempotently. |
| FR4 | `todo delete <id>` removes the task with the given ID. | Unknown ID -> clear error, exit code 1. |
| FR5 | Task data persists to a JSON file on disk and is reloaded on every invocation (no long-running process). | File location: `./.todo-cli/tasks.json` relative to the current working directory, created on first write if missing. |
| FR6 | Running `todo` with no subcommand, or `todo --help`, prints usage help listing all subcommands. | |
| FR7 | Running an unknown subcommand prints an error and usage help, exits non-zero. | |

## Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR1 | Zero runtime npm dependencies — Node.js standard library only (`util.parseArgs`, `node:fs`, `node:path`). |
| NFR2 | Single user, fully offline — no network calls. |
| NFR3 | Automated tests cover every command's happy path and at least one error path, runnable via `node --test` with no extra tooling. |
| NFR4 | Corrupted or missing task file is handled gracefully: missing file is treated as an empty list; unreadable/corrupt JSON produces a clear error rather than a stack trace. |

## Out of Scope (v1)

Multi-user/sync, due dates/priorities/tags, editing task text, GUI, undo/history — see
`brief.md` Scope section. Any request touching these should be treated as a v2 discussion, not
silently added.

## Open Questions

- `[ASSUMPTION]` Task IDs are assigned as an incrementing integer (max existing ID + 1),
  chosen over UUIDs for readability in a CLI context where a human types the ID by hand.
- `[ASSUMPTION]` The task store lives under the current working directory
  (`./.todo-cli/tasks.json`) rather than a global home-directory location, so multiple
  practice runs in different folders don't collide. A real product would likely default to
  `~/.todo-cli/tasks.json` instead.

---
title: Todo CLI
status: draft
created: 2026-07-27
updated: 2026-07-27
---

# Product Brief: Todo CLI

## Executive Summary

Todo CLI is a tiny, dependency-free command-line todo list manager for a single user working
in a terminal. It lets someone add, list, complete, and delete tasks from one command, backed
by a plain JSON file on disk. There is no server, no account, no sync — just a fast way to
keep a running list of things to do without leaving the shell. `[ASSUMPTION]` This project
exists as a practice vehicle for walking the BMAD-METHOD workflow end to end (brief -> PRD ->
architecture -> epics/stories -> implementation), so the product itself is intentionally small
and low-risk.

## The Problem

Developers who live in the terminal often track small, short-lived todos (a chore before
switching branches, a list of files to clean up, a checklist for a release) in scratch files,
sticky notes, or a mental list that gets dropped when the terminal session ends. Full task
managers (Jira, Todoist, Things) are too heavy for this — they require leaving the terminal,
logging in, or navigating a UI for a task that takes ten seconds to think of and thirty
seconds to do. The cost of the status quo is small but constant: lost todos, context-switching
to a browser, or just not tracking the todo at all.

## The Solution

A single CLI command, `todo`, with four subcommands: `add`, `list`, `complete`, and `delete`.
Tasks persist to a JSON file in the project (or user home) directory between invocations. No
network calls, no accounts, no configuration required to get started — install and run.

## What Makes This Different

`[ASSUMPTION]` The differentiator isn't novelty — plenty of CLI todo tools exist — it's that
this one is built with zero runtime dependencies (Node.js standard library only), so it's easy
to read end-to-end in one sitting, which matters for a project whose real purpose is to be a
worked example of a full product-development workflow.

## Who This Serves

**Primary user:** a developer who wants a fast, local, terminal-native way to jot and manage a
short todo list without switching tools. Success looks like: add a task in under five seconds,
see the list at a glance, mark things done without ceremony.

**Secondary "user":** `[ASSUMPTION]` anyone reading this repo to learn how a BMAD-METHOD
project flows from idea to shipped code — the artifacts themselves are a teaching aid.

## Success Criteria

- A user can add, list, complete, and delete a task, each in a single command invocation.
- Tasks survive across separate CLI invocations (persisted to disk).
- Invalid input (e.g. completing a task ID that doesn't exist) produces a clear error and a
  non-zero exit code rather than a crash.
- The whole app has zero runtime npm dependencies and a passing test suite.

## Scope

**In (v1):**
- Add a task (text only).
- List all tasks, showing status (done/not done) and ID.
- Mark a task complete by ID.
- Delete a task by ID.
- Local JSON file persistence.

**Out (v1), explicitly deferred:**
- Multiple users / accounts / sync across machines.
- Due dates, priorities, tags, or categories.
- Editing existing task text.
- A GUI or web interface.
- Undo/history.

## Vision

`[ASSUMPTION]` If this were a real product rather than a practice project, the natural next
step after v1 would be light metadata (due dates, priorities) and maybe a `--json` output mode
for scripting — but that's explicitly out of scope here; v1 stays intentionally minimal so the
BMAD workflow stays easy to follow start to finish.

# Progress: bmad-tutorial-todo-cli

Snapshot of where this BMAD-METHOD practice project stands. Updated 2026-07-27.

## Done

| Phase | Item | Artifact |
|---|---|---|
| Setup | BMAD-METHOD v6.10.0 installed (`bmm` + `core`, Claude Code skills) | `_bmad/`, `.claude/skills/bmad-*` |
| 1-analysis | Product Brief | [`docs/planning-artifacts/brief.md`](docs/planning-artifacts/brief.md) |
| 2-planning | PRD | [`docs/planning-artifacts/prd.md`](docs/planning-artifacts/prd.md) |
| 3-solutioning | Architecture | [`docs/planning-artifacts/architecture.md`](docs/planning-artifacts/architecture.md) |
| 3-solutioning | Epics & Stories | [`docs/planning-artifacts/epics-and-stories.md`](docs/planning-artifacts/epics-and-stories.md) |
| Implementation | Todo CLI app: add/list/complete/delete, JSON persistence | [`todo-cli/`](todo-cli/) |
| Implementation | Automated tests — 16/16 passing (`node --test`) | `todo-cli/test/` |
| Implementation | Manual verification — golden path + error cases (unknown id, unknown command, empty text) | see PR #1 test plan |
| Shipping | Draft PR opened | [PR #1](https://github.com/Spanosnick/bmad-tutorial/pull/1) on branch `worktree-fancy-swimming-bee` |

## In progress

- **`bmad-check-implementation-readiness`** — validates PRD/Architecture/Epics-and-Stories are
  complete and aligned before Phase 4. Document Discovery step complete (no duplicates, no UX
  doc — expected for a CLI-only app); halted at the Continue checkpoint awaiting confirmation
  to proceed to PRD Analysis. Working file:
  `docs/planning-artifacts/implementation-readiness-report-2026-07-27.md`.

## Not started (intentionally, for now)

These were skipped when the app was hand-built directly from the epics/stories, so they're the
best remaining things to practice interactively:

- `bmad-sprint-planning` — produce a sprint status/plan
- `bmad-create-story` — pull a story from the plan (e.g. a v2 feature from the Brief's deferred
  scope: `--json` output, editing task text)
- `bmad-dev-story` — implement that story through the formal dev-agent cycle
- `bmad-code-review` — review it

## Out of scope (v1), per `brief.md`

Multi-user/sync, due dates/priorities/tags, editing task text, GUI, undo/history.

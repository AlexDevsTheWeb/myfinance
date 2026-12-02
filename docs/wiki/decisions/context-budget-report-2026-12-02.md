---
type: Report
title: "Implementation Report — Context budget and GSD removal"
description: "Trimmed the always-loaded wiki schema, rotated the log, added context-budget rules and a wiki-query skill; removed GSD from the machine."
resource: "https://github.com/AlexDevsTheWeb/myfinance/tree/docs/context-budget-sanitization"
tags: [report, process, agents, context]
created: 2026-12-02
updated: 2026-12-02
status: partially-shipped
sources: ["raw/2026-12-02-context-budget/2026-12-02-context-budget.md"]
related: ["wiki/decisions/context-budget"]
---

# Implementation Report — Context Budget and GSD Removal

## Context

The 2026-12-01 session burned 39.3M cache-read tokens across 232 requests. Analysis
showed the bundle contributed ~0.02% of that; the cost came from a long session with
a 173k median context and a 4.9k-token schema auto-injected on every request. GSD was
also installed across four agent homes and injected ~160 skill entries into the
catalog.

## Changes

**Documentation**
- `docs/AGENTS.md` — rewritten as the always-loaded core: directory map, report rules,
  frontmatter/linking conventions, workflows table, traversal protocol, new
  **Context Budget** section, guiding principles. Templates, ingestion steps and log
  format moved out.
- `docs/wiki/references/knowledge-bundle-schema.md` — new on-demand appendix with the
  four page templates, raw/GitHub ingestion, report workflow and log rotation.
- `docs/log.md` — reduced from 134 to 20 entries (120 KB → 15 KB); the rest moved to
  `docs/log/2026.md` with an archive pointer.
- `AGENTS.md` (root) — new Context Budget section, `tail -20` guidance, `wiki-query`
  skill mention.
- `docs/index.md` — page count corrected, `budget-savings-architecture` moved to
  Features, `firestore-rules-drift` moved from References to Bugs, new rows for the
  decision and reference pages.
- `.rgignore` — excludes `docs/raw/archive/`, `docs/.obsidian/`, build output.

**Machine (outside the repo)**
- Removed GSD runtime, skills, agents, commands, hooks and manifests from
  `~/.config/opencode`, `~/.opencode`, `~/.claude` and `~/.gemini/antigravity*`.
- Removed the `gsd` MCP server and GSD permissions from `~/.opencode/opencode.json`,
  GSD hooks/permissions from `~/.claude/settings*.json`, and GSD entries from six
  project settings files.
- Deleted four `.planning/` directories (babette, gstrategy-ui, personalgolfscore,
  gintel-fe) and the dangling `~/.local/bin/gsd-sdk` symlink.
- Tooling/config backup: `~/gsd-removal-backup-2026-12-02.tgz` (6 MB).

## Decisions

- Keep every wiki page and raw source; change traversal and session boundaries instead
  of deleting knowledge (see [[wiki/decisions/context-budget]]).
- Put the detailed schema in a `Reference` page rather than deleting it, so agents can
  still load it when creating a page from scratch.
- Rotate the log by year with a rolling 20-entry tail — no duplication, stays
  grep-able.
- Delete `.planning/` outright (user-approved), back up only GSD tooling/config.

## Deviations

- `docs/.obsidian/` remains tracked: it is vault configuration, not junk, and the
  four tracked files were left untouched.
- `~/.claude/projects/.../memory/gstrategy_ui_gsd_branch_drift.md` remains: it is
  project memory, not GSD tooling. It can be deleted manually if undesired.
- The report is `partially-shipped` because the branch is not merged yet.

## Verification

- `python3 docs/scripts/okf_validate.py` — 0 errors, 0 warnings (run before commit).
- `grep -ril gsd ~/.claude ~/.config/opencode ~/.opencode ~/.gemini` — no executable
  references remain.
- `ls ~/.config/opencode/skills | wc -l` — 14 (was 86; 72 GSD skills removed).
- `find ~/CODE -name .planning` — none.
- Log split: `grep -c '^## \[' docs/log.md` → 20, `docs/log/2026.md` → 114.

## Not verified / deferred

- Full `npm run build` / `npm test` were not run: the change set is documentation,
  ignore-file and skill only, with no source changes.
- The PR against `development` is not open yet.
- Effect on token usage will be measured on the next multi-feature session; the
  expected range is single-digit millions instead of 39M.

## Wiki pages touched

- Created [[wiki/decisions/context-budget]]
- Created [[wiki/references/knowledge-bundle-schema]]
- Updated `docs/AGENTS.md`, `docs/index.md`, `docs/log.md`, root `AGENTS.md`
- Created `docs/log/2026.md`, `docs/raw/2026-12-02-context-budget/2026-12-02-context-budget.md`

## Related

- [[wiki/decisions/context-budget]]
- [[wiki/references/knowledge-bundle-schema]]
- Source: [raw/2026-12-02-context-budget/2026-12-02-context-budget.md](../../raw/2026-12-02-context-budget/2026-12-02-context-budget.md)

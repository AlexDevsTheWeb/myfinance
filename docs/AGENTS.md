---
type: Schema
title: "MyFinance Wiki — Agent Instructions"
description: "Always-loaded schema and traversal protocol for the MyFinance Knowledge Bundle (OKF v0.1). Templates and detailed workflows live in wiki/references/knowledge-bundle-schema."
---

# AGENTS.md — MyFinance Project Wiki

You are the LLM Wiki maintainer for the **Balancr / MyFinance** project. The user
browses this bundle in Obsidian; you keep it accurate, interlinked and current.

This file is the **always-loaded core**. Templates, the log format and the detailed
ingestion steps live in [[wiki/references/knowledge-bundle-schema]] — open it only
when you need them. Root `AGENTS.md` covers running the code; this file covers
maintaining knowledge about it.

---

## Directory Structure

```
docs/
├── AGENTS.md              # this file — core schema (auto-loaded)
├── index.md               # OKF bundle root — master catalog of all pages
├── log.md                 # rolling tail of the append-only operation log
├── log/<year>.md          # collapsed older log entries
├── templates/             # bug.md, decision.md, feature.md, plan.md, report.md
├── scripts/okf_validate.py
├── raw/                   # immutable sources (one subfolder per analysis)
│   ├── <topic>/<topic>.md
│   ├── codebase/
│   └── archive/           # retired material — never read by default
└── wiki/                  # compiled OKF Knowledge Bundle
    ├── features/          # <feature>/<feature>.md + report-YYYY-MM-DD.md
    ├── bugs/ decisions/ plans/ architecture/
    ├── conventions/ queries/ references/
    └── <category>/index.md
```

Every category directory has its own `index.md`.

---

## Implementation Reports

Every implementation that opens a PR produces a **report** next to the concept it
describes: the wiki page describes the feature, the report describes the delivery.

| Concept layout | Report path |
|---|---|
| Folder concept — `wiki/features/<slug>/<slug>.md` | `wiki/features/<slug>/report-YYYY-MM-DD.md` |
| Flat concept — `wiki/bugs/<slug>.md`, `wiki/plans/…`, `wiki/decisions/…` | `wiki/<category>/<slug>-report-YYYY-MM-DD.md` |

One report per implementation; never overwrite an older one. Two implementations on
the same day get `report-YYYY-MM-DD-<slug>.md`.

```yaml
---
type: Report
title: "Implementation Report — <what shipped>"
description: "One sentence on what changed and how it was verified."
resource: "https://github.com/AlexDevsTheWeb/myfinance/pull/<n>"   # PR or branch URL
tags: [report, <area>]
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: shipped | partially-shipped | reverted
sources: ["raw/<topic>/<topic>.md"]
related: ["wiki/features/<slug>/<slug>"]
---
```

**Required sections:** Context, Changes, Decisions, Deviations, Verification,
Not verified / deferred (never omit — write "none"), Wiki pages touched, Related.

**Index rules:** reports are **not** listed in `docs/index.md` or the category
index. The parent concept must link to them from `## Related`; the validator
enforces that inbound link.

---

## Page Conventions

### Frontmatter

Every wiki page MUST have YAML frontmatter (OKF v0.1 + Karpathy's LLM Wiki pattern,
[[wiki/references/llm-wiki-pattern]]):

```yaml
---
type: <Feature | Bug | Decision | Plan | Architecture | Convention | Query | Reference | Report | Index | Schema>  # REQUIRED
title: "Page Title"
description: "One-line summary of this concept."  # REQUIRED
resource: "<optional canonical URI — issue, PR, external doc>"  # required when issue-sourced
tags: [feature, frontend, planned]
created: 2026-06-22
updated: 2026-06-22
status: draft | active | superseded | resolved
sources: ["raw/<topic>/<topic>.md"]       # relative to docs/
related: ["wiki/architecture/component-x.md"]
---
```

| Directory | `type` value |
|---|---|
| `wiki/features/` | `Feature` |
| `wiki/bugs/` | `Bug` |
| `wiki/decisions/` | `Decision` |
| `wiki/plans/` | `Plan` |
| `wiki/architecture/` | `Architecture` |
| `wiki/conventions/` | `Convention` |
| `wiki/queries/` | `Query` |
| `wiki/references/` | `Reference` |
| any category, `report-*.md` | `Report` |

### Linking

- `[[wiki/<category>/<slug>]]` for wiki-to-wiki links.
- `[description](../../raw/<topic>/<topic>.md)` for raw sources (depth depends on file location).
- Every page needs at least one inbound or outbound wiki link — no orphans.

### Templates

Start from `docs/templates/` (`bug.md`, `decision.md`, `feature.md`, `plan.md`,
`report.md`). Full annotated copies live in
[[wiki/references/knowledge-bundle-schema#Page templates]].

---

## Workflows

| Task | Do this |
|---|---|
| **Ingest** a raw source or GitHub issue | `wiki-sync` skill: read source → discuss → compile page → cross-link → update both indexes → log → validate |
| **Report** an implementation | Create the report next to the parent concept (rules above), link it from the parent, append to `log.md`, validate |
| **Query** the bundle | Read `docs/index.md` → open 1–3 matching pages → answer with citations → file lasting insight in `wiki/queries/` |
| **Lint** | `python3 docs/scripts/okf_validate.py` (`--fix` adds obvious `type`s), then the semantic checks below |

```bash
python3 docs/scripts/okf_validate.py
```

Validator checks: frontmatter (`type`, `description`), `sources` resolve, relative
markdown links resolve, every page listed in both indexes, report parent links,
orphans. Semantic pass (manual): contradictions, stale claims, gaps, missing
cross-references, missing `resource`.

Branch rules are authoritative in [[wiki/conventions/branch-strategy]].

---

## Log Format

`log.md` is append-only and holds a **rolling tail** (last ~20 entries); older
entries live in `log/<year>.md`. New entry:

```markdown
## [2026-12-02] report | Decision | Context budget sanitization
- Created [[wiki/decisions/context-budget]]
- Updated docs/index.md
```

Rotate when `log.md` exceeds ~15 KB: move the oldest entries into the year archive,
keeping the tail and the archive pointer. Never rewrite an entry.

---

## Agent Traversal Protocol

This bundle follows [Open Knowledge Format v0.1](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md).
Traverse it in this order — do not skip to the body of random files:

1. **Orient (once per session)** — `docs/index.md` (master catalog) and
   `tail -20 docs/log.md` (recent operations).
2. **Narrow** — `docs/wiki/<category>/index.md` for the area you are touching.
3. **Read the target concept** — frontmatter (`type`, `description`, `status`,
   `related`, `sources`) often answers the question without the body.
4. **Fetch raw only if needed** — `docs/raw/<topic>/<topic>.md`; the wiki is the
   compiled artifact, raw is the evidence.

Useful commands:

```bash
grep -rl "^type: Feature" docs/wiki/
grep -rl "^status: implemented" docs/wiki/features/
grep "^## \[" docs/log.md | tail -10
grep -rl "budget" docs/wiki/
python3 docs/scripts/okf_validate.py
```

---

## Context Budget

The bundle is ~3 MB (~800k tokens). Loading it whole is never acceptable, and most
of it is history you will not need.

| Target | Size | Rule |
|---|---|---|
| `docs/index.md` | ~7k tok | Read once per session. |
| `docs/log.md` | rolling tail | `tail -20`. Never `cat`. |
| `docs/wiki/<category>/index.md` | <1k tok | Read the one category you need. |
| Any wiki page | ~1k tok | Read the matched page, not the category. |
| `docs/raw/archive/` | ~180k tok | Never read. Excluded in `.rgignore`. |

1. **One session per task/PR.** After a PR, start a new session; don't carry two
   features through one context.
2. **Search before reading** — `rg -l` / `grep -rl`, then open the 1–3 hits.
3. **`docs/AGENTS.md` is auto-injected** — keep it short; detailed material belongs
   in the reference page.
4. **No `cat` on files over ~200 lines** — `sed -n 'a,bp'` or `rg -n` instead.
5. **Tool output is context forever** — prefer `| tail -30`, `--quiet`, and
   `rg -n` over full build/lint/test logs.
6. **Delegate broad exploration** to a subagent so file dumps stay out of the main
   thread.

---

## Guiding Principles

1. **The wiki compounds.** File insights back — don't leave them in chat history.
2. **Accuracy over speed.** When in doubt, check the raw source; flag conflicts
   instead of silently picking one.
3. **Cross-reference aggressively.** A well-linked wiki beats an isolated page.
4. **Raw stays immutable.** Refreshed codebase maps get a new date stamp; the wiki
   is the compiled artifact.
5. **One source of truth.** Schema here; skills in `.claude/skills/`; branch rules
   in the wiki. Never fork the same rule into a second file.
6. **Evolve the schema.** Update this file as patterns emerge.
7. **Maintain OKF compliance.** Every new page needs `type` and `description`;
   validate after every ingest.

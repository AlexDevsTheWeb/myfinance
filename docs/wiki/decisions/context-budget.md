---
type: Decision
title: "Context Budget and Knowledge-Base Sanitization"
description: "Cap agent context cost with one session per PR, a rolling log, a trimmed always-loaded schema, and search-before-read rules."
resource: "https://github.com/AlexDevsTheWeb/myfinance/tree/docs/context-budget-sanitization"
tags: [decision, process, agents, context]
created: 2026-12-02
updated: 2026-12-02
status: accepted
sources: ["raw/2026-12-02-context-budget/2026-12-02-context-budget.md"]
related: ["wiki/references/knowledge-bundle-schema", "wiki/decisions/wiki-reorganization", "wiki/conventions/branch-strategy"]
---

# Decision: Context Budget and Knowledge-Base Sanitization

Status: accepted

## Context

A single 2026-12-01 session consumed 39.3M cache-read tokens while shipping two
features. Measurement showed the knowledge bundle was not the driver: only 6 docs
files (~6.9k tokens) were read. The cost was 232 model requests carrying a median
173k-token context, plus a 19.5 KB schema auto-injected on every request after the
first docs access.

At the same time the bundle had grown to 3 MB, `log.md` was 120 KB and append-only
forever, and `docs/AGENTS.md` duplicated page templates that already existed in
`docs/templates/`.

## Options Considered

1. **Do nothing** — the wiki is healthy and validator-clean; accept the token cost.
   Rejected: cost scales linearly with session length and one long session is enough
   to burn tens of millions of tokens.
2. **Compact the bundle** — delete `raw/` or old wiki pages. Rejected: destroys
   provenance and the compounding value the LLM-wiki pattern depends on.
3. **Budget the context, not the knowledge** — keep all knowledge, change how agents
   traverse it and how long a session lives. Chosen.

## Decision

1. **One session per task/PR**; start fresh after a PR.
2. **`docs/AGENTS.md` is the always-loaded core**; templates, ingestion steps, report
   workflow and log format move to `wiki/references/knowledge-bundle-schema` (loaded
   on demand).
3. **`docs/log.md` becomes a rolling tail** (last ~20 entries) with yearly archives
   under `docs/log/<year>.md`; rotate above ~15 KB.
4. **Search before reading** — `rg -l` first, read the matched page, never a whole
   category; no `cat` over ~200 lines; keep tool output short.
5. **`docs/raw/archive/` is excluded** from searches via `.rgignore`.
6. **A `wiki-query` skill** encodes the orient → narrow → read → cite → file loop.
7. **GSD is removed** from the machine; its `.planning/` data is not part of this
   repository's workflow.

## Consequences

- Fixed per-request overhead drops by roughly 3k tokens; a comparable workday should
  fall from ~232 requests / 39M tokens to tens of requests / single-digit millions.
- The wiki keeps every page and raw source; only the entry points change.
- Log history remains grep-able across `log.md` and `log/<year>.md`.
- Agents that ignore the budget still work — they just pay for it.
- `docs/AGENTS.md` must stay short; detailed material belongs in the reference page.

## Related

- [[wiki/references/knowledge-bundle-schema]]
- [[wiki/decisions/wiki-reorganization]]
- [[wiki/conventions/branch-strategy]]
- Report: [[wiki/decisions/context-budget-report-2026-12-02]]

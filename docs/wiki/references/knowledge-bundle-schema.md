---
type: Reference
title: "Knowledge Bundle Schema — Detailed Reference"
description: "Page templates, ingestion steps, report workflow and log rotation rules for the docs/ knowledge bundle. Load on demand; the always-loaded core is docs/AGENTS.md."
tags: [references, methodology, wiki]
created: 2026-12-02
updated: 2026-12-02
status: active
related: ["wiki/references/llm-wiki-pattern", "wiki/conventions/branch-strategy"]
---

# Knowledge Bundle — Detailed Reference

This page is the **on-demand appendix** to `docs/AGENTS.md`. Open it when you are
creating a page from scratch, ingesting a source, or rotating the log. Normal
queries and reports do not need it.

Related: [[wiki/references/llm-wiki-pattern]], [[wiki/conventions/branch-strategy]].

---

## Source ingestion — `raw/`

1. **Read** the source file in full.
2. **Discuss** with the user: what matters, what to emphasize, any nuance.
3. **Move** the file to `raw/<topic>/<topic>.md` (one folder per source).
4. **Write the summary page** in the matching category, starting from
   `docs/templates/`.
5. **Set OKF frontmatter** (see the core schema).
6. **Cross-link** — update or create the entity pages the source touches, with
   `related:` entries and inline wiki links.
7. **Update `docs/index.md`** — add the row to the category table.
8. **Update `docs/wiki/<category>/index.md`** — add the row.
9. **Append to `docs/log.md`** — `## [YYYY-MM-DD] ingest | <Category> | <Title>`.
10. **Validate** — `python3 docs/scripts/okf_validate.py`.

An ingest typically touches 5–15 pages. Do it in one pass.

## Source ingestion — GitHub issues

1. `gh issue view <n> --comments`; note labels, linked PRs, prior discussion.
2. Classify: **bug**, **feature**, **question**, **decision**, **task**.
3. Create/update the page in the matching category:
   `wiki/bugs/<slug>.md`, `wiki/features/<slug>/<slug>.md`,
   `wiki/decisions/<slug>.md`, `wiki/queries/<slug>.md`.
4. Set `resource:` to the issue URL.
5. Cross-reference related pages.
6. Update `docs/index.md`, the category index, and `log.md`.

---

## Report workflow

1. **Pick the parent concept** (feature, bug, plan, decision). If none exists,
   create it first — that is an ingest.
2. **Create the report** next to the parent (naming rules in the core schema),
   starting from `docs/templates/report.md`.
3. **Frontmatter** — `type: Report`, `resource:` = PR URL (or branch URL before the
   PR exists), `status:` shipped / partially-shipped / reverted,
   `related:` = parent concept.
4. **Write the eight sections:** Context, Changes, Decisions, Deviations,
   Verification, Not verified / deferred, Wiki pages touched, Related. Be specific
   about deviations and about what was not verified.
5. **Link it from the parent's `## Related`.**
6. **Do not** add it to `docs/index.md` or the category index.
7. **Append to `log.md`** — `## [YYYY-MM-DD] report | <Category> | <Title>`.
8. **Validate.**

---

## Page templates

Full copies also live in `docs/templates/`. Placeholders are illustrative.

**Feature** — `wiki/features/<slug>/<slug>.md`

```markdown
---
type: Feature
title: "<Feature Name>"
description: "<One-line summary of what the feature does.>"
resource: "<optional: GitHub issue URL>"
tags: [feature]
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: planned | in-progress | implemented | deprecated
sources: ["raw/<topic>/<topic>.md"]
related: []
---

# Feature: <Name>

Status: planned
Priority: high | medium | low

## Description
Brief description.

## Requirements
- Bullet list

## Implementation Notes
Key decisions, constraints, dependencies.

## Related
- wiki/architecture/related-component
- Source: raw/<topic>/<topic>.md
```

**Bug** — `wiki/bugs/<slug>.md`

```markdown
---
type: Bug
title: "<Bug Title>"
description: "<One-line summary of symptom and status.>"
tags: [bug]
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: open | investigating | fixed | wontfix
severity: critical | major | minor
sources: []
related: []
---

# Bug: <Title>

Status: fixed
Severity: major

## Symptom
What happens?

## Reproduction
Steps.

## Root Cause Analysis
Why it happens.

## Fix
What was done.

## Related
- wiki/features/related-feature
```

**Decision / ADR** — `wiki/decisions/<slug>.md`

```markdown
---
type: Decision
title: "<Decision Title>"
description: "<One-line summary of what was decided and why.>"
tags: [decision]
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: proposed | accepted | superseded | rejected
related: []
---

# Decision: <Title>

## Context
What prompted it.

## Options Considered
1. Option A — pros/cons
2. Option B — pros/cons

## Decision
What was chosen and why.

## Consequences
What it affects.
```

**Plan** — `wiki/plans/<slug>.md`

```markdown
---
type: Plan
title: "<Plan Title>"
description: "<One-line summary of what this plan achieves.>"
tags: [plan]
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: draft | in-progress | completed | abandoned
related: []
---

# Plan: <Title>

## Goal
What this plan achieves.

## Steps
1. [ ] Step one
2. [ ] Step two

## Dependencies
- wiki/features/dependency-feature

## Verification
How to confirm completion.
```

---

## Log rotation

`docs/log.md` holds the rolling tail (last ~20 entries). Older entries live in
`docs/log/<year>.md` with frontmatter `type: Log`.

- Append new entries to `docs/log.md` only.
- When `docs/log.md` exceeds ~15 KB, move its oldest entries — in order — to
  `docs/log/<year>.md`, keep the tail, and leave the archive pointer at the top of
  `docs/log.md`.
- Never rewrite or reorder an entry. The `## [` prefix keeps everything
  grep-able after paths move.

```bash
grep "^## \[" docs/log.md | tail -10
```

---

## Validator behaviour

`python3 docs/scripts/okf_validate.py` checks frontmatter (`type`, `description`),
`sources` resolution, relative markdown links, `[[wiki/...]]` targets, index
coverage, report parent links and orphans. `--fix` adds obvious missing `type`
fields. Warnings do not fail the build.

The semantic pass stays manual: contradictions, stale claims, gaps, missing
cross-references, missing `resource`.

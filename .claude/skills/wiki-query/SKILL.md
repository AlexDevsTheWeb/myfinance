---
name: Wiki Query
description: Answer a question from the docs/ knowledge bundle and cite the pages used. Use when the user asks "how does X work", "why did we decide Y", "what is the status of Z", or any question about the project history, architecture, features or decisions.
---

# Wiki Query

Answer from the compiled wiki first; raw sources are evidence, not the entry point.
The bundle is ~3 MB — traverse it, never load it.

## 0. Orient (once per session)

```bash
tail -20 docs/log.md        # recent operations — never cat the whole log
```

Read `docs/index.md` **once** — it is the master catalog with a one-line summary per
page. Do not re-read it for every question.

## 1. Narrow

Search before reading:

```bash
rg -l "<keyword>" docs/wiki
rg -l "^type: Decision" docs/wiki
rg -l "^status: implemented" docs/wiki/features
```

Read the matching `docs/wiki/<category>/index.md` only if the search is ambiguous.

## 2. Read the target

Open the **1–3 pages** the search returned. Frontmatter (`type`, `description`,
`status`, `related`, `sources`) often answers the question without the body.

Open `docs/raw/<topic>/<topic>.md` only when the wiki page is insufficient or the
user asks for the original analysis. Never read `docs/raw/archive/`.

## 3. Answer

- Cite the pages used as `wiki/<category>/<slug>`.
- Distinguish **shipped** (`status: implemented` / report `shipped`) from
  **planned** (`status: planned` / `draft`).
- If two pages disagree, say so and name both — do not silently pick one.

## 4. File lasting answers (optional)

If the answer is a durable insight, not a one-off:

1. Create `docs/wiki/queries/<slug>.md` from `docs/templates/` (type `Query`).
2. Add a row to `docs/index.md` and `docs/wiki/queries/index.md`.
3. Append to `docs/log.md`: `## [YYYY-MM-DD] query | "<question>"`.
4. Run `python3 docs/scripts/okf_validate.py`.

## Budget rules

- One `docs/index.md` read per session; `tail -20` for the log.
- `rg -l` → open 1–3 hits. Never dump a category.
- No `cat` over ~200 lines; use `sed -n 'a,bp'` or `rg -n`.
- Keep answers cited but short — the page is the product, not the transcript.

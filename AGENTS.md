# AGENTS.md — Balancr / MyFinance

Project notes for AI agents and humans. **This file is the entry point; the
knowledge base lives in [`docs/`](docs/).**

- Wiki schema, ingest workflow, OKF conventions → [`docs/AGENTS.md`](docs/AGENTS.md)
- Page catalog → [`docs/index.md`](docs/index.md)
- Recent activity → `tail -20 docs/log.md` (never `cat` it)

Claude Code reads [`CLAUDE.md`](CLAUDE.md), which imports this file.

## Commands

```bash
npm run dev              # Dev server (port 5173)
npm run build            # tsc -b && vite build (typecheck first)
npm run lint             # ESLint
npm run preview          # Preview the production build
npm test                 # Vitest (apps/web)
npm run docs:validate    # Validate the docs/ knowledge bundle
npm run hooks:install    # Enable the pre-commit wiki validation gate
```

## Repository Layout

`npm` workspaces monorepo:

- `apps/web/` — the Balancr app (React 19 + Vite + MUI + Zustand + Firebase)
- `apps/website/` — marketing site (separate Firebase Hosting target)
- `packages/` — shared packages (when present)
- `scripts/` — build helpers (`generate-version.js`, `fix-tsc-bin.js`, `ts-eslint-resolve.cjs`)
- `docs/` — the knowledge bundle (`raw/` sources → `wiki/` compiled pages)
- `.claude/skills/` — agent skills (shared by OpenCode and Claude Code)

## Firebase Setup

Requires a `.env` at the **repo root** (Vite `envDir` points there). See
`apps/web/src/lib/firebase.ts` for the required keys:

- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_MEASUREMENT_ID`

## Branch Workflow

Authoritative rules: [`docs/wiki/conventions/branch-strategy.md`](docs/wiki/conventions/branch-strategy.md).

TL;DR — never commit to `development` or `main` directly. Branch as
`feat/YATF-<n>` or `fix/YATF-<n>` (kebab-case slug when there is no issue), then
PR to `development`.

## Wiki Discipline

Every feature, bug analysis, implementation, or decision **must** be documented:

1. Raw notes go to `docs/raw/<topic>/<topic>.md`.
2. Compiled pages go to `docs/wiki/<category>/` (`features`, `bugs`, `decisions`,
   `plans`, `architecture`, `conventions`, `queries`, `references`).
3. Write an implementation report beside the concept page
   (`wiki/features/<slug>/report-YYYY-MM-DD.md`, or
   `wiki/<category>/<slug>-report-YYYY-MM-DD.md` for flat pages) and link it from
   the parent page. Mandatory for every PR.
4. Update `docs/index.md`, the category index, and append to `docs/log.md`.
5. Run `npm run docs:validate` — the pre-commit hook enforces it.

Agents: load the `wiki-sync` skill for the full procedure, `wiki-query` to answer
from the bundle, and `issue-to-pr` for the end-to-end delivery loop.

## Context Budget

The knowledge bundle is ~3 MB (~800k tokens) and most of it is history. Traverse it,
never load it:

| Target | Rule |
|---|---|
| `docs/index.md` | Read once per session to orient. |
| `docs/log.md` | Rolling tail — `tail -20`. Never `cat`. |
| `docs/wiki/<category>/index.md` | Read only the category you need. |
| A wiki page | Read the matched page, not its whole category. |
| `docs/raw/archive/` | Never read; excluded in `.rgignore`. |

- **One session per task/PR.** Start fresh after opening a PR; don't carry two
  features through one context.
- **Search before reading** — `rg -l` / `grep -rl`, then open the 1–3 hits.
- **No `cat` on files over ~200 lines** — use `sed -n 'a,bp'` or `rg -n`.
- **Keep tool output small** — `| tail -30`, `--quiet`; full build/lint/test logs
  stay in context forever.
- **Delegate broad exploration** to a subagent so file dumps stay out of the main
  thread.

## Notes

- TypeScript 7 (Go rewrite) with project references; `scripts/fix-tsc-bin.js`
  runs on `postinstall` to keep the `tsc` binary on TS 7.
- Lint uses `@typescript/typescript6` through an npm override, because the TS 7
  Go binary does not expose the JS API yet.
- Tests: Vitest, co-located `*.test.ts(x)` under `apps/web/src`.
- CI lives in `.github/workflows/` (typecheck, lint, test, Firebase deploy).

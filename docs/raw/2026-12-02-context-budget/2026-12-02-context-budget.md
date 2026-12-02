# Context budget and knowledge-base sanitization — 2026-12-02

## Why this exists

On 2026-12-01 a single OpenCode session (`Finance document implementation plan`)
consumed **39.3M cache-read tokens** for two features (PR #205 finance rebuild,
PR #206 category budgets). The knowledge base was not the cause.

## Measurements

Session `ses_dcdf7f77dffeushi22yIRR3YmW`:

| Metric | Value |
|---|---|
| User turns | 9 |
| Model requests | 232 |
| Tool calls | 288 (127 shell, 118 edit, 19 write, 17 read) |
| Fresh input | 198k tokens |
| Cache read | 39.3M tokens |
| Cache write | 1.24M tokens |
| Output / reasoning | 133k / 92k |
| Median context per request | 173k tokens |
| p90 / max context | 317k / 347k tokens |

Fixed overhead: ~29k tokens of system prompt + tool schemas, plus ~4.9k tokens of
`docs/AGENTS.md` injected as a synthetic message after the first docs access and
re-sent on every later request (~1.1M tokens across the session).

Documentation read in that session: 6 files, ~6.9k tokens (0.02% of the total).
Traversal was already cheap; the cost was 232 requests × a growing context, with
127 shell outputs (build/lint/test logs, `cat`, `sed`) staying resident.

## Bundle sizes at the time

| Area | Size | ~Tokens |
|---|---|---|
| `docs/` total | 3.0 MB | ~750k |
| `docs/raw/` | 1.9 MB (1.25 MB markdown) | ~314k |
| `docs/wiki/` | 888 KB (682 KB markdown) | ~170k |
| `docs/log.md` | 120 KB / 134 entries | ~30k |
| `docs/index.md` | 27 KB | ~6.7k |
| `docs/AGENTS.md` | 19.5 KB / 509 lines | ~4.9k |

`docs/raw/archive/` is 732 KB (58%) of raw — provenance, never needed at runtime.

## GSD footprint removed (machine-wide)

GSD (`get-shit-done`) was installed into four agent homes:

| Location | Contents |
|---|---|
| `~/.config/opencode` | `gsd-core` (708 files), 72 skills, migration journal, install state |
| `~/.opencode` | 35 agents, 72 commands, 71 skills, hooks, scripts, MCP server |
| `~/.claude` | `gsd-core`, 35 agents, 72 commands, 28 hooks, profile, journals |
| `~/.gemini/{antigravity,antigravity-backup,antigravity-ide,config}` | agents, skills, hooks, `get-shit-done` |

Plus `~/.local/bin/gsd-sdk` (dangling symlink), Claude hook/permission blocks in
`~/.claude/settings*.json` and six project settings files, and four `.planning/`
directories (`babette`, `gstrategy-ui`, `personalgolfscore`, `gintel-fe`).

## Decisions taken

1. Remove GSD entirely, keeping a tarball backup of tooling/config only
   (`~/gsd-removal-backup-2026-12-02.tgz`). `.planning/` data deleted outright as
   approved.
2. Trim `docs/AGENTS.md` to the always-loaded core; move templates, ingestion and
   log format to `wiki/references/knowledge-bundle-schema`.
3. Rotate `docs/log.md` to a rolling tail with a `docs/log/2026.md` archive.
4. Add a Context Budget section to root `AGENTS.md` and `docs/AGENTS.md`.
5. Exclude `docs/raw/archive/` from ripgrep via `.rgignore`.
6. Add a `wiki-query` skill so querying the bundle is deterministic.

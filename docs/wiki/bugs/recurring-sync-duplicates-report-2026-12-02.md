---
type: Report
title: "Implementation Report — Recurring transactions sync and duplicate reconciliation"
description: "Stopped the main user document from clobbering recurring templates, reconciled generated ghosts with manual payments, and replaced the cursor-based occurrence loop with a month-anchored scan."
resource: "https://github.com/AlexDevsTheWeb/myfinance/pull/210"
tags: [report, recurring, sync, bugs]
created: 2026-12-02
updated: 2026-12-02
status: shipped
sources: ["raw/2026-12-02/2026-12-02-recurring-transactions-fix.md"]
related: ["wiki/bugs/recurring-sync-duplicates"]
---

# Implementation Report — Recurring transactions sync and duplicate reconciliation

**Branch:** `fix/recurring-sync-and-duplicates` · **PR:** [#210](https://github.com/AlexDevsTheWeb/myfinance/pull/210) · **Status:** shipped

## Context

The raw audit prompt reported two symptoms: "Abbonamento Verisure" appearing
twice on the Dashboard calendar (1st and 2nd) while the ledger had one real
movement, and newly created recurring templates missing from
`/config?section=recurring` even though their transactions existed.

The prompt hypothesised a virtual projection and a timezone shift. Reading the
code showed neither exists: the Dashboard calendar renders real `transactions`
only, and every date key is a plain local `YYYY-MM-DD` string. The duplicate was
two real documents; the missing template was a sync ownership bug. The work
therefore targeted the actual causes instead of the hypothesised projection
layer.

## Changes

| Area | What changed |
|---|---|
| `hooks/useSyncFinance.ts` | Added `mainDocState()`, which strips the legacy `transactions` and `recurringTransactions` arrays from every main-document `setAll`. Movements and templates are owned by their subcollection listeners. |
| `store/recurring.utils.ts` (new) | Pure helpers: `recurringOccurrences` (month-anchored, clamps day 31), `recurringScanStart` (month-rounded checkpoint), `recurringPeriodKey`, `isPeriodDeleted`, `matchesRecurringTemplate`, `auditAndDeduplicateRecurring`. |
| `store/useFinanceStore.ts` | `checkRecurring` runs the audit before generating, uses the new occurrence iterator, and records the last occurrence actually processed in `lastGeneratedUpTo`. `FinanceState` is exported for the sync helper. |
| `store/sanitization/recurring.ts` | `sanitizeRecurring` now persists `lastGeneratedUpTo`; previously the checkpoint was dropped on every write. |
| `pages/SettingsPage.tsx` | Recurring dialog save is disabled until subcategory and start date are present, matching the store validator. |
| Tests | `store/recurring.utils.test.ts` (new, 17 cases), `store/sanitization/recurring.test.ts` (+2), `store/useFinanceStore.test.ts` (+4), `hooks/sync-hooks.test.ts` (+1). |

## Decisions

- **Delete the ghost, keep the manual movement.** When a generated instance and
  a manually recorded movement describe the same template period, the ledger is
  the source of truth. The manual movement is adopted (`recurringLinkId` set) and
  the generated ghost is deleted. A user-entered transaction is never removed.
- **Match on description + type + account, not amount.** Recurring bills are
  often variable; requiring an amount match would leave utility ghosts in place.
  Description matching is case/whitespace-insensitive.
- **Period-level dedupe only for manual reconciliation.** Two generated
  instances on *different* dates in the same month are left alone (they may be
  deliberate adjustments); only identical `(template, date)` pairs are removed
  as race artefacts. This preserves the existing update/delete cascade fixtures.
- **Keep the legacy field readable, ignore it for state.** The main doc's
  `recurringTransactions` array is still typed and backfilled for migration, but
  it can no longer overwrite subcollection state.
- **No timezone library.** Dates are local calendar strings end-to-end; forcing
  `dayjs.utc` would introduce the shift the prompt suspected rather than remove
  it.

## Deviations

- The prompt asked for `dashboard.utils.ts`, `calendar.utils.ts`,
  `RecurringTemplatesCard.tsx` and a `recurring.utils.ts` with
  `auditAndDeduplicateRecurring()`. Those files do not exist in this codebase;
  the equivalent logic lives in `hooks/useDashboardMetrics.ts`,
  `components/dashboard/CalendarMasterDetailSection.tsx`,
  `pages/SettingsPage.tsx` and the new `store/recurring.utils.ts`. The helper name
  requested by the prompt was kept.
- The prompt asked for tests in `components/dashboard/dashboard.utils.test.ts`.
  No such module exists and the calendar has no projection logic to test; the
  duplicate behaviour is covered at the store/util level instead.
- `lastGeneratedUpTo` now stores the last occurrence date (e.g. `2026-10-20`)
  instead of the first day of the last scanned month. One existing assertion was
  updated; the checkpoint is only used as a month-rounded lower bound.

## Verification

```bash
npm test        # 404/404 passing, 20 files
npm run build   # tsc -b + vite build green
npm run lint    # 3 errors / 2 warnings — unchanged baseline, none in new code
```

New coverage:

- occurrences are month-anchored and do not skip after a mid-month `startDate`;
- day 31 clamps to the last day of shorter months;
- yearly templates emit only in `monthOfYear` and stop at `endDate`;
- a manual movement suppresses generation and is adopted;
- an existing ghost is deleted while the manual movement survives;
- identical `(template, date)` duplicates are removed;
- the legacy main-doc array cannot replace subcollection templates;
- `lastGeneratedUpTo` round-trips through sanitization and Firestore.

## Not verified / deferred

- Not verified in a live Firebase project: the fix is covered by the in-memory
  Firestore fake. The reconciliation deletes documents, so a smoke test on a
  staging account with a known ghost is recommended before the `development`
  merge.
- Not addressed: the legacy `recurringTransactions` array is still written on
  new-user creation and remains in old documents. It is now ignored at read
  time; removing it from `UserDoc` is a separate schema cleanup.
- Not addressed: `updateRecurring` still rewrites future instances from the
  template, so manual edits to future instances are overwritten (existing
  documented trade-off).

## Wiki pages touched

- Created `wiki/bugs/recurring-sync-duplicates.md`
- Created `wiki/bugs/recurring-sync-duplicates-report-2026-12-02.md` (this page)
- Updated `wiki/bugs/index.md`
- Updated `wiki/features/first-of-month-recurring/first-of-month-recurring.md`
- Updated `docs/index.md` and `docs/log.md`
- Raw source: `raw/2026-12-02/2026-12-02-recurring-transactions-fix.md`

## Related

- Parent: [[wiki/bugs/recurring-sync-duplicates]]
- Source: [raw/2026-12-02/2026-12-02-recurring-transactions-fix.md](../../raw/2026-12-02/2026-12-02-recurring-transactions-fix.md)

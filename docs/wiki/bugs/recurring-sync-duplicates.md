---
type: Bug
title: "Recurring templates disappear from Settings and duplicate a manual payment"
description: "Main-doc snapshots clobbered the recurring subcollection state (templates missing in Settings), and checkRecurring generated a ghost instance beside a manually recorded movement (Verisure on the 1st and 2nd) — fixed."
tags: [bug, recurring, sync, duplicates, fixed]
created: 2026-12-02
updated: 2026-12-02
status: fixed
severity: major
sources: ["raw/2026-12-02/2026-12-02-recurring-transactions-fix.md"]
related: ["wiki/bugs/recurring-transaction-duplicates-same-period", "wiki/bugs/recurring-preload-month-bound", "wiki/features/first-of-month-recurring/first-of-month-recurring", "wiki/features/recurring-subcollection-scaling/recurring-subcollection-scaling", "wiki/bugs/transactions-array-write-back"]
---

# Bug: Recurring templates missing in Settings and duplicated in the calendar

Status: **fixed**
Severity: **major**

## Symptom

Two related reports on `/config?section=recurring`, the Dashboard calendar /
"Movements & Schedules" panel and `/ledger`:

1. **Duplicate entries.** "Abbonamento Verisure" appeared twice in the Dashboard
   calendar and movements list — once on the 1st and once on the 2nd — while the
   ledger showed a single real movement and Settings showed a single template.
2. **Missing templates.** A newly created recurring item (e.g. "Regalo Natale
   Papà e Mamma") showed up in the transaction ledger and calendar but was absent
   from the Settings recurring list.

## Reproduction

1. Record a manual payment for an item that also has a recurring template
   (e.g. pay Verisure on the 2nd while the template runs on the 1st).
2. Open the Dashboard: both the manual movement and a generated instance appear.
3. Create a recurring transaction from the global drawer, then change any
   setting that writes the main user document (or simply reload).
4. Settings > Recurring shows fewer templates than Firestore holds.

## Root Cause Analysis

### 1. The main user document clobbered subcollection state

`useSyncFinance` applied the whole user document with `setAll({ ...data })` both
in `initializeUser` and in the main-doc `onSnapshot` handler. `UserDoc` still
carries a `recurringTransactions` array — the pre-subcollection schema — and
`getDefaultUserConfig()` writes it as `[]`. The recurring templates actually
live in `users/{uid}/recurringTransactions` and are delivered by a separate
listener.

Consequences:

- Whichever `setAll` ran last won. If the main-doc snapshot landed after the
  recurring subcollection snapshot, the templates were replaced by the stale
  legacy array (usually `[]`).
- Any later main-doc write (`deletedRecurringInstances`, `balanceStartDate`,
  module toggles, budgets, account edits, …) re-fired the main-doc listener and
  wiped the templates from the store again. The recurring listener does not
  re-fire because the subcollection did not change.

This is why the template existed in Firestore and its generated transactions
still appeared, but Settings — which renders `recurringTransactions` from the
store — showed nothing.

### 2. "Already generated" only counted linked instances

`checkRecurring` decided a period was covered with:

```ts
transactions.some(t => t.recurringLinkId === payload.id && samePeriod(t.date, targetDate))
```

A movement recorded manually (ledger/drawer) has no `recurringLinkId`, so it
never counted. The generator then created a ghost instance on the scheduled day
next to the real payment — the 1st/2nd Verisure duplicate. The Dashboard
calendar renders real `transactions` only (there is no virtual projection), so
both rows were genuine duplicate documents.

### 3. The occurrence loop could skip every future month

The loop advanced a cursor date and re-derived the target with
`current.date(dayOfMonth)`. When the template's `startDate` was later in the
month than `dayOfMonth` (e.g. created on the 2nd for the 1st), the cursor stayed
after the target, `lastGeneratedUpTo` was saved mid-month, and the next run
started after the target again. The template silently stopped generating.

### 4. The generation checkpoint was never persisted

`lastGeneratedUpTo` existed on the type and in the Firestore converter, but
`sanitizeRecurring` dropped it before every write. Every reload re-scanned from
`startDate` (correct but wasteful), and the checkpoint was effectively dead.

## Fix

| Area | Change |
|---|---|
| `hooks/useSyncFinance.ts` | New `mainDocState()` strips `transactions` and `recurringTransactions` from every main-doc `setAll`. The subcollections are the only owners of movements and templates. |
| `store/recurring.utils.ts` | New pure module: month-anchored `recurringOccurrences`, `recurringScanStart`, `recurringPeriodKey`, `isPeriodDeleted`, `matchesRecurringTemplate`, and `auditAndDeduplicateRecurring`. |
| `store/useFinanceStore.ts` | `checkRecurring` now audits the ledger first (adopts manual movements, removes generated ghosts) and generates from month-anchored occurrences. `lastGeneratedUpTo` records the last occurrence actually processed. |
| `store/sanitization/recurring.ts` | Persists `lastGeneratedUpTo`. |
| `pages/SettingsPage.tsx` | The recurring dialog's save button also requires a subcategory and a start date, so an invalid template can no longer fail validation silently. |

Reconciliation rule: a generated instance is removed **only** when a manual
movement with the same normalised description, type and account exists in the
same period. The manual movement is then linked to the template (`recurringLinkId`)
so it is not regenerated. User-entered movements are never deleted.

## Verification

- `npm test` — 404/404 passing (20 files), including new suites for
  `recurring.utils`, sanitization round-trip, ghost reconciliation and the
  legacy-array sync guard.
- `npm run build` — `tsc -b` + Vite production build green.
- `npm run lint` — unchanged baseline (3 errors / 2 warnings, none in new code).

## Related

- Implementation report: [[wiki/bugs/recurring-sync-duplicates-report-2026-12-02]]
- [[wiki/bugs/recurring-transaction-duplicates-same-period]] — earlier race that created same-date copies
- [[wiki/bugs/recurring-preload-month-bound]] — full-month preload and mount-race hardening
- [[wiki/bugs/transactions-array-write-back]] — the same legacy-array hazard for transactions
- [[wiki/features/first-of-month-recurring/first-of-month-recurring]] — generation lifecycle
- [[wiki/features/recurring-subcollection-scaling/recurring-subcollection-scaling]] — subcollection migration
- Source: [raw/2026-12-02/2026-12-02-recurring-transactions-fix.md](../../raw/2026-12-02/2026-12-02-recurring-transactions-fix.md)

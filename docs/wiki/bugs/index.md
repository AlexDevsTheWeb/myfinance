---
type: Index
title: "Bugs — Index"
description: "Bug analysis pages: symptoms, root cause, reproduction steps, and fixes."
timestamp: 2026-07-26
---

# Bugs

Bug analysis pages: symptoms, root cause, reproduction steps, and fixes.

## Pages

| Concept | Description |
|---------|-------------|
| [[wiki/bugs/car-statistics-year|car-statistics-year]] | Car page 'Statistics {year}' heading shows literal '{year}' placeholder — fixed. |
| [[wiki/bugs/recurring-transaction-duplicates-same-period|recurring-transaction-duplicates-same-period]] | checkRecurring generates duplicate transactions alongside manual ones on every page load — fixed. |
| [[wiki/bugs/recurring-transaction-monthofyear|recurring-transaction-monthofyear]] | Yearly recurring transactions ignore monthOfYear and generate in wrong month — fixed. |
| [[wiki/bugs/ticker-persistence|ticker-persistence]] | BrokerAccount ticker field not persisted; PAC creates transactions with wrong ticker — fixed. |
| [[wiki/bugs/charts-ui|charts-ui]] | All charts had layout/padding issues: excess left space, cutoff labels, pie spacing — fixed. |
| [[wiki/bugs/card-counter-zero|card-counter-zero]] | Card Utilization counter always €0 — reset-day expenses excluded by strict window bounds — fixed. |
| [[wiki/bugs/broker-transaction-filter|broker-transaction-filter]] | Broker filter shows 0 invested / no holdings because manual ETF transactions never persisted a brokerId — fixed. |
| [[wiki/bugs/etf-pricing-total-return|etf-pricing-total-return]] | Total Return stuck at €0 — price provider dead (api.yfin.dev); switched to Yahoo Finance with Xetra-first venue resolution and SWDA→EUNL consolidation — fixed. |
| [[wiki/bugs/silent-login-errors|silent-login-errors]] | Login auth failures (popup blocked, wrong password, network) silently console.logged — no user feedback. Fixed with localized AlertSnackbar messages (#157) — fixed. |
| [[wiki/bugs/transactions-array-write-back|transactions-array-write-back]] | 5 store actions re-wrote the full transactions array to the dead main-doc field — 1 MiB bloat + renames lost on reload. Fixed by persisting changed transactions to the subcollection — fixed. |
| [[wiki/bugs/recurring-preload-month-bound|recurring-preload-month-bound]] | Month not preloaded on the 1st — checkRecurring bounded generation at today instead of end of month; added update/delete cascades for future instances — fixed. |
| [[wiki/bugs/firestore-rules-drift|firestore-rules-drift]] | Deployed Firestore rules predated the recurringTransactions path — silent permission-denied killed checkRecurring entirely; redeployed rules + gate hardening — fixed. |
| [[wiki/bugs/recurring-sync-duplicates|recurring-sync-duplicates]] | Main-doc snapshots clobbered subcollection templates (missing in Settings) and checkRecurring generated a ghost beside a manual payment (Verisure 1st/2nd) — fixed. |

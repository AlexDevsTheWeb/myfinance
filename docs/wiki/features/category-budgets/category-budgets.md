---
type: Feature
title: "Category Budgets"
description: "Optional monthly budgets per expense category and an overall monthly cap, set in Settings, tracked on a dashboard Budget Watchlist and shown as Budget / Speso in the Insights expense matrix. Replaces the standalone /budget page UI."
tags: [feature, frontend, budget, dashboard, settings, insights]
created: 2026-12-01
updated: 2026-12-01
status: implemented
sources: ["raw/2026-12-01/2026-12-01-budget.md"]
related: ["wiki/features/budget-savings-engine/budget-savings-engine", "wiki/features/budget-savings-architecture/budget-savings-architecture", "wiki/features/finance-insights-rebuild/finance-insights-rebuild", "wiki/architecture/store-architecture"]
---

# Feature: Category Budgets

Status: implemented
Priority: high

## Description

Budgets now live where they are useful, not on a separate page. Each expense
category can have an optional monthly budget, and the whole month can have an
overall cap. Three places use them:

1. **Settings → Expense Categories** (`/config?section=expenses`): a **Budget**
   button on each expense category opens a dialog for the monthly amount, with a
   reset button. The overall monthly budget is a card above the expense categories.
   The dashboard empty state deep-links to this section.
2. **Dashboard → Budget Watchlist:** for the current month, one row per budgeted
   category, plus an overall row when the cap is set. Each row shows spent against
   budget, a progress bar, and a pacing badge.
3. **Finance → Insights → Expense matrix:** a **Budget / Speso** column that compares
   the monthly budget, multiplied by the calendar months elapsed, with the spending
   in the selected year or All Years.

The standalone `/budget` route, its nav item, and the Settings module toggle are
removed. The `budgetTargets` data and its store are kept, because the Transactions
page still reads them for its monthly budget bar.

## Rules

- **Active budget:** a positive number. Blank, `0` or invalid input clears it.
  Clearing writes `null`, never `undefined`, because Firestore rejects `undefined`.
- **Spending:** expense transactions only. Income and transfers never count.
- **Tones:** under 80% of budget is green, 80% up to and including 100% is amber,
  and above 100% is red.
- **Pacing:** *ahead of pace* when the share of budget spent is above the share of
  the month elapsed (for example "Day 15/30 — 85% spent" is ahead of pace). Otherwise
  *on track*.
- **Insights budget:** monthly budget × calendar months elapsed. Past years count as
  12 months, the current year counts the months up to today, and future years count
  as zero. All Years sums this over every year with data. A category with no budget
  shows "—".

## Data

- `ICategory.monthlyBudget?: number | null` on expense categories. The converter
  keeps the key only when a budget is set, so categories without one load unchanged.
- `overallMonthlyBudget: number | null` on the user document, mirrored on the
  backup export, the backup validation, and the sync defaults. Existing documents
  read it as `null`.
- No migration is needed.

## Implementation Notes

- **Pure helpers:** `components/budget/budget.utils.ts`, with 12 unit tests. They
  cover thresholds, pacing, input parsing, spending that excludes income and
  transfers, and the elapsed-month rules.
- **Store:** `setCategoryBudget(name, amount)` writes the whole `categories` array,
  as `setCategories` does. `setOverallMonthlyBudget(amount)` mirrors
  `setBalanceStartDate`.
- **Components:** `CategoryBudgetDialog`, `OverallBudgetCard`, and
  `BudgetWatchlistCard` (dashboard).
- **Removed:** `pages/BudgetPage.tsx`, `BudgetTargetDialog`, `BudgetSummaryCards`,
  `BulletChart`, `BurnUpLineChart`, `ComparisonBarChart`, `SavingsRateGauge`,
  `lib/budgetEngine.ts` and its test. None had other importers.

## Requirements (as shipped)

- Optional monthly budget per expense category in Settings, with reset — done.
- Overall monthly cap, stored and shown on the dashboard — done.
- Dashboard Budget Watchlist with progress bars, color tones, and pacing badges,
  and an empty state with a link to Settings — done.
- Insights expense matrix column with percent and tone chip — done.
- `/budget` removed from navigation and routing — done.
- Budget data included in backup and sync — done (`overallMonthlyBudget` and the
  category field both travel with the existing payloads).
- CSV export — not applicable. No CSV export exists for these figures today.

## Related

- Implementation report: [[wiki/features/category-budgets/report-2026-12-01]]
- Predecessor: [[wiki/features/budget-savings-engine/budget-savings-engine]]
- Finance page: [[wiki/features/finance-insights-rebuild/finance-insights-rebuild]]
- Source: [raw/2026-12-01/2026-12-01-budget.md](../../../raw/2026-12-01/2026-12-01-budget.md)

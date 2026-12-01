---
type: Feature
title: "Finance & Insights Rebuild"
description: "Rebuilt /finance as a dark dashboard with a shared year scope, a Salary tab (year-by-year chart, base vs extra split, ledger) and an Insights tab (cashflow, net savings rate, category matrix)."
tags: [feature, frontend, finance, analytics, insights, salary]
created: 2026-12-01
updated: 2026-12-01
status: implemented
sources: ["raw/2026-12-01/2026-12-01-finance.md", "raw/2026-12-01/2026-12-01-finance-refinement.md"]
related: ["wiki/features/analytics-insights/analytics-insights", "wiki/features/car-fleet-analytics/car-fleet-analytics", "wiki/features/responsive-chart-layout/responsive-chart-layout", "wiki/features/dashboard-redesign/dashboard-redesign", "wiki/architecture/store-architecture"]
---

# Feature: Finance & Insights Rebuild

Status: implemented
Priority: high

## Description

`/finance` keeps its two tabs but now shares one year scope across them. The
header holds year pills (every year with data, the current year, and **All
Years**). New transactions are created with the global header button, which
works on every page, so the page has no button of its own. The Salary tab shows
each year's monthly pay on one chart and splits pay into base and extra. The
Insights tab turns the flow data into a cashflow view with a net savings rate.

Every figure is derived from the existing transaction data. No schema or
Firestore field was added.

## Salary tab

- **KPI cards:** average net salary over paid months (with change against the
  previous year), salary total (with the previous-year total), YoY change in € and
  %, and **Bonus & extra**. The last card shows the euro total of extra payments
  for the period, with its share of the salary total underneath.
- **Chart:** one line per calendar year across Jan–Dec, so every year can be
  compared month by month. The selected year is drawn in the primary colour and
  the other years in muted palette colours. Months without salary are gaps. Under
  All Years the chart is the same, since it always shows every year.
  Axis and tooltip values are formatted as euros with thousands separators (e.g.
  `€ 2.100`).
- **Ledger:** month, base, bonus/extra, net total, Δ MoM (or Δ vs previous period
  under All Years), Δ € and Δ % against the same month of the previous year,
  employer/source, and note. The year-over-year columns appear for a selected year
  and compare it with the year before (2026 against 2025, 2025 against 2024). A
  month with no salary the year before shows the € gain with no %. Months with an
  extra payment are highlighted. The footer shows totals, the annual gain or loss,
  and monthly averages.

## Insights tab

- **Display mode:** Compact shows the KPI cards, the summary table and the
  category matrices. Expanded adds the cashflow chart and the income/expense
  donuts.
- **KPI cards:** total income and expenses (each with a monthly average), net
  savings, and the savings rate. The rate is coloured green above 20%, amber from
  10% to 20%, and red below 10%.
- **Summary table:** month, income, expenses, net, rate, and running balance.
- **Category matrix:** one income and one expense table, with categories as rows
  and months as columns. Each row shows monthly average, annual total, and share
  of the flow. Cells do not wrap; the table scrolls sideways when it is wider than
  the screen.

## Implementation Notes

- **Pure helpers:** all arithmetic lives in
  `apps/web/src/components/finance/finance.utils.ts`, which is unit-tested.
  Components only render what it returns.
- **Periods:** a selected year produces 12 months. All Years produces one period
  per calendar year that has data. Every table and matrix uses the same period
  list, so columns line up. The salary chart is the exception: it always uses
  calendar months and one series per year.
- **Extra salary rule:** a `Salario` entry is **extra** only when its subcategory
  is `13-esima`, `14-esima` or `Bonus` (case-insensitive, trimmed). Every other
  subcategory, including `Busta paga`, `Mance`, `Commissioni` and an empty value,
  is base pay. The list is the `EXTRA_SALARY_SUBCATEGORIES` constant. An earlier
  version treated everything except `Busta paga` as extra, which put all base pay
  under "extra" in the ledger.
- **Running balance:** uses the same rule as the previous Insights tables.
  Income counts only from `balanceStartDate`, expenses always count, and transfers
  never move the balance. Reusing this rule keeps "Final balance" consistent with
  the old figures.
- **Averages:** salary averages use months with salary. Income and expense
  monthly averages use months that have activity of that type.
- **Shared styling:** `finance.styles.ts` holds the monospace number style and
  `FinanceShared.tsx` holds the KPI cards, section card, year pills and empty
  state.
- **Removed views:** the Monthly Comparison, Category Bar and Financial Trend
  charts, plus the large-screen chart dialogs, are no longer rendered on `/finance`.
  Net Worth and Account Breakdown are still available in the dashboard account
  detail dialog.

## Requirements (as shipped)

- Year pills for every data year plus **All Years** — done.
- Salary: four KPI cards, year-by-year monthly chart, dense ledger — done.
- Insights: four KPI cards, cashflow with net-savings line, donuts in expanded mode,
  summary table, income and expense category matrices — done.
- Net savings rate with green/amber/red thresholds — done.
- New-transaction action — provided by the global header button on every page.
  The page-level button from the first version was removed on request.
- Design system colours, JetBrains Mono for figures — done via theme tokens.

## Related

- Implementation report: [[wiki/features/finance-insights-rebuild/report-2026-12-01]]
- Predecessor: [[wiki/features/analytics-insights/analytics-insights]]
- Same rebuild pattern: [[wiki/features/car-fleet-analytics/car-fleet-analytics]]
- Source: [raw/2026-12-01/2026-12-01-finance.md](../../../raw/2026-12-01/2026-12-01-finance.md)
- Refinement source: [raw/2026-12-01/2026-12-01-finance-refinement.md](../../../raw/2026-12-01/2026-12-01-finance-refinement.md)

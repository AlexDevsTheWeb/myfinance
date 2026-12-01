---
type: Feature
title: "Finance & Insights Rebuild"
description: "Rebuilt /finance as a dark dashboard with a shared year scope, a Salary tab (base vs bonus, YoY overlay, ledger) and an Insights tab (cashflow, net savings rate, category matrix)."
tags: [feature, frontend, finance, analytics, insights, salary]
created: 2026-12-01
updated: 2026-12-01
status: implemented
sources: ["raw/2026-12-01/2026-12-01-finance.md"]
related: ["wiki/features/analytics-insights/analytics-insights", "wiki/features/car-fleet-analytics/car-fleet-analytics", "wiki/features/responsive-chart-layout/responsive-chart-layout", "wiki/features/dashboard-redesign/dashboard-redesign", "wiki/architecture/store-architecture"]
---

# Feature: Finance & Insights Rebuild

Status: implemented
Priority: high

## Description

`/finance` keeps its two tabs but now shares one year scope across them. The
header holds year pills (every year with data, the current year, and **All
Years**) and a primary **New income / transaction** button that opens the global
drawer. The Salary tab explains pay as base versus bonus. The Insights tab turns
the flow data into a cashflow view with a net savings rate.

Every figure is derived from the existing transaction data. No schema or
Firestore field was added.

## Salary tab

- **KPI cards:** average net salary over paid months (with change against the
  previous year), salary total (with the previous-year total), YoY change in € and
  %, and bonus & extra with its share of salary.
- **Chart:** monthly stacked bars, base salary plus bonus/extra, with a dashed
  line for the previous year. The line is hidden under All Years.
- **Ledger:** month, base, bonus/extra, net total, Δ MoM (or Δ vs previous period
  under All Years), employer/source, and note. Bonus months are highlighted. The
  footer shows totals and monthly averages.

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
  of the flow.

## Implementation Notes

- **Pure helpers:** all arithmetic lives in
  `apps/web/src/components/finance/finance.utils.ts`, which is unit-tested.
  Components only render what it returns.
- **Periods:** a selected year produces 12 months. All Years produces one period
  per calendar year that has data. Every series uses the same period list, so
  charts, tables and matrices stay aligned.
- **Bonus rule:** a `Salario` entry is base pay when its subcategory is `Busta paga`
  or empty. Any other subcategory (`Bonus`, `Mance`, `Commissioni`, `13-esima`,
  `14-esima`) counts as bonus/extra. Before this page, all `Salario` amounts were
  summed without a split.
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
- Salary: four KPI cards, base/bonus chart with YoY overlay, dense ledger — done.
- Insights: four KPI cards, cashflow with net-savings line, donuts in expanded mode,
  summary table, income and expense category matrices — done.
- Net savings rate with green/amber/red thresholds — done.
- Primary new-transaction button opening the global drawer — done.
- Design system colours, JetBrains Mono for figures — done via theme tokens.

## Related

- Implementation report: [[wiki/features/finance-insights-rebuild/report-2026-12-01]]
- Predecessor: [[wiki/features/analytics-insights/analytics-insights]]
- Same rebuild pattern: [[wiki/features/car-fleet-analytics/car-fleet-analytics]]
- Source: [raw/2026-12-01/2026-12-01-finance.md](../../../raw/2026-12-01/2026-12-01-finance.md)

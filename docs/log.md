---
type: Log
title: "YATF Wiki — Update Log"
description: "Chronological append-only record of all wiki operations: ingests, queries, lints, and migrations."
---

# Wiki Log

## Archives

- 2026 entries: [`log/2026.md`](log/2026.md)

---

## [2026-10-26] fix | Feature | TopBar alignment and avatar removal (PR #201)
- The actions cluster (currency, bell, primary CTA) drifted toward the centre: the title is `flex: 1` but capped by `maxWidth`, so it stopped growing before the row was full and the cluster began right after it. Fixed with `margin-left: auto` on the cluster
- Removed the avatar from the bar — it had no action attached
- Verification: tsc clean, build green, 258 tests, lint at the 6E/3W baseline

## [2026-10-26] fix | Feature | One content frame for every page (PR #201)
- Padding differed by page because each page added its own root spacing on top of the layout container: dashboard was full-bleed with `p {xs:2, md:3}`, settings and the ledger inherited `px md:5`, budget added `p` again
- The layout `Container` now owns it for every page (`px/py { xs: 2, md: 3 }` = 16/24px); per-page root padding removed from dashboard, budget, settings, transactions, insights, salary, car, utilities, investments and projections
- Dropped the dead `pageTitle`/`pageDescription` props from `Layout` (the title now lives in `TopBar`)
- Verification: tsc clean, build green, 258 tests, lint at the 6E/3W baseline

## [2026-10-26] report | Feature | Settings grid detail pass v2 (PR #201)
- v2 restated the page already built, so only the deltas were applied: one `+ Nuovo Conto / Carta` CTA with a menu, inset `SALDO INIZIALE` / `PLAFOND` rows on the tiles, cyan section icons and `Appoggio: <account>` on cards
- Deliberately not applied: in-content breadcrumb/title (the title is in the TopBar by request), a duplicate accounts grid in General (accounts have their own tab), `CHECKING`/`BROKER` badges (absent from the Stitch export, no account type in the model), `useSettingsStore` (does not exist)
- Verification: tsc clean, build green, 258 tests, lint at the 6E/3W baseline, docs validator clean


## [2026-11-23] ingest | Feature | Utilities & Consumption page
- Source: `raw/2026-11-23-utilities/2026-11-23-utilities.md` (prompt for a React + MUI v9 `/utilities` rebuild; no screenshot supplied)
- Page rebuilt from two electricity/gas tabs to one view: year pills + utility segmented control + YoY switch, four KPI cards (spend, volume, weighted `€/unit`, fixed-vs-energy share), stacked-bar/dual-axis chart with a bill tooltip, 12-month YoY overlay, and a dense 10-column bill ledger with search, sort, pagination, duplicate/delete and CSV export
- Data model: five **optional** `ITransaction` fields (`utilityType`, `fixedFee`, `energyFee`, `provider`, `meterId`) persisted through the sanitiser, the Firestore converter and the legacy backfill — no migration; bills without `utilityType` are classified from category/subcategory keywords, so existing data appears immediately
- `AddTransactionDrawer` gained supplier, meter and both quotas (one quota derives the other from the total), water (`m³`) support, and a `preset` argument in `useUiStore.openTransactionDrawer` used by the page CTA
- Routing and the module-gated sidebar entry already existed; page titles stay in `TopBar`; all labels live in `locales/{it,en}.json` — the prompt's hard-coded Italian was not copied
- Created [[wiki/features/utilities-consumption-page/utilities-consumption-page]] and [[wiki/features/utilities-consumption-page/report-2026-11-23]]; updated [[wiki/features/add-transaction-drawer/add-transaction-drawer]], both catalogues
- Verification: tsc clean, build green, **301 tests / 17 files**, lint at the 6E/3W baseline, docs validator clean


## [2026-11-23] review | Feature | Single create action (PR #202)
- `/utilities` exposed three controls that opened the same drawer (TopBar CTA, page CTA, floating button). Removed the page CTA and the FAB globally; the TopBar CTA is now route-aware and seeds the bill category on `/utilities`
- New `hooks/useNewTransaction.ts` is the one create action; the mobile header (below 900px, where the TopBar is not rendered) gained the same `+` so removing the FAB does not strand mobile users
- Marked [[wiki/features/quick-actions-fab/quick-actions-fab]] deprecated; flagged the historical FAB claims in the dashboard and sidebar redesign pages
- Updated [[wiki/features/utilities-consumption-page/utilities-consumption-page]], its report and [[wiki/features/add-transaction-drawer/add-transaction-drawer]]
- Verification: tsc clean, build green, **301 tests / 17 files**, lint at the 6E/3W baseline, docs validator clean

## [2026-11-24] ingest | Decision + Plan | SemVer 1.0 and v1.0.0-beta.1
- Source: `raw/2026-11-24-versioning/2026-11-24-versioning.md` (asked to tag `development` as `v1.0.0-beta.1` and inventory the open issues)
- The tag request conflicted with the CalVer release pipeline and with `main` being 53 commits behind `development`; the user chose to switch to SemVer first
- Created [[wiki/decisions/semver-1-0-adoption]] and [[wiki/plans/v1.0.0-beta.1-release]]; rewrote the scheme in [[wiki/architecture/versioning]] and added breaking-change + prerelease baselines to [[wiki/architecture/release-pipeline]]
- `package.json` is now `1.0.0-beta.1`; the release-detection regex now recognises `feat!:` / `fix(scope)!:`, which it previously missed entirely
- Created [[wiki/queries/open-issues-inventory-2026-11-24]]: 26 open issues, 3 close candidates (#127, #137, #123), proposed `v1.0.0-beta.2` / `-beta.3` / `1.0.0`
- Tag and GitHub Release are post-merge steps in the plan; nothing is deployed
- Refreshed [[wiki/features/dashboard-redesign/dashboard-redesign]] with the 2026-10-26 Stitch rebuild (PR #195), stale since June; corrected the Settings rail width to 220px to match `SettingsNav.tsx`
- Verification: tsc clean, build green, **301 tests / 17 files**, lint at the 6E/3W baseline, docs validator clean

## [2026-11-24] report | Plan | v1.0.0-beta.1 release
- Created [[wiki/plans/v1.0.0-beta.1-release-report-2026-11-24]] — status `partially-shipped` (switch shipped, tag deferred)
- Deviations recorded: no tag/Release in the PR, document changelog corrected (Dashboard/marketing/monorepo were missing; `#0B0E14` → `#0B0F17`), regex fix was unrequested but required

## [2026-11-24] ingest | Feature | Car & Fleet Analytics
- Source: `raw/2026-11-24/2026-11-24-car-fleet-en.md` (prompt to rebuild `/car` as a vehicle-scoped fleet page)
- Decisions agreed with the requester: keep tires + manual mileage as a collapsible secondary section; identify vehicles with `vehicleName` + `vehicleType`; add dedicated `liters` / `pricePerLiter`
- Six optional additive `ITransaction` fields, carried through the converter and sanitiser; no migration
- `/car` rebuilt: scope bar (vehicle + year), four KPI cards, dual-axis spend/€-km chart, YoY distance, dense expense ledger with search/type filter/sort/pagination/duplicate/delete/CSV
- Strict isolation: odometer deltas are computed per vehicle; first reading is a baseline, decreasing readings are ignored
- Drawer gained a Vehicle & fuel block; the utility block is hidden for car expenses; `useNewTransaction()` seeds the car preset on `/car`
- Created [[wiki/features/car-fleet-analytics/car-fleet-analytics]]; marked [[wiki/features/car-management-redesign/car-management-redesign]] superseded; updated [[wiki/features/add-transaction-drawer/add-transaction-drawer]]
- The document's `#0B0E14` shell is not the real token — theme uses `#0B0F17`
- Verification: tsc clean, build green, **326 tests / 18 files**, lint 4E/2W (improved from the 6E/3W baseline)

## [2026-11-24] report | Feature | Car & Fleet Analytics
- Created [[wiki/features/car-fleet-analytics/report-2026-11-24]]
- Deviations recorded: PR number assigned by GitHub (not `#204`), data-driven vehicle labels, enum expense types, dashed line via CSS, "fixed fees" = non-fuel car spend, mileage log kept out of the KPIs

## [2026-11-24] review | Feature | Car & Fleet Analytics
- Review found empty KPIs on existing data: distance lives in `carMileage` and old fuel litres in `consumption`, not in the new transaction fields
- Added a **non-additive** legacy fallback for distance and a `consumption` fallback for fuel litres; default period is now the latest year with data; charts show a manual-log note
- Unset `carInitialMileage` (0) now makes the first reading a baseline instead of a huge delta
- Tests 326 → **334 / 18 files**; tsc clean, build green, lint at 4E/2W, docs validator clean

## [2026-11-24] review | Feature | Car & Fleet Analytics (selected vehicle)
- Selecting a named vehicle still showed 0 km: the manual log was only attached to All/Unassigned
- Untagged mileage records now belong to the **primary vehicle** (most-used car); tagged records to their own vehicle; the log is added to transaction distance per vehicle, never for a vehicle that already has odometer deltas
- `ICarMileageRecord` gained an optional `vehicleName`; the Vehicle log can assign readings and shows the effective vehicle
- Tests 334 → **339 / 18 files**; tsc clean, build green, lint 4E/2W, docs validator clean

## [2026-11-24] review | Feature | Car & Fleet Analytics (public transport)
- `Trasporti` alone marked every row as a car expense, so train/metro tickets inflated the spend chart and appeared in the ledger
- `isPublicTransport()` excludes the common modes (IT/EN) even when the `/car` preset set `vehicleType: 'car'`; the legacy fallback now requires a vehicle category **and** a car keyword
- Parking, tolls and rentals stay car costs (`maintenance`); no category or subcategory data change is needed
- Tests 339 → **345 / 18 files**; tsc clean, build green, lint 4E/2W, docs validator clean

## [2026-11-24] review | Feature | Car & Fleet Analytics (type clearing)
- The drawer re-inferred `expenseType` on save and the ledger showed a missing `vehicleType` as `Car`, so clearing type fields looked ineffective
- `expenseType` now accepts the persisted value `none` (explicit no type) and suppresses inference; the drawer offers `Auto (inferred)`, `No type` and a reset action
- A missing `vehicleType` displays as `Not set` instead of the implicit `Car`
- Tests 345 → **350 / 18 files**; tsc clean, build green, lint 4E/2W, docs validator clean

## [2026-11-24] review | Feature | Car & Fleet Analytics (mileage month/year)
- A reading entered on 1 November for October's km could be saved as November (the form month default) or under the page's current year
- The Vehicle log form now has an explicit **Year** select (moves the page year) and a **Month covered** label plus an "Odometer at the end of {{month}} {{year}}" hint; the log row shows the year
- `readNumber` now coerces numeric strings, so a hand-edited `carMileage` record (`"2026"`, `"10"`) is not dropped
- Tests 350 → **351 / 18 files**; tsc clean, build green, lint 4E/2W, docs validator clean

## [2026-11-24] review | Feature | Car & Fleet Analytics (mileage persistence)
- A direct Firestore check showed the last mileage record was September; the October entry was never persisted
- The add was optimistic and kept the row locally on failure, `saveError` was never rendered, and edit/delete rewrote the whole array from stale local state
- Add/update/delete now roll back on failure and surface the error in the Vehicle log; update/delete run in a transaction that reads the latest array; Save is disabled while `isSaving`
- The Firestore fake now returns the transaction callback value, matching the real API
- Tests 351 → **353 / 18 files**; tsc clean, build green, lint 4E/2W, docs validator clean

## [2026-12-01] report | Feature | Finance & Insights rebuild
- Rebuilt `/finance` with a shared year scope (year pills plus All Years) and a new-transaction button
- Salary tab: four KPI cards, base vs bonus/extra stacked bars with a dashed previous-year line, and a dense ledger with MoM deltas and footer totals
- Insights tab: Compact/Expanded display mode, four KPI cards including the net savings rate (green above 20%, amber 10–20%, red below 10%), cashflow chart with net-savings line and donuts, summary table, and income/expense category matrices
- Pure helpers in `components/finance/finance.utils.ts` with 22 unit tests; removed `SalaryPage`, `InsightsPage`, `AnalysisTables`, `FinancialTrendChart` and the two chart dialogs
- Dropped from `/finance`: Monthly Comparison, Category Bar, Financial Trend, and Net Worth / Account Breakdown (still on the dashboard account dialog)
- Tests 353 → **375 / 19 files**; tsc clean, build green, lint 4E/2W (baseline, none in touched files)
- Report: [[wiki/features/finance-insights-rebuild/report-2026-12-01]]

## [2026-12-01] report | Feature | Finance & Insights refinement
- Removed the page-level new-transaction button; the global header button covers all pages
- Bonus & Extra card shows the euro total of extra payments with its share of salary
- Extra salary is now only `13-esima`, `14-esima` and `Bonus`; every other `Salario` subcategory is base (the previous rule put all base pay under extra)
- Salary chart shows one line per year across Jan–Dec under every scope; the previous-year dashed line was removed
- Insights matrix cells no longer wrap, so figures stay on one line
- Tests 375 → **376 / 19 files**; tsc clean, build green, lint 4E/2W (baseline, none in touched files)
- Report updated: [[wiki/features/finance-insights-rebuild/report-2026-12-01]]

## [2026-12-01] report | Feature | Finance & Insights refinement (round 3)
- Salary chart axis and tooltip values now formatted as euros with thousands separators
- Salary ledger gains Δ € and Δ % against the same month of the previous year (current year vs previous, e.g. 2025 vs 2024); the footer shows the annual gain or loss
- `yearOverYear()` helper added with a unit test
- Tests 376 → **377 / 19 files**; tsc clean, build green, lint 4E/2W (baseline, none in touched files)
- Report updated: [[wiki/features/finance-insights-rebuild/report-2026-12-01]]

## [2026-12-01] report | Feature | Category budgets (Option B)
- Optional monthly budget per expense category in Settings, with a reset; overall monthly cap card
- Dashboard Budget Watchlist: per-category rows plus an overall row, green/amber/red progress bars, pacing badges, empty state linking to Settings
- Insights expense matrix gains a **Budget / Speso** column (monthly budget × calendar months elapsed)
- Removed the `/budget` route, nav item, TopBar title, Settings module toggle, the page, its charts and `lib/budgetEngine.ts`; `budgetTargets` data and store kept for the Transactions page bar
- Schema is additive: `ICategory.monthlyBudget` (kept only when set) and `overallMonthlyBudget` on the user doc, backup and sync
- Tests **376 / 19 files** (12 new budget utils + 2 converter); tsc clean, build green, lint 3E/2W (down from 4E/2W, none in new code)
- Report: [[wiki/features/category-budgets/report-2026-12-01]]

## [2026-12-01] fix | Feature | Category budgets — Settings link and budget affordance
- Dashboard empty-state CTA pointed at `/settings` (no such route, blank screen); now `/config?section=expenses`
- Settings reads `section` from the query string and opens the matching panel
- Per-category budget control changed from an unlabeled piggy-bank icon to a labeled **Budget** button; the overall card hints at it
- Build green, tests 376/376, lint unchanged at 3E/2W
- Report updated: [[wiki/features/category-budgets/report-2026-12-01]]

## [2026-12-02] report | Decision | Context budget and knowledge-base sanitization
- Created [[wiki/decisions/context-budget]] and its implementation report
- Created [[wiki/references/knowledge-bundle-schema]] — templates and workflows moved out of `docs/AGENTS.md`
- Rotated `docs/log.md` to a rolling tail; older entries archived in `docs/log/2026.md`
- Added Context Budget rules to root `AGENTS.md`, `.rgignore`, and a `wiki-query` skill
- Removed GSD from `~/.config/opencode`, `~/.opencode`, `~/.claude`, `~/.gemini` and deleted four `.planning/` directories

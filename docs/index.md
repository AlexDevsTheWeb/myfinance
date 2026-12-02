---
type: Index
title: "MyFinance Wiki — Knowledge Bundle Index"
description: "Master catalog of all knowledge pages for the Balancr / MyFinance project. Entry point for agent traversal."
timestamp: 2026-12-02
---

# Wiki Index

*Last updated: 2026-12-02* (Context budget sanitization — see [[wiki/decisions/context-budget]])
*Total pages: 120* — implementation reports live beside their concept page and are not listed here.

---

## Features

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/features/car-management-redesign/car-management-redesign]] | ⚠️ Superseded — June 2026 bento plan, replaced by the fleet analytics rebuild | [`raw/SPEC/SPEC.md`](raw/SPEC/SPEC.md) |
| [[wiki/features/car-fleet-analytics/car-fleet-analytics]] | ✅ Vehicle-scoped `/car` analytics: 4 KPIs, dual-axis spend/€-km, YoY distance, dense ledger, car drawer block | [`raw/2026-11-24/2026-11-24-car-fleet-en.md`](raw/2026-11-24/2026-11-24-car-fleet-en.md) |
| [[wiki/features/finance-insights-rebuild/finance-insights-rebuild]] | ✅ Rebuilt `/finance`: shared year pills, Salary year-by-year chart, base/extra split and ledger, Insights cashflow, net savings rate and category matrices | [`raw/2026-12-01/2026-12-01-finance.md`](raw/2026-12-01/2026-12-01-finance.md) |
| [[wiki/features/category-budgets/category-budgets]] | ✅ Category and overall monthly budgets in Settings, a dashboard Budget Watchlist, and Budget / Speso in the Insights expense matrix; `/budget` UI removed | [`raw/2026-12-01/2026-12-01-budget.md`](raw/2026-12-01/2026-12-01-budget.md) |
| [[wiki/features/transaction-layout-improvement/transaction-layout-improvement]] | ⚠️ **Superseded** — two-column transaction layout with filter + chart on left, replaced by the ledger redesign | [#80](https://github.com/AlexDevsTheWeb/myfinance/issues/80) |
| [[wiki/features/investment-tracking/investment-tracking]] | ✅ ETF portfolio tracking, broker integration, PAC strategy, and asset-vs-expense separation | [`raw/81-tax-refund/81-tax-refund.md`](raw/81-tax-refund/81-tax-refund.md) |
| [[wiki/features/financial-projections/financial-projections]] | ✅ Compound interest simulator with parametric sliders and real-time chart | [`#83`](https://github.com/AlexDevsTheWeb/myfinance/issues/83) |
| [[wiki/features/investment-tracking-guide/investment-tracking-guide]] | 📘 User guide + code analysis — Investment & Projections (EN) | [`raw/FEATURES-GUIDE/FEATURES-GUIDE.md`](raw/FEATURES-GUIDE/FEATURES-GUIDE.md) |
| [[wiki/features/guida-investimenti/guida-investimenti]] | 📘 Guida utente — Investimenti, Proiezioni e Budget (IT) | [`raw/FEATURES-GUIDE.it/FEATURES-GUIDE.it.md`](raw/FEATURES-GUIDE.it/FEATURES-GUIDE.it.md) |
| [[wiki/features/pac-automation/pac-automation]] | ✅ Automated recurring PAC transactions with confirmation UI | [`#89`](https://github.com/AlexDevsTheWeb/myfinance/issues/89) |
| [[wiki/features/responsive-chart-layout/responsive-chart-layout]] | ✅ Salary + Insights: inline charts at ≥2000px, dialog at <2000px | [`raw/responsive-chart-layout/responsive-chart-layout.md`](raw/responsive-chart-layout/responsive-chart-layout.md) |
| [[wiki/features/dynamic-portfolio-chart/dynamic-portfolio-chart]] | 📋 Recompute portfolio chart from current market prices — live valuations | [`#160`](https://github.com/AlexDevsTheWeb/myfinance/issues/160) |
| [[wiki/features/crud-etf-transactions/crud-etf-transactions]] | ✅ Edit/delete ETF transactions with safe cascade recalculation | [`#90`](https://github.com/AlexDevsTheWeb/myfinance/issues/90) |
| [[wiki/features/multi-broker-architecture/multi-broker-architecture]] | ✅ Multi-broker & multi-asset schema refactor with BrokerSelect | [`#91`](https://github.com/AlexDevsTheWeb/myfinance/issues/91) |
| [[wiki/features/historical-snapshots/historical-snapshots]] | ✅ Persistent portfolio history in Firestore subcollection | [`#92`](https://github.com/AlexDevsTheWeb/myfinance/issues/92) |
| [[wiki/features/tax-inflation-modeling/tax-inflation-modeling]] | ✅ Inflation-adjusted projections with real vs nominal toggle | [`#93`](https://github.com/AlexDevsTheWeb/myfinance/issues/93) |
| [[wiki/features/ticker-validation/ticker-validation]] | ✅ Yahoo Finance ticker validation at broker config save | [`#94`](https://github.com/AlexDevsTheWeb/myfinance/issues/94) |
| [[wiki/features/investment-tracking-v3/investment-tracking-v3]] | ✅ V3: Dividend ledger, capital gains tax, cash adjustments, performance prefill | [`#98`](https://github.com/AlexDevsTheWeb/myfinance/issues/98) |
| [[wiki/features/budget-savings-engine/budget-savings-engine]] | ✅ V4: Budget targets, progress tracking, savings rate engine, investment bridge | [`#100`](https://github.com/AlexDevsTheWeb/myfinance/issues/100) |
| [[wiki/features/budget-savings-architecture/budget-savings-architecture]] | ✅ Budget data flow, Firestore schema, store architecture, component tree, charting | [`raw/100-budget-savings-engine/100-budget-savings-engine.md`](raw/100-budget-savings-engine/100-budget-savings-engine.md) |
| [[wiki/features/dashboard-redesign/dashboard-redesign]] | ✅ Dashboard split, account detail dialog, additional charts, overview stat cards | [`#99`](https://github.com/AlexDevsTheWeb/myfinance/issues/99) |
| [[wiki/features/sidebar-redesign/sidebar-redesign]] | ✅ Vertical left sidebar with grouped navigation, collapsible mode, avatar | [`#99`](https://github.com/AlexDevsTheWeb/myfinance/issues/99) |
| [[wiki/features/investment-professional-enhancements/investment-professional-enhancements]] | 📋 Per-ticker pricing, stamp duty, capital losses, fees, privacy mode — **draft** | [`raw/investment-report/investment-report.md`](raw/investment-report/investment-report.md), [`#110`](https://github.com/AlexDevsTheWeb/myfinance/issues/110) |
| [[wiki/features/sidebar-routing-refactor/sidebar-routing-refactor]] | ✅ Sidebar flat links, `/finance` + `/investments` tabbed pages, removed duplicate title | [`#113`](https://github.com/AlexDevsTheWeb/myfinance/issues/113) |
| [[wiki/features/user-configurable-rates/user-configurable-rates]] | ✅ User-configurable inflation & tax rates in Settings > Projections tab | [`raw/103/103.md`](raw/103/103.md) |
| [[wiki/features/error-boundary/error-boundary]] | ✅ React error boundary wrapping the app — catches render crashes | [`#138`](https://github.com/AlexDevsTheWeb/myfinance/issues/138) |
| [[wiki/features/mui-dialogs/mui-dialogs]] | ✅ Native alert()/confirm() replaced with MUI Dialog/Snackbar | [`#138`](https://github.com/AlexDevsTheWeb/myfinance/issues/138) |
| [[wiki/features/loading-states/loading-states]] | ✅ Loading indicators on Dashboard, Transactions, Investments during sync | [`#138`](https://github.com/AlexDevsTheWeb/myfinance/issues/138) |
| [[wiki/features/card-plafond-tracking/card-plafond-tracking]] | ✅ Per-card monthly plafond tracking with configurable cards per account, dashboard utilization, card filter + sort toggle | [`#165`](https://github.com/AlexDevsTheWeb/myfinance/issues/165) |
| [[wiki/features/balancr-branding/balancr-branding]] | ✅ Complete rebrand: YAFT → Balancr, Linked Hexagons logo, new color palette | [`#82`](https://github.com/AlexDevsTheWeb/myfinance/issues/82) |
| [[wiki/features/recurring-card-selection/recurring-card-selection]] | 📋 Card selection (None/credit/debit) on recurring expense templates, propagated to generated transactions — **planned** | [`raw/recurring-card-selection/recurring-card-selection.md`](raw/recurring-card-selection/recurring-card-selection.md) |
| [[wiki/features/recurring-subcollection-scaling/recurring-subcollection-scaling]] | ✅ recurringTransactions migrated to subcollection + Firestore offline persistence enabled | [`#56`](https://github.com/AlexDevsTheWeb/myfinance/issues/56) |
| [[wiki/features/account-deletion/account-deletion]] | ✅ Delete own account + all data (Firestore doc, subcollections, auth) with re-auth guard and confirmation UI | [`#158`](https://github.com/AlexDevsTheWeb/myfinance/issues/158) |
| [[wiki/features/test-infrastructure/test-infrastructure]] | ✅ Vitest test infrastructure — Phase 1 (pure logic) landed: 61 characterization tests, mocked Firebase | [`raw/test-infrastructure/test-infrastructure.md`](raw/test-infrastructure/test-infrastructure.md), [`#127`](https://github.com/AlexDevsTheWeb/myfinance/issues/127) |
| [[wiki/features/first-of-month-recurring/first-of-month-recurring]] | ✅ Recurrent transactions auto-load on the 1st of each month (daily check + back-fill on open) | [`raw/first-of-month-recurring/first-of-month-recurring.md`](raw/first-of-month-recurring/first-of-month-recurring.md) |
| [[wiki/features/dashboard-calendar/dashboard-calendar]] | ✅ Month calendar on the Dashboard with per-day transaction dots + day detail list, live-updating | [`raw/dashboard-calendar/dashboard-calendar.md`](raw/dashboard-calendar/dashboard-calendar.md) |
| [[wiki/features/settings-page-redesign/settings-page-redesign]] | ✅ Settings page rebuilt: sub-sidebar rail, shared entity drawers, draft save/reset, global TopBar, masked-IBAN account tiles, mono figures | [`raw/2026-10-UI-refactor/2026-10-26-settings.md`](raw/2026-10-UI-refactor/2026-10-26-settings.md) |
| [[wiki/features/add-transaction-drawer/add-transaction-drawer]] | ✅ Global right-side drawer for create/edit — 3 type tabs, hero amount, utility + recurring progressive disclosure, single UI-store entry point | [`raw/2026-10-UI-refactor/2026-10-26-add-transaction.md`](raw/2026-10-UI-refactor/2026-10-26-add-transaction.md) |
| [[wiki/features/transaction-ledger-redesign/transaction-ledger-redesign]] | ✅ Full-width `/transactions`: KPI cards, one-row filter toolbar, dense sortable table, CSV export, column toggles, pagination | [`raw/2026-10-UI-refactor/2026-10-26-prompt.md`](raw/2026-10-UI-refactor/2026-10-26-prompt.md) |
| [[wiki/features/marketing-website/marketing-website]] | ✅ Balancr landing page as an isolated `apps/website` workspace — 9 sections, light/dark, pricing model, 59 tests, own hosting site | [`raw/website/website.md`](raw/website/website.md), [`#193`](https://github.com/AlexDevsTheWeb/myfinance/issues/193) |
| [[wiki/features/analytics-insights/analytics-insights]] | ✅ Shared analytics data layer + six chart components on the Insights tab of `/finance`, migrated to MUI X Charts | [`raw/archive/superpowers/2026-05-23-analytics-charts-design.md`](raw/archive/superpowers/2026-05-23-analytics-charts-design.md), [`#37`](https://github.com/AlexDevsTheWeb/myfinance/issues/37) |
| [[wiki/features/localization/localization]] | ✅ Italian + English UI via i18next, browser/localStorage detection, dayjs locale sync, selector in Settings > General | [`raw/archive/gsd/phases/09-language-i18n/`](raw/archive/gsd/phases/09-language-i18n/) |
| [[wiki/features/quick-actions-fab/quick-actions-fab]] | ⚠️ **Deprecated** — floating action button removed (2026-11-23); the shell has one create action (TopBar CTA on desktop, header `+` on mobile) | [`raw/archive/gsd/phases/06-fab-navigation/`](raw/archive/gsd/phases/06-fab-navigation/) |
| [[wiki/features/utilities-consumption-page/utilities-consumption-page]] | ✅ Unified `/utilities` analytics (electricity/gas/water): period + utility filters, unit-rate KPIs, fixed-vs-energy split, dual-axis chart, YoY overlay, dense bill ledger, CSV export | [`raw/2026-11-23-utilities/2026-11-23-utilities.md`](raw/2026-11-23-utilities/2026-11-23-utilities.md) |

## Plans

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/plans/v1.0.0-beta.1-release]] | 🚧 First SemVer milestone: scope, release notes, post-merge tag commands | [`raw/2026-11-24-versioning/2026-11-24-versioning.md`](raw/2026-11-24-versioning/2026-11-24-versioning.md) |
| [[wiki/plans/roadmap]] | Project roadmap with phases, status, and priorities | [`raw/ROADMAP/ROADMAP.md`](raw/ROADMAP/ROADMAP.md) |
| [[wiki/plans/car-redesign-implementation]] | Step-by-step implementation plan for car management redesign | [`raw/PLANS/PLANS.md`](raw/PLANS/PLANS.md) |
| [[wiki/plans/transaction-layout-implementation]] | Implementation plan for transaction page layout restructure | [#80](https://github.com/AlexDevsTheWeb/myfinance/issues/80) |
| [[wiki/plans/investment-tracking-implementation]] | 6-plan implementation for ETF tracking, broker integration, PAC strategy | [`raw/archive/gsd/phases/10-investment-tracking/`](raw/archive/gsd/phases/10-investment-tracking/) |
| [[wiki/plans/explicit-any-removal]] | ✅ Removed all 64 explicit `any` + 18 suppressions across 10 files (7 slices, 0 behaviour change, lint 9E/11W → 7E/3W) | [`raw/fix-YATF-126/fix-YATF-126.md`](raw/fix-YATF-126/fix-YATF-126.md), [`#126`](https://github.com/AlexDevsTheWeb/myfinance/issues/126) |
| [[wiki/plans/monorepo-migration]] | 🚧 5-phase plan to move the frontend into npm workspaces, then add React Native / website / API without breaking CI or production | [`raw/monorepo-migration/monorepo-migration.md`](raw/monorepo-migration/monorepo-migration.md), [`#189`](https://github.com/AlexDevsTheWeb/myfinance/issues/189) |
| [[wiki/plans/monorepo-migration-handoff]] | 🚧 **Session handoff (2026-10-04, addendum 2026-10-05):** Phase 1 shipped to `development`, the `envDir` P0 regression found and fixed; Phase 5 (`apps/website`) moved in afterwards | [`raw/monorepo-migration/envdir-regression.md`](raw/monorepo-migration/envdir-regression.md), [`#189`](https://github.com/AlexDevsTheWeb/myfinance/issues/189) |
| [[wiki/plans/financial-projections-implementation]] | ✅ 3-plan implementation for simulation engine, UI shell, routing + i18n | [`raw/83-financial-projections/83-financial-projections.md`](raw/83-financial-projections/83-financial-projections.md) |
| [[wiki/plans/investment-tracking-v2-enhancements]] | ✅ Phase 12 complete — 6 GSD plans implemented (multi-broker, CRUD, PAC, snapshots, inflation, ticker) | [`raw/archive/gsd/phases/12-investment-tracking-v2/`](raw/archive/gsd/phases/12-investment-tracking-v2/) |
| [[wiki/plans/investment-tracking-v3-implementation]] | ✅ V3 implementation: dividend, tax, cash adjustments, performance prefill | [`#98`](https://github.com/AlexDevsTheWeb/myfinance/issues/98) |
| [[wiki/plans/daily-historical-chart/daily-historical-chart]] | 📋 Research & spec for daily historical chart using ticker price history | [`#160`](https://github.com/AlexDevsTheWeb/myfinance/issues/160) |
| [[wiki/plans/budget-savings-engine-implementation]] | ✅ V4 Budget & Savings Rate implementation: 6 waves, 11 new files, 10 modified | [`#100`](https://github.com/AlexDevsTheWeb/myfinance/issues/100) |
| [[wiki/plans/manual-review-99-implementation]] | ✅ 5-wave plan: bug fixes, padding, account dialog, dashboard charts, sidebar | [`#99`](https://github.com/AlexDevsTheWeb/myfinance/issues/99) |
| [[wiki/plans/backup-restore-data-coverage]] | Plan to add missing budget + investment data to backup/restore | [`raw/101-backup-restore-gaps/101-backup-restore-gaps.md`](raw/101-backup-restore-gaps/101-backup-restore-gaps.md) |
| [[wiki/plans/user-configurable-rates-implementation]] | ✅ 6-step plan — completed | [`raw/103/103.md`](raw/103/103.md) |
| [[wiki/plans/italian-tax-enhancements]] | 📋 Stamp duty (0.20%) + capital losses tracking — 5-wave task breakdown | [`#110`](https://github.com/AlexDevsTheWeb/myfinance/issues/110) |
| [[wiki/plans/go-to-market]] | 🔴 **MAX PRIORITY** — 6-phase SaaS launch plan (quick wins → data security → beta → validate → monetize → cleanup) | [`#138`](https://github.com/AlexDevsTheWeb/myfinance/issues/138) |
| [[wiki/plans/beta-launch-playbook]] | 📋 Phase 2 execution details: disclaimer banner ✅, backup/restore verification ✅, tester invitation template ⬜ | [`raw/beta-launch-playbook/beta-launch-playbook.md`](raw/beta-launch-playbook/beta-launch-playbook.md) |
| [[wiki/plans/56-blite-recurring-migration]] | ✅ B-lite completed: recurring subcollection migration + Firestore offline persistence; virtualization/PWA deferred to launch | [`#56`](https://github.com/AlexDevsTheWeb/myfinance/issues/56) |

## Decisions

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/decisions/typescript-7-upgrade]] | ✅ TS 7.0 Go-rewrite adoption with linting workaround via `@typescript/typescript6` | [`raw/typescript-7-upgrade/`](raw/typescript-7-upgrade/) |
| [[wiki/decisions/chart-migration-mui]] | ✅ Migrated 16 chart components from Recharts to MUI X Charts — theme-aware, phased migration | [`raw/chart-migration/`](raw/chart-migration/) |
| [[wiki/decisions/saas-readiness]] | 🔴 **MAX PRIORITY** — Hard blockers vs ship-as-is: fix 6 critical items, launch, iterate with real users | [`raw/saas-readiness/saas-readiness.md`](raw/saas-readiness/saas-readiness.md) |
| [[wiki/decisions/firestore-rate-limiting]] | 📋 No server-side write rate limiting; client-only app → defer App Check + server-side limiting to paid-tier launch | [`#159`](https://github.com/AlexDevsTheWeb/myfinance/issues/159) |
| [[wiki/decisions/pwa-strategy]] | ⚠️ **SUPERSEDED** (2026-10-04) — PWA prima, Flutter dopo; replaced by [[wiki/decisions/react-native-monorepo]] | [`raw/go-to-market/go-to-market.md`](raw/go-to-market/go-to-market.md) |
| [[wiki/decisions/react-native-monorepo]] | ✅ **React Native + npm workspaces monorepo** for web/mobile/website/backend — rejects nested sub-repos (gitlink trap) and pnpm (breaks `npm ci`) | [`raw/monorepo-migration/monorepo-migration.md`](raw/monorepo-migration/monorepo-migration.md), [`#189`](https://github.com/AlexDevsTheWeb/myfinance/issues/189) |
| [[wiki/decisions/balancr-identity-system]] | ✅ Balancr identity: Linked Hexagons logo, dark palette, gradient system | [`raw/balancr-identity-system/balancr-identity-system.md`](raw/balancr-identity-system/balancr-identity-system.md) |
| [[wiki/decisions/website-as-separate-hosting-target]] | ✅ `apps/website` as a peer workspace with its own Firebase Hosting site — root scripts stay app-only, every deploy pins its target | [`raw/website/website.md`](raw/website/website.md), [`#193`](https://github.com/AlexDevsTheWeb/myfinance/issues/193) |
| [[wiki/decisions/wiki-reorganization]] | ✅ Knowledge bundle moved to `docs/{raw,wiki}` — legacy GSD/OpenSpec/Superpowers material archived, skills consolidated in `.claude/skills/` | [`raw/2026-10-26-cleaning/2026-10-26-cleaning.md`](raw/2026-10-26-cleaning/2026-10-26-cleaning.md) |
| [[wiki/decisions/semver-1-0-adoption]] | ✅ SemVer replaces year-prefixed CalVer from `1.0.0-beta.1`; CalVer tags remain history, breaking detection fixed | [`raw/2026-11-24-versioning/2026-11-24-versioning.md`](raw/2026-11-24-versioning/2026-11-24-versioning.md) |
| [[wiki/decisions/context-budget]] | ✅ Context budget and knowledge-base sanitization — one session per PR, rolling log, trimmed always-loaded schema | [`raw/2026-12-02-context-budget/2026-12-02-context-budget.md`](raw/2026-12-02-context-budget/2026-12-02-context-budget.md) |

## Queries

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/queries/app-review]] | 🔴 Comprehensive app audit: strengths, weaknesses, architecture anti-patterns, improvement suggestions | [`raw/app-review/app-review.md`](raw/app-review/app-review.md) |
| [[wiki/queries/new-user-auth-flow]] | New user registration flow analysis via Google Auth — data isolation, concerns, false alarms | [`raw/new-user-auth-flow/new-user-auth-flow.md`](raw/new-user-auth-flow/new-user-auth-flow.md) |
| [[wiki/queries/open-issues-inventory-2026-11-24]] | 📋 All 26 open issues with summaries, staleness checks and proposed `v1.0.0` milestones | [`raw/2026-11-24-versioning/2026-11-24-versioning.md`](raw/2026-11-24-versioning/2026-11-24-versioning.md) |

## Bugs

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/bugs/car-statistics-year]] | ✅ Car page "Statistics {year}" shows literal `{year}` | [`#99`](https://github.com/AlexDevsTheWeb/myfinance/issues/99) |
| [[wiki/bugs/ticker-persistence]] | ✅ BrokerAccount ticker not persisted; PAC uses brokerId as ticker — **fixed** | [`#108`](https://github.com/AlexDevsTheWeb/myfinance/issues/108) |
| [[wiki/bugs/recurring-transaction-monthofyear]] | ✅ Yearly recurring transactions ignore `monthOfYear` — **fixed** | [`#142`](https://github.com/AlexDevsTheWeb/myfinance/issues/142) |
| [[wiki/bugs/recurring-transaction-duplicates-same-period]] | ✅ `checkRecurring` generates duplicates alongside manual transactions — **fixed** | [`#146`](https://github.com/AlexDevsTheWeb/myfinance/issues/146) |
| [[wiki/bugs/charts-ui]] | ✅ All charts across the app had layout issues: padding, cutoff labels, pie spacing — **fixed** | [`raw/bugs/charts-ui/charts-ui.md`](raw/bugs/charts-ui/charts-ui.md) |
| [[wiki/bugs/card-counter-zero]] | ✅ Card Utilization counter always €0 — reset-day expenses excluded by strict window bounds — **fixed** | [`raw/bugs/card-counter-zero/card-counter-zero.md`](raw/bugs/card-counter-zero/card-counter-zero.md) |
| [[wiki/bugs/broker-transaction-filter]] | ✅ Broker filter shows 0 invested / no holdings — manual ETF transactions never persisted `brokerId` — **fixed** | [`raw/bugs/broker-transaction-filter/broker-transaction-filter.md`](raw/bugs/broker-transaction-filter/broker-transaction-filter.md) |
| [[wiki/bugs/etf-pricing-total-return]] | ✅ Total Return stuck at €0 — price provider dead (yfin.dev); switched to Yahoo with Xetra-first resolution + SWDA→EUNL consolidation — **fixed** | [`raw/bugs/etf-pricing-total-return/etf-pricing-total-return.md`](raw/bugs/etf-pricing-total-return/etf-pricing-total-return.md) |
| [[wiki/bugs/silent-login-errors]] | ✅ Auth failures (popup blocked, wrong password, network) silently swallowed — now localized AlertSnackbar feedback — **fixed** | [`#157`](https://github.com/AlexDevsTheWeb/myfinance/issues/157) |
| [[wiki/bugs/transactions-array-write-back]] | ✅ 5 actions re-wrote full transactions array to dead main-doc field (1 MiB risk + lost renames) — now persisted to subcollection — **fixed** | [`#56`](https://github.com/AlexDevsTheWeb/myfinance/issues/56) |
| [[wiki/bugs/recurring-preload-month-bound]] | ✅ Month not preloaded on the 1st — `checkRecurring` bounded generation at today, not end of month; added future-instance cascades — **fixed** | [`raw/bugs/recurring-preload-month-bound/recurring-preload-month-bound.md`](raw/bugs/recurring-preload-month-bound/recurring-preload-month-bound.md) |
| [[wiki/bugs/firestore-rules-drift]] | ✅ Deployed Firestore rules predated the `recurringTransactions` path — silent permission-denied kept `checkRecurring` from ever running; rules redeployed + client gate/error diagnostics hardened — **fixed** | [`raw/bugs/firestore-rules-drift/firestore-rules-drift.md`](raw/bugs/firestore-rules-drift/firestore-rules-drift.md) |
| [[wiki/bugs/recurring-sync-duplicates]] | ✅ Main-doc snapshots clobbered recurring templates (missing in Settings) and `checkRecurring` generated a ghost beside a manual payment (Verisure 1st/2nd) — **fixed** | [`raw/2026-12-02/2026-12-02-recurring-transactions-fix.md`](raw/2026-12-02/2026-12-02-recurring-transactions-fix.md) |

## Architecture

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/architecture/project-state]] | Current project state, focus, and next steps | [`raw/STATE/STATE.md`](raw/STATE/STATE.md) |
| [[wiki/architecture/tech-stack]] | Full technology stack with versions | [`raw/codebase/STACK.md`](raw/codebase/STACK.md) |
| [[wiki/architecture/codebase-structure]] | Directory layout and file conventions | [`raw/codebase/STRUCTURE.md`](raw/codebase/STRUCTURE.md) |
| [[wiki/architecture/system-architecture]] | System overview, component responsibilities, data flow | [`raw/codebase/ARCHITECTURE.md`](raw/codebase/ARCHITECTURE.md) |
| [[wiki/architecture/external-integrations]] | Firebase, environment config, CI/CD status | [`raw/codebase/INTEGRATIONS.md`](raw/codebase/INTEGRATIONS.md) |
| [[wiki/architecture/versioning]] | Versioning scheme, conventional commits, release pipeline | [`.versionrc`](../.versionrc) |
| [[wiki/architecture/release-pipeline]] | ✅ How code reaches production: blocking CI, `main` branch protection, PR-based releases, **two Firebase Hosting sites** with pinned deploy targets, `main`→`development` sync-back | [`.github/workflows/`](../.github/workflows), [`#185`](https://github.com/AlexDevsTheWeb/myfinance/pull/185), [`#193`](https://github.com/AlexDevsTheWeb/myfinance/issues/193) |
| [[wiki/architecture/monorepo-layout]] | 🚧 `apps/` + `packages/` workspaces — `apps/web` and `apps/website` live — and the couplings that constrain the move | [`raw/monorepo-migration/monorepo-migration.md`](raw/monorepo-migration/monorepo-migration.md), [`raw/website/website.md`](raw/website/website.md), [`#189`](https://github.com/AlexDevsTheWeb/myfinance/issues/189) |
| [[wiki/architecture/testing-status]] | Testing infrastructure — ✅ two Vitest workspaces: 198 tests in `apps/web`, 59 in `apps/website` | [`raw/codebase/TESTING.md`](raw/codebase/TESTING.md), [`raw/website/website.md`](raw/website/website.md) |
| [[wiki/architecture/concerns-and-tech-debt]] | Tech debt, known bugs, security, performance issues | [`raw/codebase/CONCERNS.md`](raw/codebase/CONCERNS.md) |
| [[wiki/architecture/investment-tracking-architecture]] | ✅ Investment data flow, V1+V2 Firestore schema, store architecture, component tree, migration layer | [`raw/archive/gsd/phases/10-investment-tracking/10-RESEARCH.md`](raw/archive/gsd/phases/10-investment-tracking/10-RESEARCH.md) |
| [[wiki/architecture/financial-projections-architecture]] | ✅ Simulation data flow, component tree, design decisions, integration points | [`raw/83-financial-projections/83-financial-projections.md`](raw/83-financial-projections/83-financial-projections.md) |
| [[wiki/architecture/user-settings-data-flow]] | ✅ User settings architecture — Firestore field, store, ComponentTree | [`raw/103/103.md`](raw/103/103.md) |
| [[wiki/architecture/store-architecture]] | ✅ Zustand stores + extracted types/validation/sanitization/backup/sync modules — and the domain-module split that never shipped | [`raw/archive/superpowers/2026-05-03-store-refactor-design.md`](raw/archive/superpowers/2026-05-03-store-refactor-design.md), [`#46`](https://github.com/AlexDevsTheWeb/myfinance/issues/46) |

## Conventions

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/conventions/branch-strategy]] | Git branch rules, naming, PR workflow | — |
| [[wiki/conventions/coding-conventions]] | Naming, imports, error handling, code style | [`raw/codebase/CONVENTIONS.md`](raw/codebase/CONVENTIONS.md) |
| [[wiki/conventions/testing-guide]] | 🧪 How to use the Vitest infrastructure — running, writing, mocking, repo-specific gotchas | [`raw/test-infrastructure/test-infrastructure.md`](raw/test-infrastructure/test-infrastructure.md) |

## References

| Page | Summary | Sources |
|------|---------|---------|
| [[wiki/references/llm-wiki-pattern]] | Karpathy's LLM Wiki pattern — original article | [`raw/original-llm-wiki/original-llm-wiki.md`](raw/original-llm-wiki/original-llm-wiki.md) |
| [[wiki/references/legacy-planning-archive]] | Map of every retired GSD/OpenSpec/Superpowers document to the wiki page that now carries its knowledge, plus what was planned and never shipped | [`raw/archive/README.md`](raw/archive/README.md) |
| [[wiki/references/knowledge-bundle-schema]] | Page templates, ingestion steps, report workflow and log rotation — the on-demand appendix to `docs/AGENTS.md` | — |

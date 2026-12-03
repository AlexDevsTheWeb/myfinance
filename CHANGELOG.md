
### [1.0.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v1.0.0...v1.0.1) (2026-12-03)


* **context:** trim always-loaded schema, rotate log, add context budget ([92e8045](https://github.com/AlexDevsTheWeb/myfinance/commit/92e804585a5da70afea9ec05b1dbe2f8aa453967))
* **recurring:** reconcile ghosts with manual movements and anchor generation by month ([6b66a25](https://github.com/AlexDevsTheWeb/myfinance/commit/6b66a2524fa5c5ecde19b755f6f37ed0f6f55274))
* **settings:** require subcategory and start date on recurring templates ([d58040a](https://github.com/AlexDevsTheWeb/myfinance/commit/d58040a58c985906720bed2cc6dbb4a6d9396429))
* **sync:** stop the main user document from clobbering recurring templates ([2b967d3](https://github.com/AlexDevsTheWeb/myfinance/commit/2b967d3bba7f9aedea2938cdadd4c11db0fbd8e6))
* **wiki:** document the recurring sync and duplicate reconciliation fix ([74ce5ec](https://github.com/AlexDevsTheWeb/myfinance/commit/74ce5ec3e29f4e40a81d7bf340d19c4687832d00))
* **wiki:** point the context-budget decision and report at PR [#209](https://github.com/AlexDevsTheWeb/myfinance/issues/209) ([6a02d1a](https://github.com/AlexDevsTheWeb/myfinance/commit/6a02d1a6a27274c3145fbe18a03cba45f70d6e89))
* **wiki:** point the recurring fix report at PR [#210](https://github.com/AlexDevsTheWeb/myfinance/issues/210) ([5aa62ba](https://github.com/AlexDevsTheWeb/myfinance/commit/5aa62baea8564ba38f72d92ac1568b1e813427f6))

## [1.0.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v1.0.0-beta.1...v1.0.0) (2026-12-01)


* **budget:** add category and overall monthly budget to the data model ([b8fe7f6](https://github.com/AlexDevsTheWeb/myfinance/commit/b8fe7f6eb9d0c86a36484a66660a73000b2f7bc8))
* **budget:** move budgets into settings, dashboard and insights ([86aaa4d](https://github.com/AlexDevsTheWeb/myfinance/commit/86aaa4dd88f41dbf89e50e352decadc293762cc5))
* **budget:** point the watchlist CTA at /config and label the budget control ([91d0dae](https://github.com/AlexDevsTheWeb/myfinance/commit/91d0dae9d112d18dddb724000a4d48ebf76d4489))
* **car:** add optional vehicle fields and the car drawer block ([1a21300](https://github.com/AlexDevsTheWeb/myfinance/commit/1a213003ec0cb66160da0571155fba23f94c956b))
* **car:** allow clearing vehicle and expense type ([cb726e5](https://github.com/AlexDevsTheWeb/myfinance/commit/cb726e5b73f7d721f58c89a4d601cff2ac44a0cd))
* **car:** attribute the manual mileage log to the selected vehicle ([45f88e9](https://github.com/AlexDevsTheWeb/myfinance/commit/45f88e9c1f1aca95c4e1d8142cf45de1dfd2704f))
* **car:** exclude public transport from vehicle running costs ([092f3d2](https://github.com/AlexDevsTheWeb/myfinance/commit/092f3d2b95e4857949b3734b87909e94bb9149e1))
* **car:** fall back to the legacy mileage log for distance ([a83f5a5](https://github.com/AlexDevsTheWeb/myfinance/commit/a83f5a57e832edf621e06d0e3a2218b4670948cc))
* **car:** make the mileage month and year explicit ([c2dac91](https://github.com/AlexDevsTheWeb/myfinance/commit/c2dac91121226c32b1226a15115145116f52dd78))
* **car:** rebuild the page as fleet analytics ([1eb390b](https://github.com/AlexDevsTheWeb/myfinance/commit/1eb390b72d7dd63844836c0efbe8f5f7a4bb1744))
* **car:** surface and recover from failed mileage writes ([ffb05b5](https://github.com/AlexDevsTheWeb/myfinance/commit/ffb05b5de173eba926d70e6005dd63b72b119077))
* **finance:** add pure helpers for the Finance & Insights rebuild ([7737c63](https://github.com/AlexDevsTheWeb/myfinance/commit/7737c63e8f65dfaffa95fbfd78ca423dbbd0c9a1))
* **finance:** add year-over-year columns and euro formatting to the salary view ([121da79](https://github.com/AlexDevsTheWeb/myfinance/commit/121da79d0f0a9c9fefb3713ba80367f69f7afc98))
* **finance:** correct the salary extra rule and refine the salary chart ([4f4f93a](https://github.com/AlexDevsTheWeb/myfinance/commit/4f4f93a4582e695093c64f508a65ae9c3c167d03))
* **finance:** rebuild /finance with shared year scope and new tabs ([291972c](https://github.com/AlexDevsTheWeb/myfinance/commit/291972c01c3b445314e286af8e52827e1435707f))
* **wiki:** document the car fleet analytics rebuild ([17fd611](https://github.com/AlexDevsTheWeb/myfinance/commit/17fd61123550fafdeb71bdcd032759db72c1bd57))
* **wiki:** document the car legacy data fallback ([1a217d1](https://github.com/AlexDevsTheWeb/myfinance/commit/1a217d1e962bf0ea43c875102390c0c278eb2103))
* **wiki:** link the car report to PR [#204](https://github.com/AlexDevsTheWeb/myfinance/issues/204) ([358df22](https://github.com/AlexDevsTheWeb/myfinance/commit/358df22d833695b3026af246fed97d9cb56b0bb3))
* **wiki:** link the finance report to PR [#205](https://github.com/AlexDevsTheWeb/myfinance/issues/205) ([40da666](https://github.com/AlexDevsTheWeb/myfinance/commit/40da666e6b146f5f9dac8b41921e86d281d8ab86))
* **wiki:** point the category budgets report at PR [#206](https://github.com/AlexDevsTheWeb/myfinance/issues/206) ([efa03fd](https://github.com/AlexDevsTheWeb/myfinance/commit/efa03fd106614558845c34bb70af0b15a438c8bb))
* **wiki:** record category budgets and the /budget removal ([8455e53](https://github.com/AlexDevsTheWeb/myfinance/commit/8455e531332ccc26bd554f9c1f855a48433ca709))
* **wiki:** record the clearable car type fields ([a332933](https://github.com/AlexDevsTheWeb/myfinance/commit/a332933a396af0bc0b440b3f3eaa091e16aeda74))
* **wiki:** record the Finance & Insights rebuild ([73b6ade](https://github.com/AlexDevsTheWeb/myfinance/commit/73b6ade316241f9bd933cbb74be147ede752fbd9))
* **wiki:** record the Finance & Insights refinement ([8fb0fe0](https://github.com/AlexDevsTheWeb/myfinance/commit/8fb0fe00902b339644cb9fd5979962e3c4383137))
* **wiki:** record the mileage month/year fix ([853e064](https://github.com/AlexDevsTheWeb/myfinance/commit/853e0641ab76f8aea18f32eb33eb9eb816ad7c0e))
* **wiki:** record the mileage persistence fix ([cabc3ba](https://github.com/AlexDevsTheWeb/myfinance/commit/cabc3ba13a14eec10d7523877a86d2cabd5b105d))
* **wiki:** record the per-vehicle mileage attribution ([5bc3f4b](https://github.com/AlexDevsTheWeb/myfinance/commit/5bc3f4bdda59174b372760b06e58e1842988fd5d))
* **wiki:** record the public transport exclusion ([8b48d9b](https://github.com/AlexDevsTheWeb/myfinance/commit/8b48d9bf4eae65a943b3f8fb4b47bbaf1c8efe80))
* **wiki:** record the salary year-over-year columns ([b1e24fc](https://github.com/AlexDevsTheWeb/myfinance/commit/b1e24fc0ace94835ca3e4de9abba7b09185f26b4))

## [2026.16.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.15.1...v2026.16.0) (2026-10-04)


* add analysis for fix/YATF-126 (replace any types) ([1e1b8f4](https://github.com/AlexDevsTheWeb/myfinance/commit/1e1b8f46ffa51842b188dcf271cf892e95655d90))
* add characterization tests for converters before any-type refactor ([a37d45f](https://github.com/AlexDevsTheWeb/myfinance/commit/a37d45f766ae257f82cd2d0a0874c9161b35ceef))
* add redesign HTML files from stitch for dashboard and transaction form ([ea945c7](https://github.com/AlexDevsTheWeb/myfinance/commit/ea945c721b9d37d442cac3acb4e04985b06c73bb))
* add Vitest config, jsdom environment, and test scripts ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([8ed2803](https://github.com/AlexDevsTheWeb/myfinance/commit/8ed2803a2a1b31f7cfc5a0fcea9e4cfccb37974f))
* allow users to delete their own account and all data ([#158](https://github.com/AlexDevsTheWeb/myfinance/issues/158)) ([d83d9de](https://github.com/AlexDevsTheWeb/myfinance/commit/d83d9de90bee18231c979dfdf68930195541e132))
* budget engine band-edge boundary assertions ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([b5276eb](https://github.com/AlexDevsTheWeb/myfinance/commit/b5276eb24c270bf94b9f9fac8e32d0f9cdcfe913))
* budget engine unit tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([ef5f0b9](https://github.com/AlexDevsTheWeb/myfinance/commit/ef5f0b9464161050d5d76ef1598701e42075a367))
* compound interest utils unit tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([f004b86](https://github.com/AlexDevsTheWeb/myfinance/commit/f004b86fda300aef944f201c70b5e2b60c36133a))
* **dashboard:** equalize chart heights and restore hidden axis labels ([fa7e6e6](https://github.com/AlexDevsTheWeb/myfinance/commit/fa7e6e6929ad18a085e0c662ddb1342517878c5a))
* **dashboard:** month calendar view with live transaction updates ([6e06778](https://github.com/AlexDevsTheWeb/myfinance/commit/6e067789bddea75887399c8e440dba6ce8a1d466))
* **dashboard:** MonthCalendar selected-day list, day switch, live insert, empty state ([9fe04d4](https://github.com/AlexDevsTheWeb/myfinance/commit/9fe04d4d084778cfd40d53d14090b7aa93bac30c))
* **dashboard:** restore 24px section gap above the calendar ([f72a4c8](https://github.com/AlexDevsTheWeb/myfinance/commit/f72a4c87a103de174906df638c137ef354ebfeb4))
* **design:** test infrastructure with Vitest — layered & incremental ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([56a5da0](https://github.com/AlexDevsTheWeb/myfinance/commit/56a5da04d5b361bac2d26c37a5994e22233af478))
* finance validation unit tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([c2a13a9](https://github.com/AlexDevsTheWeb/myfinance/commit/c2a13a9dd8de69b5f5654f75e6ca624fb072c248))
* **firestore:** fall back to in-memory client when IndexedDB unavailable ([#56](https://github.com/AlexDevsTheWeb/myfinance/issues/56)) ([824c134](https://github.com/AlexDevsTheWeb/myfinance/commit/824c1346cda5b4f8ca322f750becfbcec0b9715a))
* ingest Issue [#126](https://github.com/AlexDevsTheWeb/myfinance/issues/126) explicit-any removal into YATF wiki ([327e67c](https://github.com/AlexDevsTheWeb/myfinance/commit/327e67c45d81c3ba09bf7412317a67e8e5618260))
* investment validation unit tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([aca0a33](https://github.com/AlexDevsTheWeb/myfinance/commit/aca0a33898875fe4c805cada50f16cd3239f43ae))
* Phase 2 — Firestore fake + useFinanceStore action tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([2561ee3](https://github.com/AlexDevsTheWeb/myfinance/commit/2561ee36d26b565fe0e61b43ee9e780fe11de147))
* Phase 3 — calcAccruedInterest + useInvestmentStore action tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([479d6d3](https://github.com/AlexDevsTheWeb/myfinance/commit/479d6d393c2cfecc250ae5a14a8175749ce3c8d5))
* Phase 4 — sync hooks + component tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([4b14ea3](https://github.com/AlexDevsTheWeb/myfinance/commit/4b14ea3ea75ef7c702b62562fe0b5ee5adc61fbd))
* pin monthOfYear sanitization boundaries ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([424e33d](https://github.com/AlexDevsTheWeb/myfinance/commit/424e33dce79613400770eb97490782ec00d0cf45))
* **plan:** correct CAGR clamp assertion in Task 6 test ([2ddce5b](https://github.com/AlexDevsTheWeb/myfinance/commit/2ddce5b9963a4e14007e67a1debf3580ff2bb030))
* **plan:** test infrastructure Phase 1 implementation plan ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([c544963](https://github.com/AlexDevsTheWeb/myfinance/commit/c5449635054366553b6808615c1a52ca36ee50f5))
* **recurring:** auto-load recurrent transactions on the 1st of each month ([5d85f44](https://github.com/AlexDevsTheWeb/myfinance/commit/5d85f44bfc78710de226948344fe62d4f49fddf9))
* **recurring:** preload the whole current month instead of stopping at today ([67dad14](https://github.com/AlexDevsTheWeb/myfinance/commit/67dad14f97089c27b252b16a02e171f3cb504e33))
* replace 18 inline any with typed Firestore readers in converters ([d9746f8](https://github.com/AlexDevsTheWeb/myfinance/commit/d9746f85490750f7586e5bc40fbb6187ea619574))
* sanitization unit tests ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([6b6e915](https://github.com/AlexDevsTheWeb/myfinance/commit/6b6e91527ed48d88e9ea2c0e14b1fe8e62dc7c29))
* show localized error feedback on login/auth failures ([#157](https://github.com/AlexDevsTheWeb/myfinance/issues/157)) ([922fefb](https://github.com/AlexDevsTheWeb/myfinance/commit/922fefb4d203238d86f8b290a0e84a4ad60defe2))
* stop first-of-month mount race from throttling recurring generation ([d4a43ab](https://github.com/AlexDevsTheWeb/myfinance/commit/d4a43ab6f506017176e0fd116ebdd5b55dc38407))
* **store:** migrate recurring transactions to subcollection + offline persistence ([#56](https://github.com/AlexDevsTheWeb/myfinance/issues/56)) ([f20161f](https://github.com/AlexDevsTheWeb/myfinance/commit/f20161ff298c63dc577c9998a9ae479394c48e9a))
* **store:** persist category rename/remap to transactions subcollection ([#56](https://github.com/AlexDevsTheWeb/myfinance/issues/56)) ([1f0d390](https://github.com/AlexDevsTheWeb/myfinance/commit/1f0d390afa3572663b74909c080dbecda8970c52))
* **sync:** unify recurring gate and don't burn the session flag on empty templates ([5cda137](https://github.com/AlexDevsTheWeb/myfinance/commit/5cda1371edd24e37b163e876966d9bd8aeb3bbec))
* type AnalysisTables row shapes instead of any[] ([6a4119f](https://github.com/AlexDevsTheWeb/myfinance/commit/6a4119f450e4eca9255b6111d815961eb5240d08))
* type CarPage handlers and model ConfigPage dialogs as a union ([f0289eb](https://github.com/AlexDevsTheWeb/myfinance/commit/f0289ebe22a909d7750a1bf17bf48392b2cb6e91))
* type investment form handlers and drop 2 dead eslint directives ([0f47632](https://github.com/AlexDevsTheWeb/myfinance/commit/0f47632e4438dd95d084518c13db194899bf9631))
* type sanitizers on the canonical doc interfaces, drop 8 dead directives ([1b24245](https://github.com/AlexDevsTheWeb/myfinance/commit/1b24245f8a67f2e53f483b3e5e09b49a1231a0ef))
* type TransactionForm event handlers and share its form state type ([513baf2](https://github.com/AlexDevsTheWeb/myfinance/commit/513baf2db0eae80fe8a8f06f3b4b165dc25fc526))
* typecheck vitest.config.ts in node tsconfig ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([7e53192](https://github.com/AlexDevsTheWeb/myfinance/commit/7e53192b63135f4fdeb5b90592adef45ddae7d1f))
* update fix/YATF-126 analysis status to in-progress ([1267119](https://github.com/AlexDevsTheWeb/myfinance/commit/1267119d022f437301cb83bc86bee32613122382))
* **validation:** reject non-finite amounts that slipped past comparison guards ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([b8b99d0](https://github.com/AlexDevsTheWeb/myfinance/commit/b8b99d0a774b5a8f1e59c9f1d14c9adcc6c1b4f5))
* verify inflation adjustment reduces projected netWorth ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([0a78fcb](https://github.com/AlexDevsTheWeb/myfinance/commit/0a78fcb6dd422bd7e99e1721116b020363eeb447))
* **wiki:** account deletion analysis + feature page, indexes, log ([#158](https://github.com/AlexDevsTheWeb/myfinance/issues/158)) ([493487b](https://github.com/AlexDevsTheWeb/myfinance/commit/493487b82e7542baa4fcb55c6f822b0ba8c9e6f8))
* **wiki:** Firestore rules-drift incident (recurringTransactions path denied) ([1ca69e8](https://github.com/AlexDevsTheWeb/myfinance/commit/1ca69e8aaac9d75723965308778d966c1aef359d)), closes [#56](https://github.com/AlexDevsTheWeb/myfinance/issues/56)
* **wiki:** silent login errors bug — analysis, bug page, cross-links ([#157](https://github.com/AlexDevsTheWeb/myfinance/issues/157)) ([677137b](https://github.com/AlexDevsTheWeb/myfinance/commit/677137bc77a049d38eaa660cfa069d4d6e14b3d9))
* **YATF:** add B-lite scaling plan for recurring subcollection + offline ([#56](https://github.com/AlexDevsTheWeb/myfinance/issues/56)) ([b6b8aa4](https://github.com/AlexDevsTheWeb/myfinance/commit/b6b8aa4c3f7ececd56849419492a91049845b479))
* **YATF:** document Firestore write rate limiting ([#159](https://github.com/AlexDevsTheWeb/myfinance/issues/159)) ([cbdc494](https://github.com/AlexDevsTheWeb/myfinance/commit/cbdc49464dbdfb54c291ad713e089892fd923674))
* **YATF:** mark test-infrastructure feature in-progress until Phases 2-4 ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([7b27752](https://github.com/AlexDevsTheWeb/myfinance/commit/7b27752f2488b20873d9ea9127135337d2af311a))
* **YATF:** record follow-up investigation findings ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([ffb6f4e](https://github.com/AlexDevsTheWeb/myfinance/commit/ffb6f4e50f42e75f3914a63924148456836bc87c))
* **YATF:** test infrastructure Phase 1 wiki ingest ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([4b230c1](https://github.com/AlexDevsTheWeb/myfinance/commit/4b230c1e19fc60ce3182e3ccc86795fcedc3240d))
* **YATF:** testing guide — how to use the Vitest infrastructure ([#127](https://github.com/AlexDevsTheWeb/myfinance/issues/127)) ([a6b2ab7](https://github.com/AlexDevsTheWeb/myfinance/commit/a6b2ab7e558ae83478bb29eaeb824cbd622545f4))
* **YATF:** update wiki for YATF-127 completion — 153 tests across 4 phases ([e81e884](https://github.com/AlexDevsTheWeb/myfinance/commit/e81e884675196b2f4dff6089afa32044432553b5))

### [2026.15.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.15.0...v2026.15.1) (2026-08-03)


* persist brokerId on ETF transactions and migrate legacy data ([7884853](https://github.com/AlexDevsTheWeb/myfinance/commit/78848539159adefa4dcafe754717ecad40f05322))
* use Yahoo Finance for ETF prices and consolidate SWDA/EUNL ticker ([d4d2299](https://github.com/AlexDevsTheWeb/myfinance/commit/d4d229988900fed7d90c9a70f7a9a5a29f3d2dbc))
* **wiki:** broker transaction filter bug — analysis, bug page, cross-links ([bbab075](https://github.com/AlexDevsTheWeb/myfinance/commit/bbab0755f7261a4ca83aae127ff7fb95080e7bd8))
* **wiki:** ETF pricing / Total Return bug — provider switch + ticker consolidation ([61f2afe](https://github.com/AlexDevsTheWeb/myfinance/commit/61f2afe3f9230070b58501b0fc77301782a133f5))

## [2026.15.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.14.0...v2026.15.0) (2026-08-03)


* card selection (None/credit/debit) for recurring expense templates ([975f6e0](https://github.com/AlexDevsTheWeb/myfinance/commit/975f6e01aecee93a84862ba1a4f46491909c44ff))
* card utilization counter now counts reset-day expenses ([#168](https://github.com/AlexDevsTheWeb/myfinance/issues/168)) ([3a34762](https://github.com/AlexDevsTheWeb/myfinance/commit/3a3476223661344e5389dcf25ea021d024c511bb))
* **development:** started fix charts positions ([b7e4f39](https://github.com/AlexDevsTheWeb/myfinance/commit/b7e4f3931c24cde418ea12794876ddfd82d60dcf))
* **wiki:** analyze and ingest card counter bug [#168](https://github.com/AlexDevsTheWeb/myfinance/issues/168) — status fixed ([3413bdb](https://github.com/AlexDevsTheWeb/myfinance/commit/3413bdbecece5641c237c021548c4e74c5478328))
* **wiki:** card selection for recurring expenses — design ingest + feature page ([9ecb1d7](https://github.com/AlexDevsTheWeb/myfinance/commit/9ecb1d7a296334c1c31957a75393972be00a6e99))

## [2026.14.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.13.0...v2026.14.0) (2026-07-26)


* card plafond tracking per account with dashboard utilization and filter ([420cb8d](https://github.com/AlexDevsTheWeb/myfinance/commit/420cb8dabc097c397c5813146b3cdd8c07ad59af))
* **development:** updated openspecs ([dff91e4](https://github.com/AlexDevsTheWeb/myfinance/commit/dff91e49803a48f862df16af88eae4a37e2aa553))

## [2026.13.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.12.0...v2026.13.0) (2026-07-26)


* responsive chart layout + charts UI fixes ([2101382](https://github.com/AlexDevsTheWeb/myfinance/commit/2101382b8811a1ece6b88687fdc38c0e4fa96d98))

## [2026.12.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.11.2...v2026.12.0) (2026-07-19)


* dynamic portfolio chart with per-ticker pricing, snapshot recompute, historical subcollection load, and tooltip fix ([33de84e](https://github.com/AlexDevsTheWeb/myfinance/commit/33de84e32d1b48506959edbf2ae1a38bd70d86d4)), closes [#160](https://github.com/AlexDevsTheWeb/myfinance/issues/160)
* new user auth flow analysis — data isolation verified, 3 GitHub issues created ([#157](https://github.com/AlexDevsTheWeb/myfinance/issues/157), [#158](https://github.com/AlexDevsTheWeb/myfinance/issues/158), [#159](https://github.com/AlexDevsTheWeb/myfinance/issues/159)) ([3c6ea76](https://github.com/AlexDevsTheWeb/myfinance/commit/3c6ea76051c54d9fe85936e49f2cf325b837d36e))
* **wiki:** OKF hardening — templates, pre-commit hook, resource fields, wiki index ([83a22c0](https://github.com/AlexDevsTheWeb/myfinance/commit/83a22c0cc0aa7e737130aee163504f68128a4b01))
* **wiki:** OKF v0.1 compliance — type+description on all 63 pages, 8 subdir indexes, agent traversal protocol ([8e3eb3a](https://github.com/AlexDevsTheWeb/myfinance/commit/8e3eb3ace0da4ad867b7d3e72dc86cfd4fa1714b))

### [2026.11.2](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.11.1...v2026.11.2) (2026-07-18)


* replace old favicon with Balancr linked hexagons SVG ([4a10417](https://github.com/AlexDevsTheWeb/myfinance/commit/4a10417f490cd716b0348f86be58795f82ffc0e1))

### [2026.11.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.11.0...v2026.11.1) (2026-07-18)


* hardcode app title constant instead of env var ([#82](https://github.com/AlexDevsTheWeb/myfinance/issues/82)) ([e0b291c](https://github.com/AlexDevsTheWeb/myfinance/commit/e0b291c5b64a46f5e09e26ea80434c4171036470))
* update wiki with theme migration and UI polish details ([6401f82](https://github.com/AlexDevsTheWeb/myfinance/commit/6401f825c61edcdc3dd2c382eb10424d776fdcb5))

## [2026.11.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.10.4...v2026.11.0) (2026-07-18)


* add beta disclaimer banner to Dashboard ([#149](https://github.com/AlexDevsTheWeb/myfinance/issues/149)) ([c4c83c8](https://github.com/AlexDevsTheWeb/myfinance/commit/c4c83c81885685c1fe29a75a55966d70153d75cd))
* ingest beta-launch-playbook into wiki ([916e210](https://github.com/AlexDevsTheWeb/myfinance/commit/916e210af4103e41d0378e27e1378fcc3bad54e1))
* rebrand YAFT → Balancr with new identity system ([#82](https://github.com/AlexDevsTheWeb/myfinance/issues/82)) ([66e45b3](https://github.com/AlexDevsTheWeb/myfinance/commit/66e45b303d19163c331c7230771e25cf69fb2849)), closes [#0b0f19](https://github.com/AlexDevsTheWeb/myfinance/issues/0b0f19) [#111827](https://github.com/AlexDevsTheWeb/myfinance/issues/111827) [#4364f7](https://github.com/AlexDevsTheWeb/myfinance/issues/4364f7) [#00c9](https://github.com/AlexDevsTheWeb/myfinance/issues/00c9)
* update wiki with [#149](https://github.com/AlexDevsTheWeb/myfinance/issues/149) implementation and [#150](https://github.com/AlexDevsTheWeb/myfinance/issues/150) verification status ([ae54279](https://github.com/AlexDevsTheWeb/myfinance/commit/ae54279b8f985095f9996128e168e6c31b4658e8))

### [2026.10.4](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.10.3...v2026.10.4) (2026-07-16)


* add dedup filter in sub-collection onSnapshot + trace logging ([cb488f9](https://github.com/AlexDevsTheWeb/myfinance/commit/cb488f9480c0796f446272920708461190c4e2ff))
* broaden existsInPeriod dedup to match manual transactions by description+amount ([6fde963](https://github.com/AlexDevsTheWeb/myfinance/commit/6fde963cd89f3b8cf14643292c8b16f9b615199e)), closes [#146](https://github.com/AlexDevsTheWeb/myfinance/issues/146)
* checkRecurring never ran — isInitializing guard blocked UserDoc onSnapshot ([b295a63](https://github.com/AlexDevsTheWeb/myfinance/commit/b295a63c119878d2701104564c3487c5ac27c0a3))
* correct root cause of [#146](https://github.com/AlexDevsTheWeb/myfinance/issues/146) — race condition between onSnapshot listeners ([ab0a789](https://github.com/AlexDevsTheWeb/myfinance/commit/ab0a78940737af7529419d5e77bc833a82068898))
* delete orphaned duplicate documents from Firestore sub-collection ([fd3e96e](https://github.com/AlexDevsTheWeb/myfinance/commit/fd3e96ef7902ef1d3870ea54e97d2af55fc645d3))
* delete orphaned duplicates directly in onSnapshot handler, with hasCleanedOrphans guard ([92b16c4](https://github.com/AlexDevsTheWeb/myfinance/commit/92b16c4d0746ee43832b4f22ed4e6032a9830d4b))
* log isInitializing block fix for [#146](https://github.com/AlexDevsTheWeb/myfinance/issues/146) ([82a34c6](https://github.com/AlexDevsTheWeb/myfinance/commit/82a34c6c8db2bdb6bfe03c2da285d8505e951eb9))
* race condition in checkRecurring causing duplicate generated transactions ([9d5224e](https://github.com/AlexDevsTheWeb/myfinance/commit/9d5224ef573d3366e5acacfc51cde2ff76225aa3))

### [2026.10.3](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.10.2...v2026.10.3) (2026-07-16)


* update wiki with sub-collection write fix for checkRecurring ([5d2f3d8](https://github.com/AlexDevsTheWeb/myfinance/commit/5d2f3d824f41631443f3286f93d5ca21d7ec556b))
* write checkRecurring modified transactions to sub-collection instead of legacy UserDoc field ([5d24aa3](https://github.com/AlexDevsTheWeb/myfinance/commit/5d24aa3f4b5789cd51b2ac4c672c88b271bb7206))

### [2026.10.2](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.10.1...v2026.10.2) (2026-07-16)


* mark [#142](https://github.com/AlexDevsTheWeb/myfinance/issues/142) as fixed in wiki ([a1db3eb](https://github.com/AlexDevsTheWeb/myfinance/commit/a1db3ebe04ea9df8d3aa3162c7cc4ab4d3ab6b69))
* yearly recurring transactions ignore monthOfYear — bug analysis + issue [#142](https://github.com/AlexDevsTheWeb/myfinance/issues/142) ([6ccae5e](https://github.com/AlexDevsTheWeb/myfinance/commit/6ccae5ed67b32baa03dd8aba38068e386bf34b6a))
* yearly recurring transactions now use monthOfYear in checkRecurring() ([d8ddc4f](https://github.com/AlexDevsTheWeb/myfinance/commit/d8ddc4fbc83339f39b83d7251fbf42cfb783ace3)), closes [#142](https://github.com/AlexDevsTheWeb/myfinance/issues/142)

### [2026.10.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.10.0...v2026.10.1) (2026-07-12)

## [2026.10.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.9.0...v2026.10.0) (2026-07-12)


* **119-mui-charts-migration:** openspec ([6e30852](https://github.com/AlexDevsTheWeb/myfinance/commit/6e308528ccbfb5acb6c4dd1d7792d135e5476aaa))
* **119-mui-charts-migration:** openspec ([b363727](https://github.com/AlexDevsTheWeb/myfinance/commit/b363727455c748fd7600826c993908a8f73aee91))
* **119:** migrate recharts to MUI X Charts with gradient area fills ([e86f73e](https://github.com/AlexDevsTheWeb/myfinance/commit/e86f73eef14c1960dab2eccb6fe7feaea96ceed4))
* **138:** backfill reads raw doc (bypass converter) for legacy array migration ([43ec320](https://github.com/AlexDevsTheWeb/myfinance/commit/43ec320ef2d7af950a796f3dd52bbc0ec9660364))
* **138:** Go-to-Market Phase 0 — error boundary, MUI dialogs, loading states ([16de3d5](https://github.com/AlexDevsTheWeb/myfinance/commit/16de3d57d29fcd00835c92619bf4fd046da64bff))
* **138:** isLoading never set to false — setAll drops unrecognized fields in investment store ([f914c6b](https://github.com/AlexDevsTheWeb/myfinance/commit/f914c6b2b0d82ffddfee28cea86cca20a6266b15))
* **138:** mark Phase 0 complete, add PR [#140](https://github.com/AlexDevsTheWeb/myfinance/issues/140), archive OpenSpec ([d61594f](https://github.com/AlexDevsTheWeb/myfinance/commit/d61594f48ccf1470c4b3684744c90ebb208f900d))
* **138:** Phase D — remove legacy transactions array (single user, backups confirmed) ([71284f9](https://github.com/AlexDevsTheWeb/myfinance/commit/71284f955e340acd8566a6e8be76e7295594e6ce))
* **138:** remove extra closing brace in firestore.rules ([cb442d4](https://github.com/AlexDevsTheWeb/myfinance/commit/cb442d40e1f28fdc42ca6883e1ebf8913ffa3887))
* **138:** update plans, handoff, and readiness docs for Phase 1 completion ([599a1e8](https://github.com/AlexDevsTheWeb/myfinance/commit/599a1e86f1c9aac081e2afefbac7fcb92d377fe1))
* **138:** update wiki — Phase 1.1 sub-collection migration complete, PR [#141](https://github.com/AlexDevsTheWeb/myfinance/issues/141) ([46112c3](https://github.com/AlexDevsTheWeb/myfinance/commit/46112c36c06fc0a1b0355e9a254cc66d73351717))
* add MarkPlot and showMark for single-point portfolio chart visibility ([5071d6c](https://github.com/AlexDevsTheWeb/myfinance/commit/5071d6c76ac08d707ea49fe4697cfae344c10e3e))
* **development:** wiki + priorities ([4410a23](https://github.com/AlexDevsTheWeb/myfinance/commit/4410a23116ad2c7fae5e8ab9bb6a825690aaa7c9))
* Phase 1 — recurring dedup, PAC state persistence ([414caf7](https://github.com/AlexDevsTheWeb/myfinance/commit/414caf7b99a5781fe06f1a9a43e571c6c7744fd5)), closes [#138](https://github.com/AlexDevsTheWeb/myfinance/issues/138)
* refresh codebase map, ingest openspec decisions, update wiki ([8bbf33d](https://github.com/AlexDevsTheWeb/myfinance/commit/8bbf33d0c5b69500808d7f2623250ee5f23a22ec))
* restructure YATF wiki — raw/ subfolders, wiki/ pages, feature folders ([5ed8c4b](https://github.com/AlexDevsTheWeb/myfinance/commit/5ed8c4bf774797e6bb75466538c5ebb1104d99a1))
* upgrade TypeScript 6.0.3 → 7.0.1-rc (Corsa Go rewrite) ([113d81a](https://github.com/AlexDevsTheWeb/myfinance/commit/113d81a5fe045e8f263ae068d180ee1d650fb584))
* **YATF-138:** openspec update ([7f302a1](https://github.com/AlexDevsTheWeb/myfinance/commit/7f302a1866ed59163210485facd30b91c6bc9ec0))
* **YATF-138:** transaction sub-collection migration (Phases A-C) ([c5478c0](https://github.com/AlexDevsTheWeb/myfinance/commit/c5478c0950492b806fd83caf8407cd01fecef751))

## [2026.9.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.8.2...v2026.9.0) (2026-07-05)


* **103:** added gitignore ([cc01a35](https://github.com/AlexDevsTheWeb/myfinance/commit/cc01a35e37bf8f1f83275aaf9aac19cce78ae3e7))
* **103:** last fixes ([bf1019b](https://github.com/AlexDevsTheWeb/myfinance/commit/bf1019bf2fbc4d4bf37aa24697d85a2d93511a2c))
* **development:** new nvmrc ([50a32c0](https://github.com/AlexDevsTheWeb/myfinance/commit/50a32c0dfdc530745701d687d3372c02371290a8))
* **develpment:** fix gitignore ([203b615](https://github.com/AlexDevsTheWeb/myfinance/commit/203b61581bc5e2be944f86d5cfea5ea9adcb299f))
* ingest analysis for user-configurable inflation/tax rates (fix [#103](https://github.com/AlexDevsTheWeb/myfinance/issues/103)) ([676df52](https://github.com/AlexDevsTheWeb/myfinance/commit/676df527f97263f3a396a6030a5b6dae2770ff14))
* log ConfigPage tab reorganization ([585965b](https://github.com/AlexDevsTheWeb/myfinance/commit/585965bf00a25897f700d299c5fd69c19d84bc32))
* move broker accounts from InvestmentPage to ConfigPage > Accounts ([fcfd817](https://github.com/AlexDevsTheWeb/myfinance/commit/fcfd817e9ec57f6b5caed3a513a2ff92c42acd6f))
* persist BrokerAccount ticker and fix PAC transaction ticker resolution ([33b9ccd](https://github.com/AlexDevsTheWeb/myfinance/commit/33b9ccd36c54e57b284e7624e26a00adfd92c70e)), closes [#108](https://github.com/AlexDevsTheWeb/myfinance/issues/108)
* reorganize ConfigPage tabs by domain family ([0eea7f4](https://github.com/AlexDevsTheWeb/myfinance/commit/0eea7f47465f84d990a434679b0d79cc34e66a64))
* user-configurable inflation and tax rates for projections ([#103](https://github.com/AlexDevsTheWeb/myfinance/issues/103)) ([f6c36c8](https://github.com/AlexDevsTheWeb/myfinance/commit/f6c36c8715acd84edf8b75658062dd1f1df6d62c))

### [2026.8.2](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.8.1...v2026.8.2) (2026-07-03)


* **development:** new issues and navbar navigation ([0c2b551](https://github.com/AlexDevsTheWeb/myfinance/commit/0c2b55188f5bbdbed25808d0f279d3b3294a7704))

### [2026.8.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.8.0...v2026.8.1) (2026-06-30)


* add missing budget and investment data to backup/restore ([94f68a8](https://github.com/AlexDevsTheWeb/myfinance/commit/94f68a820f69820d41153ea96e07561bee26bfbb))
* checkout PR head and continue-on-error for Firebase deploy ([4bd1e31](https://github.com/AlexDevsTheWeb/myfinance/commit/4bd1e31ef2c4e3badc9e9d3385303d286ed0a086))
* skip Firebase PR preview when no source code changes ([7185baa](https://github.com/AlexDevsTheWeb/myfinance/commit/7185baadf4c046e6910d5e410446c81ae4b9e98f))
* use explicit channelId and 30d expiry for Firebase PR preview ([f426ebd](https://github.com/AlexDevsTheWeb/myfinance/commit/f426ebdbfc22b39a9454afe5c651187a45298519))

## [2026.8.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.7.0...v2026.8.0) (2026-06-28)


* add CAGR analysis for Dynamic Performance Prefill (Wave 4) ([df0e5f0](https://github.com/AlexDevsTheWeb/myfinance/commit/df0e5f0c4c475009dd8de7efbc4a76d1a10a3ae3))
* add V3 planning artifacts (dividend, tax, performance) ([ac18909](https://github.com/AlexDevsTheWeb/myfinance/commit/ac18909e04bdd979b8b74c29317180c1d16a6cda))
* implement Budget & Savings Rate Engine (V4) — full /budget module ([53970d4](https://github.com/AlexDevsTheWeb/myfinance/commit/53970d4c5e17d4dcf1cd1e6c948340fc04e61bd8)), closes [#100](https://github.com/AlexDevsTheWeb/myfinance/issues/100) [#100](https://github.com/AlexDevsTheWeb/myfinance/issues/100)
* implement Dynamic Performance Prefill (Wave 4) ([11b5b49](https://github.com/AlexDevsTheWeb/myfinance/commit/11b5b496d798e064b0349a0b6ff5ef2f73848e35))
* implement V3 dividend, cash adjustment, and tax tracking features ([e56819c](https://github.com/AlexDevsTheWeb/myfinance/commit/e56819cfb7890a40d9eaabfc3678c5e0686d2e1e))
* update FEATURES-GUIDE (EN/IT) with V3 features - adjustments, dividends, tax, performance prefill ([0838521](https://github.com/AlexDevsTheWeb/myfinance/commit/083852186d67c05a65242fda0682a5dd0d2b3542))
* update FEATURES-GUIDE and wiki with Budget module guide + implementation status ([4d9e715](https://github.com/AlexDevsTheWeb/myfinance/commit/4d9e7151d97d216ffd62c6f1c698149a0eee84b9))
* update index.md with V3 implementation status ([642c10c](https://github.com/AlexDevsTheWeb/myfinance/commit/642c10c11533f788704aa0af5aa099b8b05b5bd7))
* update wiki — mark manual review [#99](https://github.com/AlexDevsTheWeb/myfinance/issues/99) as completed ([06feb93](https://github.com/AlexDevsTheWeb/myfinance/commit/06feb930ac7e954726fca48d71cf00944719bc2b))
* **YATF-99:** enrich dashboard with module overview stat cards ([b7cda29](https://github.com/AlexDevsTheWeb/myfinance/commit/b7cda295b1d9ae710a18ff83011b9bbd569a26c1))
* **YATF-99:** sidebar improvements — transactions link, collapsible mode, avatar ([cac51e9](https://github.com/AlexDevsTheWeb/myfinance/commit/cac51e9e3b7f5fa8ff41dc571c070b12a053edac))
* **YATF-99:** Wave 1 — i18n bugfix, hardcoded strings, wiki ingestion ([b6b7074](https://github.com/AlexDevsTheWeb/myfinance/commit/b6b70741c24e3388cd0aa2996c1fe11f95cc8863)), closes [#99](https://github.com/AlexDevsTheWeb/myfinance/issues/99)
* **YATF-99:** Wave 2 — reduce card padding to 12px across all components ([5285b66](https://github.com/AlexDevsTheWeb/myfinance/commit/5285b661cdbe49b5c8e4f89084c7599821116fd2))
* **YATF-99:** Wave 3 — Account Detail Dialog ([a6eb836](https://github.com/AlexDevsTheWeb/myfinance/commit/a6eb836fdce96d4c85bf19315db73187486c0064))
* **YATF-99:** Wave 4 — dashboard charts, remove TransactionTable ([1c0d038](https://github.com/AlexDevsTheWeb/myfinance/commit/1c0d038e0d91fbd6aeda71b4407acc0a23edbc6f))
* **YATF-99:** Wave 5 — vertical sidebar navigation ([212b8d8](https://github.com/AlexDevsTheWeb/myfinance/commit/212b8d85ec9baaf01cacdc82226637aaabc7b6ec))

## [2026.7.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.6.0...v2026.7.0) (2026-06-27)


* **10-01:** add investment data types, schema, and converter ([0985226](https://github.com/AlexDevsTheWeb/myfinance/commit/098522684ae5a53b1c8b1d02775c7f038ba3b953))
* **10-02:** create investment store with CRUD, validation, sanitization, and sync ([f969e77](https://github.com/AlexDevsTheWeb/myfinance/commit/f969e777966ab08ae507fa2361d4fe5601e18e46))
* **10-03:** support transfer type in TransactionForm and TransactionModal ([c2c2f8b](https://github.com/AlexDevsTheWeb/myfinance/commit/c2c2f8bbf9c3beb190b55c233c1786650482888f))
* **10-04,10-05:** broker settings modal and portfolio page ([5a7bbf1](https://github.com/AlexDevsTheWeb/myfinance/commit/5a7bbf1a86cb7dc80323148660b4850eadc33561))
* **10-06:** market data hook, routing, nav, and i18n ([519d294](https://github.com/AlexDevsTheWeb/myfinance/commit/519d294f573a81e9ebe8fcc5b55200cfc8156738))
* **12-01:** add broker CRUD actions, selectedBrokerId, PAC state fields, and migration hook ([15fb5d6](https://github.com/AlexDevsTheWeb/myfinance/commit/15fb5d6935625d732c5542ed61a0108493bee5b7))
* **12-01:** add BrokerAccount and AssetHolding types, update defaults and converters ([0b49be8](https://github.com/AlexDevsTheWeb/myfinance/commit/0b49be844b097e21293d961f5842e100d9d335c4))
* **12-01:** add self-check results to SUMMARY.md ([8be35c9](https://github.com/AlexDevsTheWeb/myfinance/commit/8be35c9db70c45180c1764636c139e38f4d3e946))
* **12-01:** add validateBrokerAccount, sanitizeBrokerAccount, and barrel exports ([4f96573](https://github.com/AlexDevsTheWeb/myfinance/commit/4f965732d2a5c6e84399dcc66ce68d38e8ba49c0))
* **12-01:** complete multi-broker schema refactor plan ([8971e67](https://github.com/AlexDevsTheWeb/myfinance/commit/8971e675835792b59eb7a0c745aff04ca3427e46))
* **12-02:** complete multi-broker UI layer plan ([a5c7060](https://github.com/AlexDevsTheWeb/myfinance/commit/a5c706057f716ce9c45a0f7b5ccdc49426318400))
* **12-02:** create BrokerSelect component and rewrite BrokerSettingsModal for multi-broker CRUD ([fa77b8e](https://github.com/AlexDevsTheWeb/myfinance/commit/fa77b8e9432f6941c2ea402260ea0991d63a1290))
* **12-02:** refactor usePortfolio for per-broker and aggregated portfolio computation ([5881008](https://github.com/AlexDevsTheWeb/myfinance/commit/588100847823684f6e7430d95a1f3ec9920007e4))
* **12-02:** update InvestmentPage with BrokerSelect, multi-ticker market data, i18n keys ([580ccf9](https://github.com/AlexDevsTheWeb/myfinance/commit/580ccf932776cfb913591c661ed1e2bb5bb559f3))
* **12-04:** add Firestore rules for portfolio_history subcollection and store triggers ([8e14e86](https://github.com/AlexDevsTheWeb/myfinance/commit/8e14e8697eb554d3d5470ed08a33022342c1c8c8))
* **12-04:** add locale keys for snapshot feature ([7d005d4](https://github.com/AlexDevsTheWeb/myfinance/commit/7d005d4fb5d16a7db36752d07f45710996fc2d78))
* **12-04:** complete historical snapshots subcollection plan ([b7bdf56](https://github.com/AlexDevsTheWeb/myfinance/commit/b7bdf56c4793068111dbb69ada5ef20358196675))
* **12-04:** create useHistoricalSnapshots hook with subcollection write and daily debounce ([242e1d0](https://github.com/AlexDevsTheWeb/myfinance/commit/242e1d006d37ce7560fc46bf8c5e04cd33e6af59))
* **12-05:** add ticker validation and integrate into BrokerSettingsModal + i18n ([a8519c2](https://github.com/AlexDevsTheWeb/myfinance/commit/a8519c2cb414e1e123eb7d8ac85281b615646981))
* **12-05:** complete PAC automation and ticker validation plan ([a55f5fb](https://github.com/AlexDevsTheWeb/myfinance/commit/a55f5fb225a61a28aaf3f15b5287386c35ea9b87))
* **12-05:** create PacConfirmationDialog and add PAC badge to InvestmentPage ([15925ec](https://github.com/AlexDevsTheWeb/myfinance/commit/15925ec99b791430711945e365a08e92639f5ce4))
* **12-05:** create usePacAutomation hook with day check and pending transaction generation ([17df984](https://github.com/AlexDevsTheWeb/myfinance/commit/17df98477ef25ba5b809e852091b39f5915e37df))
* **12-06:** add inflation fields and inflation-adjusted projection computation ([acb9f78](https://github.com/AlexDevsTheWeb/myfinance/commit/acb9f78485edf5acf0421eb12b3af081a4da1c80))
* **12-06:** add inflation toggle to useProjections hook and ProjectionControls ([110b1d6](https://github.com/AlexDevsTheWeb/myfinance/commit/110b1d6cb5b44bb02ccc7b98e41cf5b4108f8f06))
* **12-06:** add inflation-adjusted chart line, real capital card, and locale keys ([7b701ad](https://github.com/AlexDevsTheWeb/myfinance/commit/7b701ad2b10dbbb8076a94a5731bda3cbddaefe7))
* **12-06:** complete inflation-adjusted projections plan ([3bd8a43](https://github.com/AlexDevsTheWeb/myfinance/commit/3bd8a433e5ea9084847a9272bf3ac2e82ff04a82))
* **12-06:** complete inflation-adjusted projections plan ([dbbca33](https://github.com/AlexDevsTheWeb/myfinance/commit/dbbca33a7957f0c859ff48abc7a7c61346fbbb02))
* **12-investment-tracking-v2-03:** add edit mode to EtfTransactionModal with pre-fill and brokerId field ([c260880](https://github.com/AlexDevsTheWeb/myfinance/commit/c260880b1af9c4b306ad561b7d539952a4a3db9f))
* **12-investment-tracking-v2-03:** add Edit/Delete action column to HoldingsTable ([2584442](https://github.com/AlexDevsTheWeb/myfinance/commit/25844425a61a96898af6a96f18204daaad1a9875))
* **12-investment-tracking-v2-03:** complete Transaction CRUD plan summary ([d537f0f](https://github.com/AlexDevsTheWeb/myfinance/commit/d537f0ff940873caa763442104a4aab69293a89d))
* **12-investment-tracking-v2-03:** implement safe delete cascade and add CRUD locale keys ([f7fa171](https://github.com/AlexDevsTheWeb/myfinance/commit/f7fa171c28240bd9f640a8d9a3866614cc2651ad))
* **12-investment-tracking-v2:** create 6 phase plans for V2 enhancements ([1068741](https://github.com/AlexDevsTheWeb/myfinance/commit/1068741e944e732c457d76d8d5e3a9cfa4e5eeb2))
* add Financial Projections feature wiki pages (from GH [#83](https://github.com/AlexDevsTheWeb/myfinance/issues/83)) ([a2cfe96](https://github.com/AlexDevsTheWeb/myfinance/commit/a2cfe96f07f8e03ed2c97ef059d9dec3cc95dc1e))
* add missing Italian translations and fix language detection (YATF-i18n) ([6016acc](https://github.com/AlexDevsTheWeb/myfinance/commit/6016acc1432a9dcef59d7edd701a745800ec3fe6))
* complete Phase 12 planning with GSD — CONTEXT, RESEARCH, 6 plans, verification ([7ed0990](https://github.com/AlexDevsTheWeb/myfinance/commit/7ed0990ce94870ebab794d938b0c056ebeed834a)), closes [#89](https://github.com/AlexDevsTheWeb/myfinance/issues/89) [-#94](https://github.com/AlexDevsTheWeb/-/issues/94)
* **config:** add investment tracking toggle and update wiki status ([6e218d1](https://github.com/AlexDevsTheWeb/myfinance/commit/6e218d101644d44a85ff5ba336d9bda77b402571))
* **development:** obsidian ([c68d9a8](https://github.com/AlexDevsTheWeb/myfinance/commit/c68d9a8e6142759534b3c237813a13ae00852076))
* **Development:** obsidian ([4a43de0](https://github.com/AlexDevsTheWeb/myfinance/commit/4a43de0e4cd4d2064845c0a74119fb9e0e173305))
* financial projections with compound interest simulator ([#83](https://github.com/AlexDevsTheWeb/myfinance/issues/83)) ([285f12d](https://github.com/AlexDevsTheWeb/myfinance/commit/285f12ddf9d19b29ae2d190a68fe822695e8526f))
* ingest feature guides and UX improvements into wiki ([93256c8](https://github.com/AlexDevsTheWeb/myfinance/commit/93256c84e4fa85c833ac6d0c1811b944408f8a41))
* ingest Phase 11 implementation into wiki ([1b6b91a](https://github.com/AlexDevsTheWeb/myfinance/commit/1b6b91abaa198a439c756fcf49bdf26c927b23f0)), closes [#88](https://github.com/AlexDevsTheWeb/myfinance/issues/88)
* ingest Phase 12 implementation results into wiki — 6 features promoted to implemented, plan completed ([6b1da70](https://github.com/AlexDevsTheWeb/myfinance/commit/6b1da7030711c0ea8ecde11627604231d50171dc))
* ingest Phase 12 plans into wiki index ([9a88c93](https://github.com/AlexDevsTheWeb/myfinance/commit/9a88c93eac81914f25dbfe06f7bb0cfa9a124fe2))
* investment tracking — wiki ingest, Phase 10 planning (6 plans, 4 waves) ([7de76a4](https://github.com/AlexDevsTheWeb/myfinance/commit/7de76a45f0302157ddb61f1a55a77d4bd980304c))
* **phase-12-investment-tracking-v2:** obsidian and wiki ([508d7da](https://github.com/AlexDevsTheWeb/myfinance/commit/508d7dade00a868ab599594d025b92478f9dde22))
* update FEATURES-GUIDE (EN/IT) and wiki with Phase 12 enhancements ([fbbec05](https://github.com/AlexDevsTheWeb/myfinance/commit/fbbec05bbee0c33ff6175975262b64c112b05271))
* update STATE.md and ROADMAP.md for Phase 12 completion ([f165264](https://github.com/AlexDevsTheWeb/myfinance/commit/f165264cdf619e3d41b97b94251dcb99a3d34032))

## [2026.6.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.5.0...v2026.6.0) (2026-06-22)


* add dedicated branch-strategy wiki page ([fc331f0](https://github.com/AlexDevsTheWeb/myfinance/commit/fc331f0204885bc51f9149b352bd58d5a575d8b1))
* add design spec for transaction layout improvement (YATF-80) ([84f63fe](https://github.com/AlexDevsTheWeb/myfinance/commit/84f63fe13789b6db80d669004202a7ce1239a8d0))
* add LLM Wiki for persistent project knowledge base ([687ada0](https://github.com/AlexDevsTheWeb/myfinance/commit/687ada0555dba55f03cd0650218e5936d1e57cab))
* make pie chart height dynamic to prevent legend clipping (YATF-80) ([5d5098b](https://github.com/AlexDevsTheWeb/myfinance/commit/5d5098b3cf84d21ce356e13cf1d1e74206321e3d))
* restrict PR preview deploys to main-only; document CI/CD and versioning ([0d7f518](https://github.com/AlexDevsTheWeb/myfinance/commit/0d7f5182e53cb37cd7ff5221831550f0390274e4))
* restructure transactions page into two-column layout (YATF-80) ([63fca9f](https://github.com/AlexDevsTheWeb/myfinance/commit/63fca9f960de44e6bbac3ea8524dc312e455199f))

## [2026.5.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.4.2...v2026.5.0) (2026-05-23)


* add adapterLocale to DatePicker and remove redundant LocalizationProvider wrappers ([382e1c6](https://github.com/AlexDevsTheWeb/myfinance/commit/382e1c6662ee26427827bb1f6f442b8ce28be8df))
* add analytics charts design spec and implementation plan ([b1932e5](https://github.com/AlexDevsTheWeb/myfinance/commit/b1932e5d48fd13d5c3239130a46b83ca1e5c157d))
* add implementation plans for branches 2-4 ([16f1f49](https://github.com/AlexDevsTheWeb/myfinance/commit/16f1f499bd587f04544843428fffdaaa571df264))
* add Insights page with all analytics charts ([#37](https://github.com/AlexDevsTheWeb/myfinance/issues/37)) ([da3dbda](https://github.com/AlexDevsTheWeb/myfinance/commit/da3dbda99e4d0e932c19999782b7741f556be3c8))
* add net worth/account charts to dashboard and spending pie to transactions ([#37](https://github.com/AlexDevsTheWeb/myfinance/issues/37)) ([f426a51](https://github.com/AlexDevsTheWeb/myfinance/commit/f426a51d61f507fea05e814f7e9891e4648abbd8))
* add shared analytics layer with hooks and chart components ([#37](https://github.com/AlexDevsTheWeb/myfinance/issues/37)) ([6e63a83](https://github.com/AlexDevsTheWeb/myfinance/commit/6e63a83e6cbf57648bbb6a68039536a81491c517))
* add spending insights charts to Analysis page ([#37](https://github.com/AlexDevsTheWeb/myfinance/issues/37)) ([a9495ef](https://github.com/AlexDevsTheWeb/myfinance/commit/a9495ef98dd1b8b150f28c202ae81ec518632c44))
* **analysis:** add spending insights charts to Analysis page ([15a0147](https://github.com/AlexDevsTheWeb/myfinance/commit/15a0147c0ad4fbcd3f4287aa4f7787b0cd07fe05))
* **analytics:** add AccountBreakdownChart component ([cbd7e55](https://github.com/AlexDevsTheWeb/myfinance/commit/cbd7e5528a89b4bffc0a2d3c9260a3ec1a7da3cb))
* **analytics:** add analytics types ([6afb089](https://github.com/AlexDevsTheWeb/myfinance/commit/6afb089171292282372d208fe93c82a37e1f2a42))
* **analytics:** add AnalyticsFilters component ([14c2c9a](https://github.com/AlexDevsTheWeb/myfinance/commit/14c2c9ac21e60e8009276395b37326b5033f664a))
* **analytics:** add barrel exports, fix tooltip formatter types ([6d93ccf](https://github.com/AlexDevsTheWeb/myfinance/commit/6d93ccf2386948c102f9df145fa8d4e0e90b93ff))
* **analytics:** add CategoryBarChart component ([bc5dd72](https://github.com/AlexDevsTheWeb/myfinance/commit/bc5dd72a0487b0dadc7c9a225b7bcfc707232e58))
* **analytics:** add CategoryPieChart component ([d33594b](https://github.com/AlexDevsTheWeb/myfinance/commit/d33594b42b8ee2bf4f90bffdb64902c93b14caaf))
* **analytics:** add MonthlyComparisonChart component ([65fea90](https://github.com/AlexDevsTheWeb/myfinance/commit/65fea90d696c131d065c7c3bedec4b6af905ba29))
* **analytics:** add NetWorthChart component ([59446df](https://github.com/AlexDevsTheWeb/myfinance/commit/59446df792214c4cec3853aa29c5013157bc21e0))
* **analytics:** add useAccountBreakdown hook ([f06ae97](https://github.com/AlexDevsTheWeb/myfinance/commit/f06ae97c890d362f5393564bdb686c44432ea28e))
* **analytics:** add useCategoryBreakdown hook ([dedc076](https://github.com/AlexDevsTheWeb/myfinance/commit/dedc076abd400d676c8899d9844dbb14cf9fc237))
* **analytics:** add useMonthlyComparison hook ([d9fa8e1](https://github.com/AlexDevsTheWeb/myfinance/commit/d9fa8e1bc33ef826d7e0796795b3e7aaf25b7b8d))
* **analytics:** add useNetWorth hook ([da44a5d](https://github.com/AlexDevsTheWeb/myfinance/commit/da44a5ded931cbfdc4377987b611331467f0a1f6))
* **analytics:** fix net worth monthly filter using cursor instead of start ([838b1ab](https://github.com/AlexDevsTheWeb/myfinance/commit/838b1ab07096ff4bb0acb9160bab1d1c77b60ce9))
* **analytics:** remove unused categories dep, use const for filtered ([6928f53](https://github.com/AlexDevsTheWeb/myfinance/commit/6928f532cbbcbc7350f5632c6c31d33ebb36f9f7))
* **analytics:** rename interfaces with I prefix per codebase convention ([c135d16](https://github.com/AlexDevsTheWeb/myfinance/commit/c135d1656771f1f916a62061a673ec9f0c0888ae))
* compact chart layouts — 3 per row on Insights, side-by-side on Dashboard ([4fb99bd](https://github.com/AlexDevsTheWeb/myfinance/commit/4fb99bd04791ac2fc6eab10bd15a01de3eb0769d))
* **dashboard:** add net worth and account breakdown charts ([a86eff6](https://github.com/AlexDevsTheWeb/myfinance/commit/a86eff6a0eb9fb2b1d9861b5d496bfe8484f091c))
* don't import dayjs/en locale — it clobbers localizedFormat plugin's formats ([d4bb772](https://github.com/AlexDevsTheWeb/myfinance/commit/d4bb7725f46bbecb9b39a4ed44cb604ab0efa561))
* **insights:** add /insights route ([831328a](https://github.com/AlexDevsTheWeb/myfinance/commit/831328af3f469da5eb7e8014bd39f96742fdcb8b))
* **insights:** add Insights nav link to drawer and dropdown ([94bcd99](https://github.com/AlexDevsTheWeb/myfinance/commit/94bcd9906c633d1bc0d4790f14622f069f7d4630))
* **insights:** add Insights page with all analytics charts ([a6d3943](https://github.com/AlexDevsTheWeb/myfinance/commit/a6d3943c1dfefe3f99850a129a44135c312bed7a))
* merge Analysis page into Insights, remove duplicate charts ([e04fda5](https://github.com/AlexDevsTheWeb/myfinance/commit/e04fda5df73abcdab771bff2e613a3d98ff662f9))
* put net worth and account breakdown on same row ([2e13593](https://github.com/AlexDevsTheWeb/myfinance/commit/2e135934b1b52a38861442ea7019a7c19e23ed39))
* **transactions:** add spending pie chart sidebar ([a88685f](https://github.com/AlexDevsTheWeb/myfinance/commit/a88685f0b820f2a5c3f3a95f7503041ce7b984d6))
* two-column layout for Insights page — tables left, charts right ([bd6bbf6](https://github.com/AlexDevsTheWeb/myfinance/commit/bd6bbf66399f3f7d764b0713ed51807888f1e40b))

### [2026.4.2](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.4.1...v2026.4.2) (2026-05-17)


* **ci:** version bump workflow now handles Firebase deployment to avoid race condition ([75417ac](https://github.com/AlexDevsTheWeb/myfinance/commit/75417ac58ae190e4e48c741c3f67ab46d8821a8a))

### [2026.4.1](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.4.0...v2026.4.1) (2026-05-17)


* **build:** ignore version.ts so it's regenerated on each build ([021c780](https://github.com/AlexDevsTheWeb/myfinance/commit/021c78015b7be8c61c2c985251af17f883d2ce15))
* **ci:** match conventional commits with scope like fix(build): ([087cd7c](https://github.com/AlexDevsTheWeb/myfinance/commit/087cd7c6cc0502dd871d4289624daea4d907d62a))

## [2026.4.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.3.0...v2026.4.0) (2026-05-17)


* **ci:** get latest tag for release creation ([c3aae1e](https://github.com/AlexDevsTheWeb/myfinance/commit/c3aae1e798d20c4021df537668971080185fa39a))
* **ci:** use full refspec for main branch push ([d5ab717](https://github.com/AlexDevsTheWeb/myfinance/commit/d5ab717d7f7a5e243ca3196aa72879e729288517))
* test version bump release creation ([2b8ee5d](https://github.com/AlexDevsTheWeb/myfinance/commit/2b8ee5df97beb40c13d86a072ad579c89a4d1d14))

## [2026.3.0](https://github.com/AlexDevsTheWeb/myfinance/compare/v2026.2.1...v2026.3.0) (2026-05-17)


* **46-massive-store-refactor:** first extraction of defaults ([b329a0e](https://github.com/AlexDevsTheWeb/myfinance/commit/b329a0ecc2297ad61dbe7f6392f56179bc9a0b80))
* **46-massive-store-refactor:** more improvements ([abcd4a9](https://github.com/AlexDevsTheWeb/myfinance/commit/abcd4a9693bd28beacc1d0b72313b2b48f00b59d))
* **46-massive-store-refactor:** started store refactoring ([46471ba](https://github.com/AlexDevsTheWeb/myfinance/commit/46471baff6bb5ed04d2c18294f3fc7dd80100a6a))
* **46:** complete store refactor - extraction + bug fixes ([2ed3298](https://github.com/AlexDevsTheWeb/myfinance/commit/2ed329804d0adc43752989606ec93120eeecc301))
* add store refactor design spec ([435f8e0](https://github.com/AlexDevsTheWeb/myfinance/commit/435f8e00a0fee8b94387f41f79003e98903c27ff))
* add store refactor implementation plan ([1d52816](https://github.com/AlexDevsTheWeb/myfinance/commit/1d5281657807b3b2a17cb0f25fd9eadcecc12a22))
* **ci:** add contents write permission for version bump push ([be3d6e1](https://github.com/AlexDevsTheWeb/myfinance/commit/be3d6e1038ccf842be85b6760084a3bbd680c140))
* **ci:** configure git user in version-bump workflow ([dd4325c](https://github.com/AlexDevsTheWeb/myfinance/commit/dd4325ca8529d2138c2b38570dc857531a7fa2ea))
* **ci:** use push trigger on main with conventional commit check ([354047b](https://github.com/AlexDevsTheWeb/myfinance/commit/354047b86294d319e6f0c59d1de4f36e09735153))
* **ci:** version bump runs on PR to main instead of development ([3620c1d](https://github.com/AlexDevsTheWeb/myfinance/commit/3620c1d85d740609c08d5e0d005ffcf020b94bc0))
* **deps:** upgrade to MUI v9 - migrate deprecated props to slotProps ([749a415](https://github.com/AlexDevsTheWeb/myfinance/commit/749a41532ab76b2beb40067728b829f83edf9cf8))
* **development:** fix build pipeline ([5229ab4](https://github.com/AlexDevsTheWeb/myfinance/commit/5229ab4a2bef76a44890aca8f3c0e8960c0c3a3c))
* **development:** fixing errors on version bump and build ([3274901](https://github.com/AlexDevsTheWeb/myfinance/commit/3274901171910f3959e3dc02cede60694844a55f))
* extract types to src/store/types/ ([895ddc2](https://github.com/AlexDevsTheWeb/myfinance/commit/895ddc22b7b0f7006eb8a3f08aa92dc51bb49e84))
* extract types to src/store/types/ ([858bbea](https://github.com/AlexDevsTheWeb/myfinance/commit/858bbea97bffcc24d65d05ec71a661729943e82d))
* **locales:** remove duplicate keys from en.json ([5c74946](https://github.com/AlexDevsTheWeb/myfinance/commit/5c74946317f7f6318332936448656df0e1434570))
* map existing codebase ([a759c6a](https://github.com/AlexDevsTheWeb/myfinance/commit/a759c6aaf56ff7e231b256d4d5ed855ea8bea565))
* move validation to separate folder ([3ba9d15](https://github.com/AlexDevsTheWeb/myfinance/commit/3ba9d15b41d6763d762d78ef1290d60ec49fd54a))

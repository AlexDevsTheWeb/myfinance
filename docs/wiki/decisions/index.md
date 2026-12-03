---
type: Index
title: "Decisions — Index"
description: "Architecture Decision Records (ADRs) and trade-off analyses."
timestamp: 2026-11-24
---

# Decisions

Architecture Decision Records (ADRs) and trade-off analyses.

## Pages

| Concept | Description |
|---------|-------------|
| [[wiki/decisions/balancr-identity-system|balancr-identity-system]] | Balancr visual identity: Linked Hexagons logo, dark palette, and gradient system. |
| [[wiki/decisions/chart-migration-mui|chart-migration-mui]] | Migration of 16 chart components from Recharts to MUI X Charts for theme-awareness. |
| [[wiki/decisions/firestore-rate-limiting|firestore-rate-limiting]] | No server-side write rate limiting; client-only app → defer App Check + server-side limiting to paid-tier launch. |
| [[wiki/decisions/pwa-strategy|pwa-strategy]] | ⚠️ SUPERSEDED — PWA-first mobile strategy before Flutter; replaced by the React Native monorepo decision. |
| [[wiki/decisions/react-native-monorepo|react-native-monorepo]] | ✅ React Native + npm workspaces monorepo for web/mobile/website/backend. Rejects nested sub-repos and pnpm. |
| [[wiki/decisions/saas-readiness|saas-readiness]] | Hard blockers vs ship-as-is analysis: fix 6 critical items, launch, iterate with real users. |
| [[wiki/decisions/typescript-7-upgrade|typescript-7-upgrade]] | TypeScript 7.0 Go-rewrite adoption with ESLint linting workaround via @typescript/typescript6. |
| [[wiki/decisions/website-as-separate-hosting-target|website-as-separate-hosting-target]] | ✅ `apps/website` is a peer workspace with its own Firebase Hosting site; root scripts stay app-only and every deploy names its target. |
| [[wiki/decisions/wiki-reorganization|wiki-reorganization]] | ✅ Knowledge bundle moved to `docs/{raw,wiki}`; legacy GSD/OpenSpec/Superpowers material archived; agent skills consolidated in `.claude/skills/`. |
| [[wiki/decisions/semver-1-0-adoption|semver-1-0-adoption]] | ✅ SemVer replaces year-prefixed CalVer from `1.0.0-beta.1`; CalVer tags remain history, breaking-change detection fixed. |
| [[wiki/decisions/context-budget|context-budget]] | ✅ Cap agent context cost: one session per PR, rolling log, trimmed always-loaded schema, search-before-read rules. |

# OpenCode Prompt: Audit & Fix Recurring Transactions (Dashboard Calendar, Settings & Store)

## Objective
Investigate, diagnose, and fix the state and display discrepancies in **Recurring Transactions** across **Settings** (`/config?section=recurring`), **Dashboard** (Calendar & Movements & Schedules widget), and the **Transaction Ledger** (`/ledger`).

---

## Reported Issues & Symptoms

1. **Duplicate Entries in Dashboard / Calendar**:
   - **Symptom**: "Abbonamento Verisure" (and potentially other items) appears **twice** in the Dashboard Calendar and "Movements & Schedules" list (e.g., once on the 1st of the month and once on the 2nd).
   - **Discrepancy**: In the **Transaction Ledger** (`/ledger`), it exists as only **one** real transaction. In **Settings** (`/config?section=recurring`), the template appears only **once**.

2. **Missing Recurring Templates in Settings**:
   - **Symptom**: Newly added recurring transactions (e.g., "Regalo Natale Papà e Mamma") appear in the Transactions list and Calendar, but **do not appear in the Settings page** where recurring templates are managed.
   - **Discrepancy**: Creating a recurring transaction via the global Drawer or inline form is failing to sync/register the parent template in the `recurringTransactions` / `recurringTemplates` state, or creates an orphaned transaction flag.

---

## Technical Audit & Root Cause Analysis Tasks for OpenCode

### 1. Investigate the Recurring Virtual Projection & Calendar Logic (`dashboard.utils.ts` / `calendar.utils.ts`)
- **Off-by-One / Timezone Date Shift**:
  - Check how `dayOfMonth` / `monthOfYear` or `startDate` are parsed with `dayjs()`. If a template date is created or parsed in UTC vs local time, midnight boundaries can push a projected date from the 1st to the 2nd.
- **Double Counting (Real Transaction + Virtual Projection)**:
  - Check how the Dashboard calendar merges **actual recorded transactions** (`ITransaction`) with **projected virtual recurring instances** (`recurringTransactions`).
  - If a real transaction has already been generated or recorded for the current month, the projection algorithm MUST match it (via `recurringLinkId` or matching `templateId` + month/year) and NOT generate a duplicate virtual entry.
  - Verify if "Abbonamento Verisure" is being rendered once as an actual transaction and once as an un-linked virtual projection.

### 2. Investigate Recurring Creation & Sync in the Drawer (`AddTransactionDrawer.tsx` / `useFinanceStore.ts`)
- **Missing Template Registration**:
  - Trace what happens when a user toggles "Ricorrente" in the `AddTransactionDrawer`.
  - Ensure the workflow creates BOTH:
    1. The parent recurring template in `recurringTransactions` (or the Firestore recurring subcollection).
    2. The current initial transaction instance (if applicable) linked via `recurringLinkId`.
  - Fix any code path where saving a recurring transaction only sets `isRecurring: true` on the transaction object without saving the template to `recurringTransactions` store state.

### 3. Audit Settings Page Rendering & Data Fetching (`SettingsPage.tsx` / `RecurringTemplatesCard.tsx`)
- Verify how the **Recurring Templates** panel in `/config?section=recurring` reads state:
  - Is it reading from `useFinanceStore((state) => state.recurringTransactions)`?
  - Does it handle both subcollection documents and legacy array structures properly?
  - Ensure all active recurring templates appear in the list regardless of how or when they were created.

### 4. Implement Self-Healing & Diagnostic Utility (`recurring.utils.ts`)
- Build a pure helper function `auditAndDeduplicateRecurring()` with unit tests:
  - Deduplicate ghost projections in the calendar generator.
  - Reconcile orphaned transactions tagged as recurring.
  - Standardize timezone handling for recurring execution dates (`dayjs.utc` or local midnight normalization).

---

## Verification & Quality Standards

1. **Unit Tests**:
   - Add unit tests in `components/dashboard/dashboard.utils.test.ts` covering:
     - Calendar projection matching when an actual transaction already exists for the month.
     - Timezone offset handling for recurring dates on the 1st of the month.
   - Add unit tests in `store/sanitization/recurring.test.ts` for recurring template creation round-trips.

2. **Build & Typecheck**:
   - Run `npx tsc -b` (0 type errors).
   - Run `npm test` (all tests passing).
   - Run `npm run build` (successful production build).

3. **Implementation Report**:
   - Produce a detailed implementation report documenting the exact root causes discovered and the fixes applied.

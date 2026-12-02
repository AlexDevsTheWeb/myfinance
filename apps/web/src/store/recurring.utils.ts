/**
 * Pure helpers for recurring templates.
 *
 * `checkRecurring` used to inline both the occurrence loop and the duplicate
 * cleanup, which made two classes of bug easy to miss:
 *
 * - the loop advanced a *cursor date* and then re-derived the target day from
 *   it, so a template whose `startDate` was later in the month than its
 *   `dayOfMonth` skipped every occurrence (the cursor stayed "after" the target
 *   forever);
 * - "already generated" only looked at transactions carrying a
 *   `recurringLinkId`, so a movement the user had recorded manually never
 *   counted as covering the period and a ghost instance was generated next to
 *   it (the Verisure 1st/2nd duplicate).
 *
 * Everything here is pure and date-explicit so it can be unit tested.
 */
import dayjs from 'dayjs';
import type { RecurringTransaction, Transaction } from './useFinanceStore';

/** Defensive bound: a monthly scan never needs more than a century. */
const SCAN_GUARD = 1200;

type DeletedInstance = { recurringLinkId: string; date: string };

/** Monthly period (`YYYY-MM`) or yearly period (`YYYY`) key for a template. */
export function recurringPeriodKey(template: RecurringTransaction, date: string): string {
  const value = dayjs(date);
  if (template.frequency === 'yearly') return String(value.year());
  return `${value.year()}-${String(value.month() + 1).padStart(2, '0')}`;
}

function scheduledDay(template: RecurringTransaction): number {
  const raw = Number.isFinite(template.dayOfMonth) ? Math.round(template.dayOfMonth) : 1;
  return Math.min(31, Math.max(1, raw));
}

/**
 * Every scheduled occurrence of `template` between `from` and `to`, inclusive.
 *
 * The iteration is anchored on calendar months, not on `startDate`, so a
 * template created on the 20th for the 1st still produces the 1st of the next
 * month. Days that do not exist in a month clamp to the last day (31 → 30/28).
 */
export function recurringOccurrences(
  template: RecurringTransaction,
  from: string,
  to: string,
): string[] {
  const start = dayjs(template.startDate);
  const fromDate = dayjs(from);
  const endDate = dayjs(to);
  if (!start.isValid() || !fromDate.isValid() || !endDate.isValid()) return [];
  if (endDate.isBefore(fromDate, 'day')) return [];

  const frequency = template.frequency === 'yearly' ? 'yearly' : 'monthly';
  const dayOfMonth = scheduledDay(template);
  const startMonth = start.month();
  const yearlyMonth =
    frequency === 'yearly'
      ? template.monthOfYear != null && template.monthOfYear >= 1 && template.monthOfYear <= 12
        ? template.monthOfYear - 1
        : startMonth
      : null;

  const out: string[] = [];
  let cursor = start.startOf('month');
  let guard = 0;

  while (!cursor.isAfter(endDate, 'month') && guard++ < SCAN_GUARD) {
    if (yearlyMonth !== null && cursor.month() !== yearlyMonth) {
      cursor = cursor.add(1, 'month');
      continue;
    }

    const target = cursor.date(Math.min(dayOfMonth, cursor.daysInMonth()));
    const withinTemplate =
      !target.isBefore(start, 'day') &&
      (!template.endDate || !target.isAfter(dayjs(template.endDate), 'day'));

    if (withinTemplate && !target.isBefore(fromDate, 'day') && !target.isAfter(endDate, 'day')) {
      out.push(target.format('YYYY-MM-DD'));
    }

    cursor = cursor.add(1, 'month');
  }

  return out;
}

/**
 * First month that still needs scanning.
 *
 * The checkpoint is rounded down to the start of its month so a stale or
 * mid-month value written by older versions can never skip an occurrence.
 */
export function recurringScanStart(template: RecurringTransaction): string {
  const start = dayjs(template.startDate).startOf('month');
  if (!template.lastGeneratedUpTo) return start.format('YYYY-MM-DD');

  const checkpoint = dayjs(template.lastGeneratedUpTo).startOf('month');
  if (!checkpoint.isValid()) return start.format('YYYY-MM-DD');
  return (checkpoint.isAfter(start) ? checkpoint : start).format('YYYY-MM-DD');
}

/** Has the user explicitly deleted this template's occurrence for the period? */
export function isPeriodDeleted(
  template: RecurringTransaction,
  date: string,
  deleted: DeletedInstance[],
): boolean {
  const key = recurringPeriodKey(template, date);
  return deleted.some(
    (entry) =>
      entry.recurringLinkId === template.id &&
      recurringPeriodKey(template, entry.date) === key,
  );
}

const normalizeDescription = (value: string): string =>
  value.trim().toLowerCase().replace(/\s+/g, ' ');

/**
 * Is `transaction` a manual record of this template's movement?
 *
 * Matches on type, account and normalised description only. Amount is
 * deliberately ignored: utility bills and other variable charges rarely match
 * the template amount, and the goal is "does a real movement already cover this
 * period", not "is it an exact copy". Linked (generated) transactions never
 * count as manual matches.
 */
export function matchesRecurringTemplate(
  transaction: Transaction,
  template: RecurringTransaction,
): boolean {
  if (transaction.recurringLinkId) return false;
  if (transaction.type !== template.type) return false;
  if (transaction.accountId !== template.accountId) return false;
  return normalizeDescription(transaction.description) === normalizeDescription(template.description);
}

export interface RecurringAuditInput {
  templates: RecurringTransaction[];
  transactions: Transaction[];
}

export interface RecurringAuditResult {
  /** Transactions after duplicate removal and manual-movement adoption. */
  transactions: Transaction[];
  /** Ids of manual transactions that were linked to their template. */
  adoptedIds: string[];
  /** Ids of auto-generated transactions removed as duplicates. */
  removedIds: string[];
  /** `${templateId}|${period}` keys that already have an occurrence. */
  coveredPeriods: Set<string>;
}

const byDateThenId = (a: Transaction, b: Transaction): number =>
  a.date.localeCompare(b.date) || a.id.localeCompare(b.id);

/**
 * Reconcile recurring templates with the transaction ledger.
 *
 * Rules, in order:
 * 1. Two generated instances for the same template and the same date are race
 *    artefacts: keep the first, drop the rest.
 * 2. When a period has a generated instance and a manual movement, keep the
 *    manual movement (the ledger is the source of truth), link it to the
 *    template and drop the generated ghost. This is the self-healing step for
 *    the "Verisure on the 1st and the 2nd" duplicate.
 * 3. A manual movement in a period with no generated instance is linked so
 *    future runs do not create a ghost for that period.
 *
 * Only transactions created by `checkRecurring` are ever removed; a user-entered
 * movement is never deleted by this function.
 */
export function auditAndDeduplicateRecurring({
  templates,
  transactions,
}: RecurringAuditInput): RecurringAuditResult {
  const templateById = new Map(templates.map((template) => [template.id, template]));
  const removedIds = new Set<string>();
  const adoptedTemplateByTransaction = new Map<string, string>();
  const coveredPeriods = new Set<string>();

  // 1. Identical (template, date) pairs are duplicates of the same occurrence.
  const seenOccurrences = new Set<string>();
  for (const transaction of transactions) {
    if (!transaction.recurringLinkId) continue;
    if (!templateById.has(transaction.recurringLinkId)) continue;
    const key = `${transaction.recurringLinkId}|${transaction.date}`;
    if (seenOccurrences.has(key)) removedIds.add(transaction.id);
    else seenOccurrences.add(key);
  }

  // 2. Reconcile each template period with manual movements.
  for (const template of templates) {
    const linkedByPeriod = new Map<string, Transaction[]>();
    const manualByPeriod = new Map<string, Transaction[]>();

    for (const transaction of transactions) {
      if (removedIds.has(transaction.id)) continue;

      if (transaction.recurringLinkId === template.id) {
        const period = recurringPeriodKey(template, transaction.date);
        const list = linkedByPeriod.get(period) ?? [];
        list.push(transaction);
        linkedByPeriod.set(period, list);
      } else if (matchesRecurringTemplate(transaction, template)) {
        const period = recurringPeriodKey(template, transaction.date);
        const list = manualByPeriod.get(period) ?? [];
        list.push(transaction);
        manualByPeriod.set(period, list);
      }
    }

    for (const period of linkedByPeriod.keys()) {
      coveredPeriods.add(`${template.id}|${period}`);
    }

    for (const [period, manual] of manualByPeriod) {
      const keep = [...manual].sort(byDateThenId)[0];
      adoptedTemplateByTransaction.set(keep.id, template.id);
      coveredPeriods.add(`${template.id}|${period}`);

      // The ledger already has the real movement: drop the generated ghost(s).
      for (const ghost of linkedByPeriod.get(period) ?? []) {
        removedIds.add(ghost.id);
      }
    }
  }

  const adoptedIds = [...adoptedTemplateByTransaction.keys()];
  const nextTransactions = transactions
    .filter((transaction) => !removedIds.has(transaction.id))
    .map((transaction) => {
      const templateId = adoptedTemplateByTransaction.get(transaction.id);
      return templateId ? { ...transaction, recurringLinkId: templateId } : transaction;
    });

  return {
    transactions: nextTransactions,
    adoptedIds,
    removedIds: [...removedIds],
    coveredPeriods,
  };
}

import dayjs from 'dayjs';
import type { Transaction } from '../../store/useFinanceStore';
import type { FinanceScope } from '../finance/finance.utils';

/**
 * Pure helpers for category and overall monthly budgets.
 *
 * A budget is active only when it is a positive number. Spending counts expense
 * transactions only, so income and transfers never reduce a budget.
 */

export type BudgetTone = 'good' | 'warn' | 'bad' | 'none';
export type PacingState = 'ahead' | 'onTrack';

export interface MonthPacing {
  day: number;
  daysInMonth: number;
  start: string;
  end: string;
  elapsedPct: number;
}

export function isActiveBudget(amount: number | null | undefined): amount is number {
  return typeof amount === 'number' && Number.isFinite(amount) && amount > 0;
}

/** Parses the budget field text: blank, zero or invalid input means "no budget". Accepts a decimal comma. */
export function parseBudgetInput(value: string): number | null {
  const parsed = Number(value.trim().replace(',', '.'));
  return value.trim() !== '' && Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/** Share of the budget already spent, or `null` when there is no active budget. */
export function budgetRatio(spent: number, budget: number | null | undefined): number | null {
  if (!isActiveBudget(budget)) return null;
  return spent / budget;
}

/** Under 80% is green, 80% up to and including 100% is amber, above 100% is red. */
export function budgetTone(spent: number, budget: number | null | undefined): BudgetTone {
  const ratio = budgetRatio(spent, budget);
  if (ratio === null) return 'none';
  if (ratio < 0.8) return 'good';
  if (ratio <= 1) return 'warn';
  return 'bad';
}

/** Spent is ahead of pace when the share of budget used is above the share of the month elapsed. */
export function pacingState(spentPct: number, elapsedPct: number): PacingState {
  return spentPct > elapsedPct ? 'ahead' : 'onTrack';
}

export function monthPacing(today: dayjs.Dayjs): MonthPacing {
  const daysInMonth = today.daysInMonth();
  const day = today.date();
  return {
    day,
    daysInMonth,
    start: today.startOf('month').format('YYYY-MM-DD'),
    end: today.endOf('month').format('YYYY-MM-DD'),
    elapsedPct: (day / daysInMonth) * 100,
  };
}

function expensesBetween(transactions: Transaction[], start: string, end: string): Transaction[] {
  return transactions.filter((t) => t.type === 'expense' && t.date >= start && t.date <= end);
}

/** Expense totals per category name for an inclusive date range. */
export function spentByCategory(transactions: Transaction[], start: string, end: string): Map<string, number> {
  const totals = new Map<string, number>();
  for (const t of expensesBetween(transactions, start, end)) {
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }
  return totals;
}

export function totalSpent(transactions: Transaction[], start: string, end: string): number {
  return expensesBetween(transactions, start, end).reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Calendar months that have elapsed in a scope. Past years count as 12 months,
 * the current year counts the months up to today, and future years count as 0.
 * All Years sums this over every year that has data.
 */
export function elapsedMonthsInScope(scope: FinanceScope, years: number[], today: dayjs.Dayjs): number {
  const currentYear = today.year();
  const currentMonth = today.month() + 1;
  const monthsIn = (year: number): number => {
    if (year < currentYear) return 12;
    if (year === currentYear) return currentMonth;
    return 0;
  };
  if (scope === 'all') {
    return years.reduce((sum, year) => sum + monthsIn(year), 0);
  }
  return monthsIn(scope);
}

/** Budget for a period: the monthly amount multiplied by the elapsed months. `null` when inactive. */
export function periodBudget(monthly: number | null | undefined, months: number): number | null {
  if (!isActiveBudget(monthly) || months <= 0) return null;
  return monthly * months;
}

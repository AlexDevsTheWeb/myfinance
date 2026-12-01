import dayjs from 'dayjs';
import type { Transaction } from '../../store/useFinanceStore';
import { formatCurrency, formatPercent } from '../../utils/format.utils';

/**
 * Pure helpers for the Finance & Insights page.
 *
 * Kept free of React and store access so the arithmetic can be unit tested.
 * A period is either one calendar month of a selected year (`YYYY-MM`) or, for
 * "All Years", one calendar year (`YYYY`). Every series is built on the same
 * period list so the charts, ledger and matrix always line up.
 */

export const SALARY_CATEGORY = 'Salario';
/**
 * `Salario` subcategories that are bonus/extra. Every other entry, including an
 * untagged one, is base pay.
 */
export const EXTRA_SALARY_SUBCATEGORIES = ['13-esima', '14-esima', 'Bonus'] as const;
const EXTRA_SET = new Set<string>(EXTRA_SALARY_SUBCATEGORIES.map((name) => name.toLowerCase()));

export type FinanceScope = number | 'all';
export type FlowType = 'income' | 'expense';
export type RateTone = 'good' | 'warn' | 'bad' | 'neutral';

export interface FinancePeriod {
  key: string;
  label: string;
}

export interface SalaryPeriodRow {
  key: string;
  label: string;
  base: number;
  bonus: number;
  total: number;
  /** Distinct payer / description values for the period. */
  sources: string[];
  /** Distinct bonus subcategories (13-esima, Bonus, …) for the period. */
  extras: string[];
}

export interface CashflowRow {
  key: string;
  label: string;
  income: number;
  expense: number;
  net: number;
  rate: number | null;
  balance: number;
}

export interface CategoryMatrixRow {
  name: string;
  values: number[];
  total: number;
  monthlyAverage: number | null;
  share: number | null;
}

export interface CategoryMatrix {
  rows: CategoryMatrixRow[];
  totals: number[];
  total: number;
  monthlyAverage: number | null;
}

type DatedTransaction = Pick<Transaction, 'date'>;

export const MONTH_LABELS = Array.from({ length: 12 }, (_, i) =>
  dayjs(`2000-${String(i + 1).padStart(2, '0')}-01`).format('MMM'),
);

export function isInScope(date: string, scope: FinanceScope): boolean {
  return scope === 'all' || date.startsWith(`${scope}-`);
}

export function periodKeyOf(date: string, scope: FinanceScope): string {
  return scope === 'all' ? date.slice(0, 4) : date.slice(0, 7);
}

/** Months of a selected year, or one period per distinct year for "All Years". */
export function buildPeriods(scope: FinanceScope, transactions: DatedTransaction[]): FinancePeriod[] {
  if (scope === 'all') {
    const years = [...new Set(transactions.map((t) => t.date.slice(0, 4)))].sort();
    return years.map((year) => ({ key: year, label: year }));
  }
  return MONTH_LABELS.map((label, i) => ({
    key: `${scope}-${String(i + 1).padStart(2, '0')}`,
    label,
  }));
}

/** Years offered as pills: every year with data plus the current year, newest first. */
export function availableFinanceYears(transactions: DatedTransaction[], currentYear: number): number[] {
  const years = new Set<number>([currentYear]);
  transactions.forEach((t) => years.add(Number(t.date.slice(0, 4))));
  return [...years].sort((a, b) => b - a);
}

export function isBaseSalary(transaction: Pick<Transaction, 'subcategory'>): boolean {
  return !EXTRA_SET.has((transaction.subcategory || '').trim().toLowerCase());
}

export function salaryTransactions(transactions: Transaction[], scope: FinanceScope): Transaction[] {
  return transactions.filter((t) => t.category === SALARY_CATEGORY && isInScope(t.date, scope));
}

export interface SalaryYearSeries {
  year: number;
  /** Twelve monthly totals; `null` where no salary was recorded, so the line has a gap. */
  values: (number | null)[];
}

/** Monthly salary per calendar year, oldest year first, for the year-over-year chart. */
export function salaryMonthlyByYear(transactions: Transaction[]): SalaryYearSeries[] {
  const salary = salaryTransactions(transactions, 'all');
  const years = [...new Set(salary.map((t) => Number(t.date.slice(0, 4))))].sort((a, b) => a - b);
  return years.map((year) => ({
    year,
    values: Array.from({ length: 12 }, (_, index) => {
      const key = `${year}-${String(index + 1).padStart(2, '0')}`;
      const total = sumOf(salary.filter((t) => t.date.slice(0, 7) === key).map((t) => t.amount));
      return total > 0 ? total : null;
    }),
  }));
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function salaryByPeriod(
  transactions: Transaction[],
  periods: FinancePeriod[],
  scope: FinanceScope,
): SalaryPeriodRow[] {
  const salary = salaryTransactions(transactions, scope);
  return periods.map((period) => {
    const entries = salary.filter((t) => periodKeyOf(t.date, scope) === period.key);
    const base = entries.filter(isBaseSalary);
    const bonus = entries.filter((t) => !isBaseSalary(t));
    const baseTotal = base.reduce((sum, t) => sum + t.amount, 0);
    const bonusTotal = bonus.reduce((sum, t) => sum + t.amount, 0);
    return {
      key: period.key,
      label: period.label,
      base: baseTotal,
      bonus: bonusTotal,
      total: baseTotal + bonusTotal,
      sources: uniqueSorted(entries.map((t) => t.description)),
      extras: uniqueSorted(bonus.map((t) => t.subcategory)),
    };
  });
}

export function sumOf(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

/** Average over the periods that have a non-zero value, e.g. paid months only. */
export function averageOfActive(values: number[]): number | null {
  const active = values.filter((value) => value > 0);
  return active.length > 0 ? sumOf(active) / active.length : null;
}

/** Percentage change, or `null` when there is no positive base to compare against. */
export function percentChange(current: number, previous: number): number | null {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}

/**
 * Gain or loss against the same period of the previous year. `percent` is `null`
 * when the previous year has no value, so a new month is shown as a € gain only.
 */
export function yearOverYear(current: number, previous: number): { amount: number; percent: number | null } {
  return { amount: current - previous, percent: percentChange(current, previous) };
}

/** Month-over-month change per period; the first period has no predecessor. */
export function periodDeltas(values: number[]): (number | null)[] {
  return values.map((value, i) => (i === 0 ? null : percentChange(value, values[i - 1])));
}

/** Net savings as a share of income. `null` when there is no income to divide by. */
export function savingsRate(income: number, net: number): number | null {
  if (!Number.isFinite(income) || income <= 0) return null;
  return (net / income) * 100;
}

/** Green above 20%, amber from 10% up to 20%, red below 10%. */
export function rateTone(rate: number | null): RateTone {
  if (rate === null || !Number.isFinite(rate)) return 'neutral';
  if (rate > 20) return 'good';
  if (rate >= 10) return 'warn';
  return 'bad';
}

/** Number of distinct months with at least one flow of the given type in scope. */
export function activeMonthCount(transactions: Transaction[], scope: FinanceScope, type: FlowType): number {
  const months = new Set(
    transactions
      .filter((t) => t.type === type && isInScope(t.date, scope))
      .map((t) => t.date.slice(0, 7)),
  );
  return months.size;
}

/**
 * Running balance is applied the same way as the Insights tables before this
 * page existed: income only counts from `balanceStartDate`, expenses always do,
 * and transfers never move the balance.
 */
function applyToBalance(balance: number, transaction: Transaction, balanceStartDate: string): number {
  if (transaction.type === 'income') {
    return transaction.date >= balanceStartDate ? balance + transaction.amount : balance;
  }
  if (transaction.type === 'expense') return balance - transaction.amount;
  return balance;
}

export function cashflowByPeriod(
  transactions: Transaction[],
  periods: FinancePeriod[],
  scope: FinanceScope,
  opening: { initialBalance: number; balanceStartDate: string },
): CashflowRow[] {
  let balance = opening.initialBalance;
  if (scope !== 'all') {
    const yearStart = `${scope}-01-01`;
    transactions
      .filter((t) => t.date < yearStart)
      .forEach((t) => {
        balance = applyToBalance(balance, t, opening.balanceStartDate);
      });
  }

  return periods.map((period) => {
    const entries = transactions.filter((t) => periodKeyOf(t.date, scope) === period.key);
    const income = sumOf(entries.filter((t) => t.type === 'income').map((t) => t.amount));
    const expense = sumOf(entries.filter((t) => t.type === 'expense').map((t) => t.amount));
    entries.forEach((t) => {
      balance = applyToBalance(balance, t, opening.balanceStartDate);
    });
    const net = income - expense;
    return {
      key: period.key,
      label: period.label,
      income,
      expense,
      net,
      rate: savingsRate(income, net),
      balance,
    };
  });
}

/**
 * Category × period matrix for one flow type. Categories follow the order the
 * user configured, and any category that only exists on transactions is kept.
 * Rows with no value in scope are dropped.
 */
export function categoryMatrix(
  transactions: Transaction[],
  periods: FinancePeriod[],
  scope: FinanceScope,
  type: FlowType,
  categoryOrder: string[],
): CategoryMatrix {
  const scoped = transactions.filter((t) => t.type === type && isInScope(t.date, scope));
  const names = [...new Set([...categoryOrder, ...scoped.map((t) => t.category)])];
  const months = activeMonthCount(transactions, scope, type);

  const totals = periods.map((period) =>
    sumOf(scoped.filter((t) => periodKeyOf(t.date, scope) === period.key).map((t) => t.amount)),
  );
  const total = sumOf(totals);

  const rows = names
    .map((name): CategoryMatrixRow => {
      const values = periods.map((period) =>
        sumOf(
          scoped
            .filter((t) => t.category === name && periodKeyOf(t.date, scope) === period.key)
            .map((t) => t.amount),
        ),
      );
      const rowTotal = sumOf(values);
      return {
        name,
        values,
        total: rowTotal,
        monthlyAverage: months > 0 ? rowTotal / months : null,
        share: total > 0 ? (rowTotal / total) * 100 : null,
      };
    })
    .filter((row) => row.total > 0);

  return {
    rows,
    totals,
    total,
    monthlyAverage: months > 0 ? total / months : null,
  };
}

export function formatMoney(value: number | null, fractionDigits = 0): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return `${value < 0 ? '-' : ''}${formatCurrency(value, fractionDigits)}`;
}

export function formatSignedMoney(value: number | null, fractionDigits = 0): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return `${value >= 0 ? '+' : '-'}${formatCurrency(value, fractionDigits)}`;
}

export function formatRate(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return `${value.toFixed(1)}%`;
}

export function formatDelta(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return formatPercent(value);
}

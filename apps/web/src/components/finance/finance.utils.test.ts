import { describe, expect, it } from 'vitest';
import type { Transaction } from '../../store/useFinanceStore';
import { formatCurrency } from '../../utils/format.utils';
import {
  activeMonthCount,
  availableFinanceYears,
  averageOfActive,
  buildPeriods,
  cashflowByPeriod,
  categoryMatrix,
  formatMoney,
  formatRate,
  isBaseSalary,
  periodDeltas,
  percentChange,
  periodKeyOf,
  rateTone,
  salaryByPeriod,
  salaryMonthlyByYear,
  savingsRate,
  yearOverYear,
  sumOf,
} from './finance.utils';

const tx = (overrides: Partial<Transaction> & Pick<Transaction, 'date' | 'type' | 'amount'>): Transaction => ({
  id: `${overrides.date}-${overrides.amount}-${overrides.type}`,
  description: '',
  category: '',
  subcategory: '',
  accountId: 'acc-1',
  ...overrides,
} as Transaction);

const salary = (date: string, amount: number, subcategory = 'Busta paga', description = 'Acme'): Transaction =>
  tx({ date, amount, type: 'income', category: 'Salario', subcategory, description });

describe('periods', () => {
  it('builds twelve months for a selected year', () => {
    const periods = buildPeriods(2026, []);
    expect(periods).toHaveLength(12);
    expect(periods[0].key).toBe('2026-01');
    expect(periods[11].key).toBe('2026-12');
  });

  it('builds one period per distinct year for All Years', () => {
    const periods = buildPeriods('all', [{ date: '2025-03-01' }, { date: '2024-12-31' }, { date: '2025-07-10' }]);
    expect(periods.map((p) => p.key)).toEqual(['2024', '2025']);
  });

  it('maps dates to the matching period key', () => {
    expect(periodKeyOf('2026-05-17', 2026)).toBe('2026-05');
    expect(periodKeyOf('2026-05-17', 'all')).toBe('2026');
  });

  it('always offers the current year and lists years newest first', () => {
    expect(availableFinanceYears([{ date: '2024-01-01' }, { date: '2025-06-01' }], 2026)).toEqual([2026, 2025, 2024]);
    expect(availableFinanceYears([], 2026)).toEqual([2026]);
  });
});

describe('salary split', () => {
  it('treats only 13-esima, 14-esima and Bonus as extra; everything else is base', () => {
    expect(isBaseSalary({ subcategory: 'Busta paga' })).toBe(true);
    expect(isBaseSalary({ subcategory: 'Mance' })).toBe(true);
    expect(isBaseSalary({ subcategory: 'Commissioni' })).toBe(true);
    expect(isBaseSalary({ subcategory: '' })).toBe(true);
    expect(isBaseSalary({ subcategory: '13-esima' })).toBe(false);
    expect(isBaseSalary({ subcategory: '14-esima' })).toBe(false);
    expect(isBaseSalary({ subcategory: 'Bonus' })).toBe(false);
    expect(isBaseSalary({ subcategory: ' bonus ' })).toBe(false);
  });

  it('builds a monthly series per year, with gaps for months without salary', () => {
    const series = salaryMonthlyByYear([
      salary('2025-03-27', 1900),
      salary('2026-01-27', 2000),
      salary('2026-01-28', 100, 'Mance'),
      salary('2026-12-14', 1500, '13-esima'),
    ]);
    expect(series.map((s) => s.year)).toEqual([2025, 2026]);
    expect(series[0].values[2]).toBe(1900);
    expect(series[0].values[0]).toBeNull();
    expect(series[1].values[0]).toBe(2100);
    expect(series[1].values[11]).toBe(1500);
    expect(series[1].values[5]).toBeNull();
  });

  it('sums base and bonus per period and collects sources and extras', () => {
    const transactions = [
      salary('2026-01-27', 2000, 'Busta paga', 'Acme'),
      salary('2026-12-14', 1500, '13-esima', 'Acme'),
      salary('2026-12-27', 2000, 'Busta paga', 'Acme'),
      tx({ date: '2026-12-05', amount: 90, type: 'expense', category: 'Casa' }),
    ];
    const rows = salaryByPeriod(transactions, buildPeriods(2026, []), 2026);
    expect(rows[0]).toMatchObject({ base: 2000, bonus: 0, total: 2000, sources: ['Acme'], extras: [] });
    expect(rows[11]).toMatchObject({ base: 2000, bonus: 1500, total: 3500, extras: ['13-esima'] });
    expect(rows[5]).toMatchObject({ base: 0, bonus: 0, total: 0, sources: [] });
  });

  it('ignores salary entries outside the selected year', () => {
    const rows = salaryByPeriod([salary('2025-01-27', 999)], buildPeriods(2026, []), 2026);
    expect(sumOf(rows.map((r) => r.total))).toBe(0);
  });
});

describe('averages and deltas', () => {
  it('averages only the active periods, and returns null when nothing is active', () => {
    expect(averageOfActive([0, 2000, 0, 2200])).toBe(2100);
    expect(averageOfActive([0, 0])).toBeNull();
  });

  it('returns null for a percentage change without a positive base', () => {
    expect(percentChange(120, 100)).toBeCloseTo(20);
    expect(percentChange(50, 0)).toBeNull();
    expect(percentChange(50, Number.NaN)).toBeNull();
  });

  it('gives the € and % gain or loss against the same period last year', () => {
    expect(yearOverYear(2200, 2000)).toEqual({ amount: 200, percent: 10 });
    expect(yearOverYear(1800, 2000).amount).toBe(-200);
    expect(yearOverYear(1800, 2000).percent).toBeCloseTo(-10);
    expect(yearOverYear(2000, 0)).toEqual({ amount: 2000, percent: null });
  });

  it('computes month-over-month deltas with no delta for the first period', () => {
    expect(periodDeltas([100, 110, 0, 0])).toEqual([null, 10, -100, null]);
  });
});

describe('savings rate', () => {
  it('divides net savings by income', () => {
    expect(savingsRate(2000, 500)).toBeCloseTo(25);
    expect(savingsRate(2000, -400)).toBeCloseTo(-20);
  });

  it('is null when there is no income', () => {
    expect(savingsRate(0, -100)).toBeNull();
  });

  it('applies the green / amber / red thresholds', () => {
    expect(rateTone(25)).toBe('good');
    expect(rateTone(20.01)).toBe('good');
    expect(rateTone(20)).toBe('warn');
    expect(rateTone(10)).toBe('warn');
    expect(rateTone(9.99)).toBe('bad');
    expect(rateTone(-5)).toBe('bad');
    expect(rateTone(null)).toBe('neutral');
  });
});

describe('cashflow', () => {
  const opening = { initialBalance: 1000, balanceStartDate: '2026-01-01' };

  it('builds monthly income, expense, net and running balance', () => {
    const transactions = [
      salary('2026-01-27', 2000),
      tx({ date: '2026-01-10', amount: 500, type: 'expense', category: 'Casa' }),
      tx({ date: '2026-02-10', amount: 300, type: 'expense', category: 'Casa' }),
    ];
    const rows = cashflowByPeriod(transactions, buildPeriods(2026, []), 2026, opening);
    expect(rows[0]).toMatchObject({ income: 2000, expense: 500, net: 1500, rate: 75, balance: 2500 });
    expect(rows[1]).toMatchObject({ income: 0, expense: 300, net: -300, rate: null, balance: 2200 });
  });

  it('applies transactions from before the selected year to the opening balance', () => {
    const transactions = [
      salary('2025-06-27', 1000),
      tx({ date: '2025-07-01', amount: 200, type: 'expense', category: 'Casa' }),
      tx({ date: '2026-01-02', amount: 100, type: 'expense', category: 'Casa' }),
    ];
    const rows = cashflowByPeriod(transactions, buildPeriods(2026, []), 2026, {
      initialBalance: 1000,
      balanceStartDate: '2025-01-01',
    });
    expect(rows[0].balance).toBe(1000 + 1000 - 200 - 100);
  });

  it('counts income only from balanceStartDate, but always counts expenses', () => {
    const transactions = [
      salary('2026-01-05', 700),
      tx({ date: '2026-01-06', amount: 50, type: 'expense', category: 'Casa' }),
    ];
    const rows = cashflowByPeriod(transactions, buildPeriods(2026, []), 2026, {
      initialBalance: 0,
      balanceStartDate: '2026-02-01',
    });
    expect(rows[0]).toMatchObject({ income: 700, expense: 50, balance: -50 });
  });

  it('never moves the balance for transfers', () => {
    const transactions = [tx({ date: '2026-03-01', amount: 400, type: 'transfer', category: 'Trasferimento' })];
    const rows = cashflowByPeriod(transactions, buildPeriods(2026, []), 2026, opening);
    expect(rows[2].balance).toBe(1000);
  });

  it('uses one period per year for All Years without a pre-period balance', () => {
    const transactions = [
      salary('2024-01-05', 1000),
      tx({ date: '2025-01-05', amount: 400, type: 'expense', category: 'Casa' }),
    ];
    const rows = cashflowByPeriod(transactions, buildPeriods('all', transactions), 'all', {
      initialBalance: 1000,
      balanceStartDate: '2024-01-01',
    });
    expect(rows.map((r) => r.key)).toEqual(['2024', '2025']);
    expect(rows[1].balance).toBe(1000 + 1000 - 400);
  });
});

describe('category matrix', () => {
  const transactions = [
    tx({ date: '2026-01-10', amount: 100, type: 'expense', category: 'Casa' }),
    tx({ date: '2026-02-10', amount: 300, type: 'expense', category: 'Casa' }),
    tx({ date: '2026-02-12', amount: 100, type: 'expense', category: 'Cibo' }),
    tx({ date: '2026-03-01', amount: 50, type: 'expense', category: 'Orfana' }),
    tx({ date: '2026-03-02', amount: 999, type: 'income', category: 'Salario' }),
  ];

  it('keeps configured order, drops empty rows and includes unknown categories', () => {
    const matrix = categoryMatrix(transactions, buildPeriods(2026, []), 2026, 'expense', ['Cibo', 'Casa', 'Vuota']);
    expect(matrix.rows.map((r) => r.name)).toEqual(['Cibo', 'Casa', 'Orfana']);
  });

  it('computes totals, monthly average over active months and share', () => {
    const matrix = categoryMatrix(transactions, buildPeriods(2026, []), 2026, 'expense', ['Casa', 'Cibo']);
    expect(matrix.total).toBe(550);
    expect(matrix.monthlyAverage).toBeCloseTo(550 / 3);
    const casa = matrix.rows.find((r) => r.name === 'Casa');
    expect(casa).toMatchObject({ total: 400, share: (400 / 550) * 100 });
    expect(sumOf(matrix.totals)).toBe(550);
  });

  it('has no averages or shares when the flow type has no activity', () => {
    const matrix = categoryMatrix([], buildPeriods(2026, []), 2026, 'income', []);
    expect(matrix.rows).toEqual([]);
    expect(matrix.monthlyAverage).toBeNull();
    expect(activeMonthCount([], 2026, 'income')).toBe(0);
  });
});

describe('formatting', () => {
  it('keeps the sign on negative money and handles missing values', () => {
    expect(formatMoney(-1234.5, 2)).toBe(`-${formatCurrency(1234.5, 2)}`);
    expect(formatMoney(null)).toBe('—');
    expect(formatRate(12.345)).toBe('12.3%');
    expect(formatRate(null)).toBe('—');
  });
});

import dayjs from 'dayjs';
import { describe, expect, it } from 'vitest';
import type { Transaction } from '../../store/useFinanceStore';
import {
  budgetRatio,
  parseBudgetInput,
  budgetTone,
  elapsedMonthsInScope,
  isActiveBudget,
  monthPacing,
  pacingState,
  periodBudget,
  spentByCategory,
  totalSpent,
} from './budget.utils';

const tx = (overrides: Partial<Transaction> & Pick<Transaction, 'date' | 'type' | 'amount' | 'category'>): Transaction =>
  ({ id: `${overrides.date}-${overrides.amount}`, description: '', subcategory: '', accountId: 'acc-1', ...overrides } as Transaction);

describe('active budgets', () => {
  it('treats only positive finite amounts as a budget', () => {
    expect(isActiveBudget(400)).toBe(true);
    expect(isActiveBudget(0)).toBe(false);
    expect(isActiveBudget(-5)).toBe(false);
    expect(isActiveBudget(null)).toBe(false);
    expect(isActiveBudget(undefined)).toBe(false);
    expect(isActiveBudget(Number.NaN)).toBe(false);
  });

  it('returns no ratio or tone without an active budget', () => {
    expect(budgetRatio(100, null)).toBeNull();
    expect(budgetTone(100, 0)).toBe('none');
  });
});

describe('budget input', () => {
  it('reads a decimal comma and treats blank, zero or invalid text as no budget', () => {
    expect(parseBudgetInput('400')).toBe(400);
    expect(parseBudgetInput('350,50')).toBe(350.5);
    expect(parseBudgetInput(' 120.5 ')).toBe(120.5);
    expect(parseBudgetInput('')).toBeNull();
    expect(parseBudgetInput('0')).toBeNull();
    expect(parseBudgetInput('-10')).toBeNull();
    expect(parseBudgetInput('abc')).toBeNull();
  });
});

describe('budget tone thresholds', () => {
  it('is green below 80%, amber from 80% to 100% inclusive, red above 100%', () => {
    expect(budgetTone(0, 400)).toBe('good');
    expect(budgetTone(319.99, 400)).toBe('good');
    expect(budgetTone(320, 400)).toBe('warn');
    expect(budgetTone(400, 400)).toBe('warn');
    expect(budgetTone(400.01, 400)).toBe('bad');
  });

  it('computes the share of budget spent', () => {
    expect(budgetRatio(340, 400)).toBeCloseTo(0.85);
  });
});

describe('pacing', () => {
  it('reports the day of the month and the share of the month elapsed', () => {
    const pacing = monthPacing(dayjs('2026-12-15'));
    expect(pacing).toMatchObject({ day: 15, daysInMonth: 31, start: '2026-12-01', end: '2026-12-31' });
    expect(pacing.elapsedPct).toBeCloseTo((15 / 31) * 100);
  });

  it('is ahead of pace when more of the budget is spent than the month elapsed', () => {
    expect(pacingState(85, 50)).toBe('ahead');
    expect(pacingState(40, 50)).toBe('onTrack');
    expect(pacingState(50, 50)).toBe('onTrack');
  });
});

describe('spending', () => {
  const transactions = [
    tx({ date: '2026-12-02', amount: 120, type: 'expense', category: 'Cibo' }),
    tx({ date: '2026-12-20', amount: 60, type: 'expense', category: 'Cibo' }),
    tx({ date: '2026-12-05', amount: 90, type: 'expense', category: 'Casa' }),
    tx({ date: '2026-12-06', amount: 1500, type: 'income', category: 'Salario' }),
    tx({ date: '2026-12-07', amount: 300, type: 'transfer', category: 'Trasferimento' }),
    tx({ date: '2026-11-30', amount: 999, type: 'expense', category: 'Cibo' }),
  ];

  it('sums expenses per category inside an inclusive range, ignoring income and transfers', () => {
    const totals = spentByCategory(transactions, '2026-12-01', '2026-12-31');
    expect(totals.get('Cibo')).toBe(180);
    expect(totals.get('Casa')).toBe(90);
    expect(totals.has('Salario')).toBe(false);
    expect(totals.has('Trasferimento')).toBe(false);
  });

  it('sums all expenses for the overall total', () => {
    expect(totalSpent(transactions, '2026-12-01', '2026-12-31')).toBe(270);
  });
});

describe('elapsed months for the Insights budget', () => {
  const today = dayjs('2026-12-15');

  it('counts months up to today for the current year and 12 for past years', () => {
    expect(elapsedMonthsInScope(2026, [2026], today)).toBe(12);
    expect(elapsedMonthsInScope(2025, [2025], today)).toBe(12);
    expect(elapsedMonthsInScope(2027, [2027], today)).toBe(0);
  });

  it('sums the elapsed months over every year for All Years', () => {
    expect(elapsedMonthsInScope('all', [2024, 2025, 2026], dayjs('2026-03-10'))).toBe(12 + 12 + 3);
  });

  it('computes the period budget from the monthly amount', () => {
    expect(periodBudget(400, 3)).toBe(1200);
    expect(periodBudget(400, 0)).toBeNull();
    expect(periodBudget(null, 12)).toBeNull();
  });
});

import {
  auditAndDeduplicateRecurring,
  isPeriodDeleted,
  matchesRecurringTemplate,
  recurringOccurrences,
  recurringPeriodKey,
  recurringScanStart,
} from './recurring.utils';
import type { RecurringTransaction, Transaction } from './useFinanceStore';

const template: RecurringTransaction = {
  id: 'rec-verisure',
  description: 'Abbonamento Verisure',
  category: 'Casa',
  subcategory: 'Sicurezza',
  amount: 29.9,
  type: 'expense',
  dayOfMonth: 1,
  accountId: 'acc-1',
  startDate: '2026-01-01',
  frequency: 'monthly',
};

const transaction = (overrides: Partial<Transaction>): Transaction => ({
  id: 'txn',
  date: '2026-12-01',
  description: 'Abbonamento Verisure',
  category: 'Casa',
  subcategory: 'Sicurezza',
  amount: 29.9,
  type: 'expense',
  accountId: 'acc-1',
  ...overrides,
});

describe('recurringOccurrences', () => {
  it('returns the 1st of every month in range', () => {
    expect(recurringOccurrences(template, '2026-10-01', '2026-12-31')).toEqual([
      '2026-10-01',
      '2026-11-01',
      '2026-12-01',
    ]);
  });

  it('does not skip a month when the template starts after its dayOfMonth', () => {
    // Created on Dec 2 for the 1st: December is in the past, January must still
    // be generated. The old cursor-based loop never produced January.
    const createdLate = { ...template, startDate: '2026-12-02' };
    expect(recurringOccurrences(createdLate, '2026-12-01', '2027-02-28')).toEqual([
      '2027-01-01',
      '2027-02-01',
    ]);
  });

  it('clamps day 31 to the last day of shorter months', () => {
    const endOfMonth = { ...template, dayOfMonth: 31 };
    expect(recurringOccurrences(endOfMonth, '2027-01-01', '2027-04-30')).toEqual([
      '2027-01-31',
      '2027-02-28',
      '2027-03-31',
      '2027-04-30',
    ]);
  });

  it('emits yearly templates only in monthOfYear', () => {
    const yearly = {
      ...template,
      frequency: 'yearly' as const,
      monthOfYear: 12,
      startDate: '2025-12-01',
    };
    expect(recurringOccurrences(yearly, '2026-01-01', '2027-12-31')).toEqual([
      '2026-12-01',
      '2027-12-01',
    ]);
  });

  it('stops at endDate', () => {
    const ending = { ...template, endDate: '2026-11-15' };
    expect(recurringOccurrences(ending, '2026-10-01', '2026-12-31')).toEqual([
      '2026-10-01',
      '2026-11-01',
    ]);
  });

  it('returns nothing when the range is inverted', () => {
    expect(recurringOccurrences(template, '2026-12-01', '2026-10-01')).toEqual([]);
  });
});

describe('recurringScanStart', () => {
  it('starts at the template start when there is no checkpoint', () => {
    expect(recurringScanStart(template)).toBe('2026-01-01');
  });

  it('rounds a mid-month checkpoint down to its month', () => {
    expect(recurringScanStart({ ...template, lastGeneratedUpTo: '2026-12-02' })).toBe('2026-12-01');
  });

  it('never moves before the template start', () => {
    expect(recurringScanStart({ ...template, lastGeneratedUpTo: '2025-06-15' })).toBe('2026-01-01');
  });
});

describe('recurringPeriodKey', () => {
  it('uses year-month for monthly templates', () => {
    expect(recurringPeriodKey(template, '2026-12-02')).toBe('2026-12');
  });

  it('uses year for yearly templates', () => {
    expect(recurringPeriodKey({ ...template, frequency: 'yearly' }, '2026-12-02')).toBe('2026');
  });
});

describe('isPeriodDeleted', () => {
  it('matches a deletion on a different day of the same month', () => {
    expect(
      isPeriodDeleted(template, '2026-12-01', [
        { recurringLinkId: 'rec-verisure', date: '2026-12-02' },
      ]),
    ).toBe(true);
  });

  it('ignores other templates and other periods', () => {
    expect(
      isPeriodDeleted(template, '2026-12-01', [
        { recurringLinkId: 'other', date: '2026-12-01' },
        { recurringLinkId: 'rec-verisure', date: '2026-11-01' },
      ]),
    ).toBe(false);
  });
});

describe('matchesRecurringTemplate', () => {
  it('matches description, type and account regardless of amount and spacing', () => {
    expect(
      matchesRecurringTemplate(
        transaction({ description: '  abbonamento   VERISURE ', amount: 31.5 }),
        template,
      ),
    ).toBe(true);
  });

  it('rejects generated instances, other accounts and other types', () => {
    expect(matchesRecurringTemplate(transaction({ recurringLinkId: 'rec-verisure' }), template)).toBe(false);
    expect(matchesRecurringTemplate(transaction({ accountId: 'acc-2' }), template)).toBe(false);
    expect(matchesRecurringTemplate(transaction({ type: 'income' }), template)).toBe(false);
  });
});

describe('auditAndDeduplicateRecurring', () => {
  it('keeps the manual movement, adopts it and removes the generated ghost', () => {
    const ghost = transaction({ id: 'ghost', date: '2026-12-01', recurringLinkId: 'rec-verisure' });
    const real = transaction({ id: 'real', date: '2026-12-02' });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [ghost, real],
    });

    expect(result.transactions).toHaveLength(1);
    expect(result.transactions[0].id).toBe('real');
    expect(result.transactions[0].recurringLinkId).toBe('rec-verisure');
    expect(result.adoptedIds).toEqual(['real']);
    expect(result.removedIds).toEqual(['ghost']);
    expect(result.coveredPeriods.has('rec-verisure|2026-12')).toBe(true);
  });

  it('removes identical generated instances for the same date', () => {
    const first = transaction({ id: 'first', date: '2026-12-01', recurringLinkId: 'rec-verisure' });
    const second = transaction({ id: 'second', date: '2026-12-01', recurringLinkId: 'rec-verisure' });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [second, first],
    });

    expect(result.transactions.map((item) => item.id)).toEqual(['second']);
    expect(result.removedIds).toEqual(['first']);
  });

  it('leaves different generated dates in the same period alone when no manual movement exists', () => {
    const first = transaction({ id: 'first', date: '2026-12-01', recurringLinkId: 'rec-verisure' });
    const second = transaction({ id: 'second', date: '2026-12-20', recurringLinkId: 'rec-verisure' });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [first, second],
    });

    expect(result.transactions.map((item) => item.id)).toEqual(['first', 'second']);
    expect(result.removedIds).toEqual([]);
    expect(result.coveredPeriods.has('rec-verisure|2026-12')).toBe(true);
  });

  it('adopts a manual movement when no generated instance exists', () => {
    const real = transaction({ id: 'real', date: '2026-12-02' });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [real],
    });

    expect(result.transactions[0].recurringLinkId).toBe('rec-verisure');
    expect(result.removedIds).toEqual([]);
    expect(result.coveredPeriods.has('rec-verisure|2026-12')).toBe(true);
  });

  it('never touches transactions that do not match a template', () => {
    const groceries = transaction({ id: 'groceries', description: 'Spesa', amount: 42 });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [groceries],
    });

    expect(result.transactions).toEqual([groceries]);
    expect(result.adoptedIds).toEqual([]);
    expect(result.removedIds).toEqual([]);
    expect(result.coveredPeriods.size).toBe(0);
  });

  it('ignores linked transactions whose template no longer exists', () => {
    const orphan = transaction({ id: 'orphan', recurringLinkId: 'deleted-template' });

    const result = auditAndDeduplicateRecurring({
      templates: [template],
      transactions: [orphan],
    });

    expect(result.transactions).toEqual([orphan]);
    expect(result.removedIds).toEqual([]);
  });
});

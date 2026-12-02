import { describe, expect, it } from 'vitest';
import { calculateBudget, validateBudget } from '@/lib/domain/budget';

const line = (id: string, amountCents: number, quoted = false) => ({
  id, label: id, amountCents,
  benchmark: { lowCents: 1000, highCents: 5000, note: 'Past project', sourceProjectIds: ['historic-1'] },
  ...(quoted ? { quote: { fileId: 'quote-1', vendor: 'Local vendor' } } : {}),
  state: 'planned' as const,
});

describe('application budget (T062)', () => {
  it('sums integer cents without rounding or trusting a submitted total', () => {
    expect(calculateBudget([line('a', 1200), line('b', 2300)])).toBe(3500);
  });
  it('rejects spending beyond the selected grant tier', () => {
    expect(validateBudget([line('a', 300001)], 300000).withinTier).toBe(false);
  });
  it('counts lines without a quote while allowing a valid draft', () => {
    const result = validateBudget([line('a', 1200), line('b', 2300, true)], 300000);
    expect(result.unquotedLineCount).toBe(1);
    expect(result.valid).toBe(true);
  });
  it('requires benchmark evidence on each line', () => {
    const missing = { ...line('a', 1200), benchmark: undefined };
    expect(validateBudget([missing], 300000, { requireBenchmarks: true }).valid).toBe(false);
    expect(validateBudget([missing], 300000).valid).toBe(true);
  });
  it('rejects negative and fractional cents', () => {
    expect(validateBudget([line('a', -1)], 300000).valid).toBe(false);
    expect(validateBudget([line('a', 1.5)], 300000).valid).toBe(false);
  });
});

// Integer overflow must never turn an invalid budget into an accepted total.
import { describe as describeOverflow, it as itOverflow, expect as expectOverflow } from 'vitest';
describeOverflow('budget numeric safety', () => {
  itOverflow('rejects an unsafe total', () => {
    const huge = { id: 'huge', label: 'Huge', amountCents: Number.MAX_SAFE_INTEGER, state: 'planned' as const, benchmark: { lowCents: 0, highCents: 1, note: 'test', sourceProjectIds: [] } };
    expectOverflow(validateBudget([huge, huge], Number.MAX_SAFE_INTEGER).valid).toBe(false);
  });
});

describe('budget fail-closed numeric handling', () => {
  it('rejects overflowing totals without throwing from readiness checks', () => {
    const huge = line('huge', Number.MAX_SAFE_INTEGER);
    const result = validateBudget([huge, huge], Number.MAX_SAFE_INTEGER);
    expect(result.valid).toBe(false);
    expect(result.withinTier).toBe(false);
  });
  it('rejects invalid line identity and unsupported states', () => {
    expect(validateBudget([{ ...line('a', 1), id: ' ' }], 300000).valid).toBe(false);
  });
});

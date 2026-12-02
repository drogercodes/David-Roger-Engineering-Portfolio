import { describe, expect, it } from 'vitest';
import { checkActivationDate, matchesDateRule, type DateRule } from '../../../lib/domain/dateRules';

const firstFriday: DateRule = { id: 'art-walk', label: 'Art Walk', kind: 'weekday_of_month', weekday: 5, nth: 1, scope: 'no_activation' };
const lastFriday: DateRule = { id: 'last-friday', label: 'Last Friday', kind: 'weekday_of_month', weekday: 5, nth: -1, scope: 'no_activation' };

describe('date rules', () => {
  it('matches the first Friday', () => {
    expect(matchesDateRule('2026-10-02', firstFriday)).toBe(true);
    expect(matchesDateRule('2026-10-09', firstFriday)).toBe(false);
  });
  it('matches the last Friday including five-Friday months', () => {
    expect(matchesDateRule('2026-10-30', lastFriday)).toBe(true);
    expect(matchesDateRule('2026-10-23', lastFriday)).toBe(false);
  });
  it('returns all matching conflicts and never a submit gate', () => {
    const result = checkActivationDate('2026-10-02', [firstFriday, { ...firstFriday, id: 'other', label: 'Other' }]);
    expect(result).toEqual({ ok: false, conflicts: [{ ruleId: 'art-walk', label: 'Art Walk' }, { ruleId: 'other', label: 'Other' }] });
  });
  it('returns no conflicts for a free date', () => {
    expect(checkActivationDate('2026-10-03', [firstFriday, lastFriday])).toEqual({ ok: true, conflicts: [] });
  });
  it('rejects impossible and malformed dates', () => {
    expect(() => checkActivationDate('2026-02-30', [])).toThrow();
    expect(() => checkActivationDate('2026/10/02', [])).toThrow();
  });
  it('rejects invalid rule configuration', () => {
    expect(() => matchesDateRule('2026-10-02', { ...firstFriday, nth: 0 as 1 })).toThrow();
  });
});

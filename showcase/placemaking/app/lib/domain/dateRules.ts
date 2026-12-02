/** Calendar advisory checks. Conflicts inform the lead but never block submission. */
export type DateRule = {
  id: string;
  label: string;
  kind: 'weekday_of_month';
  weekday: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  nth: 1 | 2 | 3 | 4 | -1;
  scope: 'no_activation';
};
export type DateConflict = { ruleId: string; label: string };

function parseDateOnly(value: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Expected a YYYY-MM-DD date');
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error('Invalid calendar date');
  }
  return date;
}

/** Matches a weekday occurrence, including the final occurrence of a month. */
export function matchesDateRule(dateOnly: string, rule: DateRule): boolean {
  const date = parseDateOnly(dateOnly);
  if (rule.kind !== 'weekday_of_month' || rule.scope !== 'no_activation' ||
      !Number.isInteger(rule.weekday) || rule.weekday < 0 || rule.weekday > 6 ||
      ![1, 2, 3, 4, -1].includes(rule.nth)) throw new Error('Invalid date rule');
  if (date.getUTCDay() !== rule.weekday) return false;
  if (rule.nth === -1) {
    const nextWeek = new Date(date.getTime());
    nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);
    return nextWeek.getUTCMonth() !== date.getUTCMonth();
  }
  return Math.floor((date.getUTCDate() - 1) / 7) + 1 === rule.nth;
}

export function checkActivationDate(dateOnly: string, rules: readonly DateRule[]): { ok: boolean; conflicts: DateConflict[] } {
  parseDateOnly(dateOnly);
  const conflicts = rules.filter(rule => matchesDateRule(dateOnly, rule))
    .map(rule => ({ ruleId: rule.id, label: rule.label }));
  return { ok: conflicts.length === 0, conflicts };
}

/** Pure application budget rules. Monetary values are integer US cents. */
export type BudgetLineInput = {
  id: string;
  label: string;
  amountCents: number;
  benchmark?: { lowCents: number; highCents: number; note: string; sourceProjectIds: string[] };
  quote?: { fileId: string; vendor: string };
  state: 'planned' | 'quoted' | 'committed' | 'paid';
};

/** Fail closed on malformed or overflowing totals, including intermediate sums. */
export function calculateBudget(lines: readonly Pick<BudgetLineInput, 'amountCents'>[]): number {
  return lines.reduce((sum, line) => {
    if (!Number.isSafeInteger(line.amountCents) || line.amountCents < 0 || !Number.isSafeInteger(sum + line.amountCents)) {
      throw new Error('Invalid or overflowing budget amount');
    }
    return sum + line.amountCents;
  }, 0);
}

/** Missing benchmarks are reported, but only mandatory when the caller says the template supplies them. */
export function validateBudget(
  lines: readonly BudgetLineInput[],
  tierCents: number,
  options: { requireBenchmarks?: boolean } = {},
) {
  let totalCents = 0;
  let validAmounts = Number.isSafeInteger(tierCents) && tierCents > 0;
  try { totalCents = calculateBudget(lines); } catch { validAmounts = false; }
  validAmounts = validAmounts && lines.every(line =>
    typeof line.id === 'string' && line.id.trim().length > 0 &&
    typeof line.label === 'string' && line.label.trim().length > 0 &&
    Number.isSafeInteger(line.amountCents) && line.amountCents >= 0 &&
    ['planned', 'quoted', 'committed', 'paid'].includes(line.state),
  );
  const withinTier = validAmounts && totalCents <= tierCents;
  const missingBenchmarkLineIds = lines.filter(line => {
    const benchmark = line.benchmark;
    return !benchmark || !Number.isSafeInteger(benchmark.lowCents) ||
      !Number.isSafeInteger(benchmark.highCents) || benchmark.lowCents < 0 ||
      benchmark.highCents < benchmark.lowCents || typeof benchmark.note !== 'string' ||
      !benchmark.note.trim() || !Array.isArray(benchmark.sourceProjectIds);
  }).map(line => line.id);
  const unquotedLineCount = lines.filter(line => !line.quote).length;
  return { totalCents, withinTier, missingBenchmarkLineIds, unquotedLineCount,
    valid: validAmounts && withinTier && (!options.requireBenchmarks || missingBenchmarkLineIds.length === 0) };
}

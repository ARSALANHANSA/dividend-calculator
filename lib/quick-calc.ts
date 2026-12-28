// Pure math for the small calculators on the guide pages (no React).

export type FilingStatus = "single" | "joint" | "head" | "separate";
export type TaxYear = 2026 | 2027;
type Limits = { zero: number; fifteen: number };

export const FILING_STATUSES: { value: FilingStatus; label: string }[] = [
  { value: "single", label: "Single" },
  { value: "joint", label: "Married filing jointly" },
  { value: "head", label: "Head of household" },
  { value: "separate", label: "Married filing separately" },
];

// Taxable income up to which the 0% and 15% rates apply.
// 2026: Rev. Proc. 2025-32, section 4.03. 2027: Rev. Proc. 2026-35, section 3.03.
export const QUALIFIED_LIMITS: Record<TaxYear, Record<FilingStatus, Limits>> = {
  2026: {
    single: { zero: 49450, fifteen: 545500 },
    joint: { zero: 98900, fifteen: 613700 },
    head: { zero: 66200, fifteen: 579600 },
    separate: { zero: 49450, fifteen: 306850 },
  },
  2027: {
    single: { zero: 51050, fifteen: 563200 },
    joint: { zero: 102100, fifteen: 633600 },
    head: { zero: 68350, fifteen: 598400 },
    separate: { zero: 51050, fifteen: 316800 },
  },
};

/** Table rows for the guide, built from the same limits the calculator uses. */
export function qualifiedRateRows(year: TaxYear): string[][] {
  const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
  return FILING_STATUSES.map(({ value, label }) => {
    const { zero, fifteen } = QUALIFIED_LIMITS[year][value];
    return [label, `Up to ${usd(zero)}`, `${usd(zero + 1)} to ${usd(fifteen)}`, `Over ${usd(fifteen)}`];
  });
}

/**
 * Federal tax on qualified dividends, stacked on top of other taxable income.
 * Excludes the 3.8% NIIT and state tax.
 */
export function qualifiedDividendTax(year: TaxYear, status: FilingStatus, otherIncome: number, dividends: number) {
  const { zero, fifteen } = QUALIFIED_LIMITS[year][status];
  const total = otherIncome + dividends;
  const between = (from: number, to: number) => Math.max(0, Math.min(total, to) - Math.max(otherIncome, from));
  const at0 = between(0, zero);
  const at15 = between(zero, fifteen);
  const at20 = between(fifteen, Infinity);
  const tax = at15 * 0.15 + at20 * 0.2;
  return { at0, at15, at20, tax, effectiveRate: dividends > 0 ? (tax / dividends) * 100 : 0 };
}

/** Percent of earnings paid as dividends, or null when earnings are zero or negative. */
export function payoutRatio(dividendPerShare: number, earningsPerShare: number): number | null {
  return earningsPerShare > 0 ? (dividendPerShare / earningsPerShare) * 100 : null;
}

/** Compound annual growth rate, in percent. */
export function dividendCagr(start: number, end: number, years: number): number {
  return ((end / start) ** (1 / years) - 1) * 100;
}

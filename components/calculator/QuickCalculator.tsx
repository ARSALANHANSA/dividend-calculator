"use client";

import { useState } from "react";
import { NumberField, SelectField } from "./Fields";
import { dividendPerShareToYield } from "@/lib/dividend";
import { formatCurrencyCents, formatPercent } from "@/lib/format";
import {
  dividendCagr,
  FILING_STATUSES,
  payoutRatio,
  qualifiedDividendTax,
  type FilingStatus,
  type TaxYear,
} from "@/lib/quick-calc";
import { parseNumber } from "@/lib/validation";
import type { QuickCalculatorKind } from "@/types/content";

type Result = { label: string; value: string; detail: string } | { error: string };

function useFields<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState(initial);
  const bind = (id: keyof T & string) => ({
    id: `quick-${id}`,
    value: values[id],
    onChange: (value: string) => setValues((v) => ({ ...v, [id]: value })),
  });
  return { values, bind };
}

const inRange = (n: number, min: number) => Number.isFinite(n) && n >= min && n <= 1e12;
const positive = (n: number) => inRange(n, 0) && n > 0;

function Output({ result }: { result: Result }) {
  return (
    <div aria-live="polite" className="mt-5 rounded-lg bg-accent-soft px-4 py-3">
      {"error" in result ? (
        <p className="text-sm text-ink">{result.error}</p>
      ) : (
        <>
          <p className="text-sm text-muted">{result.label}</p>
          <p className="text-2xl font-semibold tabular-nums text-accent">{result.value}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/85">{result.detail}</p>
        </>
      )}
    </div>
  );
}

function YieldCalculator() {
  const { values, bind } = useFields({ payment: "0.60", frequency: "4", price: "80" });
  const payment = parseNumber(values.payment);
  const price = parseNumber(values.price);
  let result: Result = { error: "Enter a dividend of 0 or more and a share price above 0." };
  if (inRange(payment, 0) && positive(price)) {
    const annual = payment * Number(values.frequency);
    result = {
      label: "Dividend yield",
      value: formatPercent(dividendPerShareToYield(annual, price)),
      detail: `${formatCurrencyCents(annual)} a year per share ÷ ${formatCurrencyCents(price)} share price × 100.`,
    };
  }
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField {...bind("payment")} label="Dividend per payment" prefix="$" />
        <SelectField
          {...bind("frequency")}
          label="Payments per year"
          options={[
            { value: "12", label: "12 (monthly)" },
            { value: "4", label: "4 (quarterly)" },
            { value: "2", label: "2 (semi-annual)" },
            { value: "1", label: "1 (annual)" },
          ]}
        />
        <NumberField {...bind("price")} label="Share price" prefix="$" />
      </div>
      <Output result={result} />
    </>
  );
}

function PayoutRatioCalculator() {
  const { values, bind } = useFields({ dps: "2.40", eps: "4.00" });
  const dps = parseNumber(values.dps);
  const eps = parseNumber(values.eps);
  let result: Result = { error: "Enter a dividend of 0 or more and the earnings per share." };
  if (inRange(dps, 0) && inRange(eps, -1e12)) {
    const ratio = payoutRatio(dps, eps);
    result =
      ratio === null
        ? { error: "The payout ratio isn't meaningful when earnings are zero or negative." }
        : {
            label: "Dividend payout ratio",
            value: formatPercent(ratio, 1),
            detail:
              ratio > 100
                ? "The company paid out more than it earned in this period."
                : `The company pays out ${formatPercent(ratio, 1)} of its earnings and keeps ${formatPercent(100 - ratio, 1)}.`,
          };
  }
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField {...bind("dps")} label="Annual dividends per share" prefix="$" />
        <NumberField {...bind("eps")} label="Annual earnings per share (EPS)" prefix="$" />
      </div>
      <p className="mt-3 text-xs text-muted">
        Company totals work too: enter total dividends paid and net income instead.
      </p>
      <Output result={result} />
    </>
  );
}

function GrowthCalculator() {
  const { values, bind } = useFields({ start: "2.00", end: "2.95", years: "8" });
  const start = parseNumber(values.start);
  const end = parseNumber(values.end);
  const years = parseNumber(values.years);
  let result: Result = { error: "Enter dividends above 0 and between 1 and 100 years." };
  if (positive(start) && positive(end) && years >= 1 && years <= 100) {
    const rate = dividendCagr(start, end, years);
    result = {
      label: "Average annual dividend growth (CAGR)",
      value: formatPercent(rate),
      detail: `At the same rate, the dividend would be ${formatCurrencyCents(end * (1 + rate / 100) ** 5)} in five more years. Past growth may not continue.`,
    };
  }
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField {...bind("start")} label="Starting annual dividend" prefix="$" />
        <NumberField {...bind("end")} label="Latest annual dividend" prefix="$" />
        <NumberField {...bind("years")} label="Years between them" />
      </div>
      <Output result={result} />
    </>
  );
}

function TaxCalculator() {
  const { values, bind } = useFields({ year: "2026", status: "single", income: "40,000", dividends: "15,000" });
  const income = parseNumber(values.income);
  const dividends = parseNumber(values.dividends);
  let result: Result = { error: "Enter amounts of 0 or more." };
  if (inRange(income, 0) && inRange(dividends, 0)) {
    const r = qualifiedDividendTax(
      Number(values.year) as TaxYear,
      values.status as FilingStatus,
      income,
      dividends,
    );
    result = {
      label: "Estimated federal tax on qualified dividends",
      value: formatCurrencyCents(r.tax),
      detail: `${formatCurrencyCents(r.at0)} taxed at 0%, ${formatCurrencyCents(r.at15)} at 15% and ${formatCurrencyCents(r.at20)} at 20%. Effective rate: ${formatPercent(r.effectiveRate, 1)}.`,
    };
  }
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          {...bind("year")}
          label="Tax year"
          options={[
            { value: "2026", label: "2026 (filed in 2027)" },
            { value: "2027", label: "2027 (filed in 2028)" },
          ]}
        />
        <SelectField {...bind("status")} label="Filing status" options={FILING_STATUSES} />
        <NumberField {...bind("income")} label="Other taxable income" prefix="$" hint="After deductions, without these dividends." />
        <NumberField {...bind("dividends")} label="Qualified dividends" prefix="$" hint="Box 1b on Form 1099-DIV." />
      </div>
      <Output result={result} />
      <p className="mt-3 text-xs text-muted">
        An estimate, not tax advice. Excludes state tax and the 3.8% net investment income tax, and assumes no long-term
        capital gains.
      </p>
    </>
  );
}

const calculators: Record<QuickCalculatorKind, () => JSX.Element> = {
  yield: YieldCalculator,
  "payout-ratio": PayoutRatioCalculator,
  growth: GrowthCalculator,
  "qualified-tax": TaxCalculator,
};

/** Small single-purpose calculator shown near the top of a guide. Updates as you type. */
export default function QuickCalculator({ kind }: { kind: QuickCalculatorKind }) {
  const Calculator = calculators[kind];
  return (
    <div className="not-prose card p-5">
      <Calculator />
    </div>
  );
}

import Link from "next/link";
import { PAYOUT_FREQUENCY_LABELS, type Projection } from "@/lib/dividend";
import { formatCurrency, formatCurrencyCents, formatPercent, formatShares } from "@/lib/format";
import GrowthChart from "./GrowthChart";

/** Summary tile with a colored top edge, keyed to the chart's legend colors. */
function Stat({ label, value, note, edge }: { label: string; value: string; note?: string; edge: string }) {
  return (
    <div className={`rounded-xl border border-line border-t-2 bg-raised/60 p-4 ${edge}`}>
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-1 text-xl font-bold tabular-nums text-ink">{value}</dd>
      {note && <dd className="mt-0.5 text-xs text-muted">{note}</dd>}
    </div>
  );
}

/** Small figure inside the income hero card. */
function HeroStat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-lg font-bold tabular-nums text-ink">{value}</dd>
      {note && <dd className="text-xs text-muted">{note}</dd>}
    </div>
  );
}

export default function ResultsPanel({
  projection,
  withDrip,
  withoutDrip,
}: {
  projection: Projection;
  withDrip: Projection;
  withoutDrip: Projection;
}) {
  const { inputs, summary, rows } = projection;
  const hasTax = inputs.taxRate > 0;
  const frequencyLabel = PAYOUT_FREQUENCY_LABELS[inputs.payoutFrequency].toLowerCase();
  const startingYield = (inputs.annualDividendPerShare / inputs.sharePrice) * 100;
  const netLabel = hasTax ? " after tax" : "";
  const firstYearIncome = formatCurrency(rows[0].netDividends);
  const currentIncome = formatCurrency(summary.startingAnnualIncome);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Your estimate after {inputs.years} {inputs.years === 1 ? "year" : "years"}</h2>
        <p className="mt-1 text-sm text-muted">
          Hypothetical projection {inputs.reinvestDividends ? "with" : "without"} dividend reinvestment. Not a guarantee.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-accent/30">
          <dl className="bg-gradient-to-br from-accent via-[#2DD4BF] to-[#5EEAD4] px-5 py-5 text-accent-ink sm:px-6">
            <dt className="text-sm font-semibold">
              Annual dividend income (year {inputs.years}){netLabel}
            </dt>
            <dd className="mt-1 text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">
              {formatCurrency(summary.finalAnnualNet)}
            </dd>
            <dd className="mt-1 text-sm font-medium opacity-80">
              Year 1 income: {firstYearIncome}{netLabel}
            </dd>
            {firstYearIncome !== currentIncome && (
              <dd className="mt-0.5 text-sm font-medium opacity-80">
                From the shares you own today: {currentIncome} a year{hasTax ? " before tax" : ""}
              </dd>
            )}
          </dl>
          <dl className="grid grid-cols-2 gap-4 bg-raised px-5 py-4 sm:grid-cols-4 sm:px-6">
            <HeroStat label={`Average monthly income${netLabel}`} value={formatCurrency(summary.finalMonthlyNet)} note={`In year ${inputs.years}`} />
            <HeroStat label={`Quarterly income${netLabel}`} value={formatCurrency(summary.finalQuarterlyNet)}
              note={`${formatCurrencyCents(summary.finalPerPaymentNet)} per ${frequencyLabel} payment`} />
            <HeroStat label="Dividend yield" value={formatPercent(startingYield)} note="At today's price" />
            <HeroStat label="Yield on cost (final year)" value={formatPercent(summary.yieldOnCost)} note="On money you put in" />
          </dl>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Stat label="Ending total value" value={formatCurrency(summary.endingTotalValue)} edge="border-t-accent"
          note={inputs.reinvestDividends ? "Shares at the projected price" : `Includes ${formatCurrency(summary.cashDividends)} in cash dividends`} />
        <Stat label={`Total dividends earned${netLabel}`} value={formatCurrency(summary.totalNetDividends)} edge="border-t-chart-growth"
          note={hasTax ? `${formatCurrency(summary.totalGrossDividends)} gross, ${formatCurrency(summary.totalTaxes)} tax` : `Over ${inputs.years} ${inputs.years === 1 ? "year" : "years"}`} />
        <Stat label="Total contributed" value={formatCurrency(summary.totalContributed)} edge="border-t-chart-contributions"
          note="Initial investment plus contributions" />
        <Stat label="Ending shares" value={formatShares(summary.endingShares)} edge="border-t-chart-principal"
          note={`At ${formatCurrencyCents(summary.endingSharePrice)} per share`} />
      </dl>

      <div className="rounded-xl border border-line bg-raised/40 p-4 sm:p-5">
        <h3 className="mb-3 text-sm font-semibold text-ink">Portfolio growth</h3>
        <GrowthChart rows={rows} startingValue={summary.startingValue} />
      </div>

      <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="With and without DRIP comparison table">
        <table className="w-full text-sm tabular-nums">
          <caption className="px-4 pt-3 text-left text-sm font-semibold text-ink">
            With vs. without DRIP (same inputs)
          </caption>
          <thead className="text-xs text-muted">
            <tr>
              <th scope="col" className="px-4 py-2 text-left font-medium"><span className="sr-only">Measure</span></th>
              <th scope="col" className="px-4 py-2 text-right font-medium">With DRIP</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Without DRIP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            <tr>
              <th scope="row" className="px-4 py-2 text-left font-normal text-muted">Ending total value</th>
              <td className="px-4 py-2 text-right">{formatCurrency(withDrip.summary.endingTotalValue)}</td>
              <td className="px-4 py-2 text-right">{formatCurrency(withoutDrip.summary.endingTotalValue)}</td>
            </tr>
            <tr>
              <th scope="row" className="px-4 py-2 text-left font-normal text-muted">Final-year income{netLabel}</th>
              <td className="px-4 py-2 text-right">{formatCurrency(withDrip.summary.finalAnnualNet)}</td>
              <td className="px-4 py-2 text-right">{formatCurrency(withoutDrip.summary.finalAnnualNet)}</td>
            </tr>
            <tr>
              <th scope="row" className="px-4 py-2 text-left font-normal text-muted">Ending shares</th>
              <td className="px-4 py-2 text-right">{formatShares(withDrip.summary.endingShares)}</td>
              <td className="px-4 py-2 text-right">{formatShares(withoutDrip.summary.endingShares)}</td>
            </tr>
          </tbody>
        </table>
        <p className="px-4 pb-3 pt-1 text-xs text-muted">
          Without DRIP, dividends are counted as uninvested cash that earns nothing.
        </p>
      </div>

      <div className="rounded-xl bg-accent-soft p-5 text-sm leading-relaxed text-ink/85">
        <h3 className="mb-2 font-semibold text-ink">How this was calculated</h3>
        <p>
          You start with {formatShares(inputs.initialShares)} shares at {formatCurrencyCents(inputs.sharePrice)}, paying{" "}
          {formatCurrencyCents(inputs.annualDividendPerShare)} per share a year (a {formatPercent(startingYield)} yield), split
          into {inputs.payoutFrequency} {frequencyLabel} {inputs.payoutFrequency === 1 ? "payment" : "payments"}. Each payment
          equals shares held × annual dividend per share ÷ {inputs.payoutFrequency}
          {hasTax ? `, minus ${formatPercent(inputs.taxRate, 1)} tax` : ""}.{" "}
          {inputs.reinvestDividends
            ? "Each payment buys more shares at that month's projected price."
            : "Payments are kept as cash and not reinvested."}{" "}
          The dividend per share rises {formatPercent(inputs.dividendGrowthRate, 1)} at the start of each year and the share
          price changes {formatPercent(inputs.priceGrowthRate, 1)} a year, applied evenly month by month.
          {inputs.contributionAmount > 0 &&
            ` You add ${formatCurrency(inputs.contributionAmount)} at the end of every ${inputs.contributionFrequency === 12 ? "month" : "year"}, buying shares at that month's price.`}
          {rows[0].grossDividends - summary.startingAnnualIncome >= 0.5 &&
            ` Year 1 dividends (${formatCurrency(rows[0].grossDividends)}${hasTax ? " before tax" : ""}) are higher than the ${currentIncome} your current shares pay, because shares added during the year earn dividends too.`}
        </p>
        <p className="mt-2">
          Learn more about{" "}
          <Link href="/dividend-guides/dividend-yield" className="link">dividend yield</Link>,{" "}
          <Link href="/dividend-guides/dividend-reinvestment-drip" className="link">how DRIP compounding works</Link>,{" "}
          <Link href="/dividend-guides/dividend-growth" className="link">dividend growth rates</Link>, and{" "}
          <Link href="/dividend-guides/dividend-taxes" className="link">how dividends are taxed</Link>.
        </p>
      </div>
    </div>
  );
}

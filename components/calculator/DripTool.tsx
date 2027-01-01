"use client";

import { useState } from "react";
import DataTable from "@/components/blog/DataTable";
import { formatCurrency, formatCurrencyCents, formatShares } from "@/lib/format";
import { simulateDrip, type PaymentsPerYear } from "@/lib/tools";
import { ModeToggle, NumberField, SelectField } from "./Fields";
import { FixInputs, FREQUENCY_OPTIONS, HeroResult, readNumber, ResultTile } from "./ToolParts";

const PREVIEW_ROWS = 12;

export default function DripTool() {
  const [v, setV] = useState({
    shares: "90",
    price: "40",
    dividend: "0.40",
    frequency: "4",
    years: "10",
    dividendGrowth: "3",
    priceGrowth: "3",
    tax: "0",
    discount: "0",
  });
  const [mode, setMode] = useState<"fractional" | "whole">("fractional");
  const [showAll, setShowAll] = useState(false);

  const fields = {
    shares: readNumber(v.shares, "Shares owned", { above: true, max: 1_000_000_000 }),
    price: readNumber(v.price, "Share price", { above: true }),
    dividend: readNumber(v.dividend, "Dividend per payment"),
    years: readNumber(v.years, "Years", { min: 1, max: 50, integer: true }),
    dividendGrowth: readNumber(v.dividendGrowth, "Dividend growth", { min: -50, max: 50, optional: true }),
    priceGrowth: readNumber(v.priceGrowth, "Share price growth", { min: -50, max: 50, optional: true }),
    tax: readNumber(v.tax, "Dividend tax rate", { max: 100, optional: true }),
    discount: readNumber(v.discount, "DRIP discount", { max: 50, optional: true }),
  };
  const bind = (key: keyof typeof fields) => ({
    id: `drip-${key}`,
    value: v[key],
    onChange: (value: string) => setV((old) => ({ ...old, [key]: value })),
    error: fields[key].error,
  });
  const valid = !Object.values(fields).some((f) => f.error);

  const frequency = Number(v.frequency) as PaymentsPerYear;
  const years = fields.years.value;
  const result = valid
    ? simulateDrip({
        shares: fields.shares.value,
        price: fields.price.value,
        dividendPerPayment: fields.dividend.value,
        frequency,
        years,
        dividendGrowth: fields.dividendGrowth.value,
        priceGrowth: fields.priceGrowth.value,
        taxRate: fields.tax.value,
        discount: fields.discount.value,
        wholeSharesOnly: mode === "whole",
      })
    : null;
  const meaningful = result !== null && Number.isFinite(result.valueWithDrip) && result.valueWithDrip < 1e15;

  // Very different growth rates push the yield to levels no real investment pays.
  const startYield = (fields.dividend.value * frequency) / fields.price.value;
  const endYield =
    (startYield * (1 + fields.dividendGrowth.value / 100) ** (years - 1)) / (1 + fields.priceGrowth.value / 100) ** years;
  const unrealistic = endYield > 0.2 && endYield > startYield * 2;

  const difference = result ? result.valueWithDrip - result.valueWithCash : 0;
  const rows = result ? (showAll ? result.rows : result.rows.slice(0, PREVIEW_ROWS)) : [];
  const first = result?.firstFullShare;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div role="group" aria-label="DRIP inputs" className="card space-y-4 p-5 sm:p-6 lg:col-span-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField {...bind("shares")} label="Shares owned" />
          <NumberField {...bind("price")} label="Share price" prefix="$" />
          <NumberField {...bind("dividend")} label="Dividend per payment" prefix="$" hint="Per share, for one payment." />
          <SelectField
            id="drip-frequency"
            label="Payment schedule"
            value={v.frequency}
            onChange={(value) => setV((old) => ({ ...old, frequency: value }))}
            options={FREQUENCY_OPTIONS}
          />
        </div>
        <div className="border-t border-line pt-4">
          <p className="mb-2 text-sm font-medium text-ink">Reinvest into</p>
          <ModeToggle
            name="drip-mode"
            legend="Reinvest into"
            value={mode}
            onChange={setMode}
            options={[
              { value: "fractional", label: "Fractional shares" },
              { value: "whole", label: "Whole shares only" },
            ]}
          />
        </div>
        <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
          <NumberField {...bind("years")} label="Years" inputMode="numeric" hint="1 to 50." />
          <NumberField {...bind("discount")} label="DRIP discount" suffix="%" optional hint="Some company plans offer one." />
          <NumberField {...bind("dividendGrowth")} label="Dividend growth" suffix="%/yr" optional />
          <NumberField {...bind("priceGrowth")} label="Price growth" suffix="%/yr" optional />
          <NumberField {...bind("tax")} label="Dividend tax rate" suffix="%" optional />
        </div>
      </div>

      <section aria-label="DRIP results" className="card min-w-0 space-y-6 p-5 sm:p-6 lg:col-span-7">
        {!result ? (
          <FixInputs />
        ) : !meaningful ? (
          <p role="status" className="rounded-lg border border-warn/30 bg-warn/5 px-4 py-3 text-sm text-warn">
            These growth rates give a result too large to be meaningful. Try fewer years, or growth rates that are closer
            together.
          </p>
        ) : (
          <>
            {unrealistic && (
              <p className="rounded-lg border border-warn/30 bg-warn/5 px-4 py-3 text-sm text-warn">
                With these growth rates, the yield becomes unusually high by year {years}, so these results are not
                realistic. Try dividend and price growth rates that are closer together.
              </p>
            )}
            <HeroResult
              label={`Shares gained from reinvesting over ${years} ${years === 1 ? "year" : "years"}`}
              value={formatShares(result.sharesGained)}
              detail={`${formatShares(fields.shares.value)} shares become ${formatShares(result.endingShares)}`}
            />
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ResultTile
                label="Average reinvestment price"
                value={result.averagePrice === null ? "No shares bought" : formatCurrencyCents(result.averagePrice)}
                note="Total reinvested ÷ shares bought"
              />
              <ResultTile
                label="First payment that buys a full share"
                value={first ? `Payment ${first}` : "Not reached"}
                note={first ? `In year ${Math.ceil(first / frequency)}` : `Within ${years} ${years === 1 ? "year" : "years"}`}
              />
              <ResultTile
                label="Value with DRIP"
                value={formatCurrency(result.valueWithDrip)}
                note={
                  mode === "whole"
                    ? `Includes ${formatCurrencyCents(result.leftoverCash)} leftover cash`
                    : `At ${formatCurrencyCents(result.endingPrice)} per share`
                }
              />
              <ResultTile
                label="Value if you take cash"
                value={formatCurrency(result.valueWithCash)}
                note={`Includes ${formatCurrency(result.cashDividends)} in dividends kept as cash`}
              />
            </dl>
            <p className="text-sm text-ink/85">
              {Math.abs(difference) < 0.5
                ? "Reinvesting and taking cash end at about the same value here."
                : difference > 0
                  ? `Reinvesting ends ${formatCurrency(difference)} ahead of taking the cash.`
                  : `Reinvesting ends ${formatCurrency(-difference)} behind taking the cash, because the share price falls.`}
            </p>
            <div>
              <h2 className="text-sm font-semibold text-ink">Payment by payment</h2>
              <DataTable
                caption="What each reinvested dividend payment buys"
                headers={["Payment", "Year", "Dividend", "Price paid", "Shares bought", "Total shares", ...(mode === "whole" ? ["Leftover cash"] : [])]}
                rows={rows.map((r) => [
                  r.number,
                  r.year,
                  formatCurrencyCents(r.payment),
                  formatCurrencyCents(r.reinvestPrice),
                  r.bought.toLocaleString("en-US", { maximumFractionDigits: 3 }),
                  r.shares.toLocaleString("en-US", { maximumFractionDigits: 3 }),
                  ...(mode === "whole" ? [formatCurrencyCents(r.leftoverCash)] : []),
                ])}
              />
              {result.rows.length > PREVIEW_ROWS && (
                <button type="button" className="btn-secondary" aria-expanded={showAll} onClick={() => setShowAll((s) => !s)}>
                  {showAll ? `Show first ${PREVIEW_ROWS} payments` : `Show all ${result.rows.length} payments`}
                </button>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

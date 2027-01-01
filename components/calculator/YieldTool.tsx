"use client";

import { useState } from "react";
import DataTable from "@/components/blog/DataTable";
import { formatCurrency, formatCurrencyCents, formatPercent } from "@/lib/format";
import { dividendYields, priceForYield } from "@/lib/tools";
import { NumberField, SelectField } from "./Fields";
import { FixInputs, FREQUENCY_OPTIONS, HeroResult, readNumber, ResultTile } from "./ToolParts";

const PRICE_CHANGES = [-20, -10, 0, 10, 20];

export default function YieldTool() {
  const [price, setPrice] = useState("62");
  const [payments, setPayments] = useState(["0.45", "0.45", "0.48", "0.48"]);
  const [target, setTarget] = useState("3.5");
  const [amount, setAmount] = useState("5000");

  // Keep the latest payments when the schedule changes, and fill any gap with the oldest one.
  const changeFrequency = (value: string) =>
    setPayments((old) => {
      const count = Number(value);
      const kept = old.slice(-count);
      return [...Array<string>(count - kept.length).fill(kept[0]), ...kept];
    });

  const priceIn = readNumber(price, "Share price", { above: true });
  const paymentsIn = payments.map((p) => readNumber(p, "Payment"));
  const targetIn = readNumber(target, "Target yield", { max: 100, optional: true });
  const amountIn = readNumber(amount, "Amount to invest", { max: 1_000_000_000, optional: true });
  const valid = ![priceIn, targetIn, amountIn, ...paymentsIn].some((f) => f.error);

  const y = dividendYields(priceIn.value, paymentsIn.map((p) => p.value));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div role="group" aria-label="Dividend yield inputs" className="card space-y-4 p-5 sm:p-6 lg:col-span-5">
        <NumberField id="yield-price" label="Current share price" prefix="$" value={price} onChange={setPrice} error={priceIn.error} />
        <SelectField
          id="yield-frequency"
          label="Payment schedule"
          value={String(payments.length)}
          onChange={changeFrequency}
          options={FREQUENCY_OPTIONS}
        />
        <fieldset>
          <legend className="text-sm font-medium text-ink">Dividends per share, last 12 months</legend>
          <p className="mb-3 mt-1 text-xs leading-relaxed text-muted">Oldest first. Leave out one-time special dividends.</p>
          <div className="grid grid-cols-2 gap-3">
            {payments.map((p, i) => (
              <NumberField
                key={i}
                id={`yield-payment-${i + 1}`}
                label={i === payments.length - 1 ? "Latest payment" : `Payment ${i + 1}`}
                prefix="$"
                value={p}
                onChange={(v) => setPayments((old) => old.map((x, k) => (k === i ? v : x)))}
                error={paymentsIn[i].error}
              />
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
          <NumberField id="yield-target" label="Target yield" suffix="%" optional value={target} onChange={setTarget} error={targetIn.error} />
          <NumberField id="yield-amount" label="Amount to invest" prefix="$" optional value={amount} onChange={setAmount} error={amountIn.error} />
        </div>
      </div>

      <section aria-label="Dividend yield results" className="card space-y-6 p-5 sm:p-6 lg:col-span-7">
        {!valid ? (
          <FixInputs />
        ) : (
          <>
            <HeroResult
              label="Forward dividend yield"
              value={formatPercent(y.forwardYield)}
              detail={`${formatCurrencyCents(y.forwardDividend)} a year per share at the latest payment rate`}
            />
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ResultTile
                label="Trailing dividend yield"
                value={formatPercent(y.trailingYield)}
                note={`${formatCurrencyCents(y.trailingDividend)} per share paid in the last 12 months`}
              />
              {amountIn.value > 0 && (
                <ResultTile
                  label={`Yearly income on ${formatCurrency(amountIn.value)}`}
                  value={formatCurrencyCents((amountIn.value * y.forwardYield) / 100)}
                  note="Before tax, at the forward yield"
                />
              )}
              {targetIn.value > 0 && y.forwardDividend > 0 && (
                <ResultTile
                  label={`Share price for a ${targetIn.value}% yield`}
                  value={formatCurrencyCents(priceForYield(y.forwardDividend, targetIn.value))}
                  note={
                    y.forwardYield >= targetIn.value
                      ? "Today's price already meets this target"
                      : `${formatPercent((1 - y.forwardYield / targetIn.value) * 100, 1)} below today's price`
                  }
                />
              )}
            </dl>
            <div>
              <h2 className="text-sm font-semibold text-ink">How the yield moves with the share price</h2>
              <DataTable
                caption="Forward dividend yield at different share prices"
                headers={["Price change", "Share price", "Forward yield"]}
                rows={PRICE_CHANGES.map((c) => {
                  const p = priceIn.value * (1 + c / 100);
                  return [
                    c === 0 ? "Today" : `${c > 0 ? "+" : "−"}${Math.abs(c)}%`,
                    formatCurrencyCents(p),
                    formatPercent((y.forwardDividend / p) * 100),
                  ];
                })}
              />
              <p className="text-xs text-muted">Assumes the dividend stays the same while the price changes.</p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { YearRow } from "@/lib/dividend";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";


type View = "value" | "income";

const SEGMENTS = [
  { key: "principal", label: "Initial investment", fill: "fill-chart-principal", swatch: "bg-chart-principal" },
  { key: "contributions", label: "Contributions", fill: "fill-chart-contributions", swatch: "bg-chart-contributions" },
  { key: "dividends", label: "Dividends", fill: "fill-chart-dividends", swatch: "bg-chart-dividends" },
  { key: "growth", label: "Price growth", fill: "fill-chart-growth", swatch: "bg-chart-growth" },
] as const;

type Bar = {
  year: number;
  totalValue: number;
  principal: number;
  contributions: number;
  dividends: number;
  /** Change in value from the share price. Negative when prices fall. */
  growth: number;
  netIncome: number;
  grossIncome: number;
};

function buildBars(rows: YearRow[], startingValue: number): Bar[] {
  let cumulativeDividends = 0;
  return rows.map((r) => {
    cumulativeDividends += r.netDividends;
    return {
      year: r.year,
      totalValue: r.totalValue,
      principal: startingValue,
      contributions: r.totalContributed - startingValue,
      dividends: cumulativeDividends,
      growth: r.totalValue - r.totalContributed - cumulativeDividends,
      netIncome: r.netDividends,
      grossIncome: r.grossDividends,
    };
  });
}

/** Rounds the axis maximum up to a tidy number so gridlines land on readable values. */
function niceMax(value: number): number {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10].find((s) => s * magnitude >= value) ?? 10;
  return step * magnitude;
}

/**
 * Interactive SVG bar chart. Hover, tap, or use the arrow keys to inspect a year.
 * "Portfolio value" stacks what makes up the balance; "Dividend income" shows each year's payout.
 */
export default function GrowthChart({ rows, startingValue }: { rows: YearRow[]; startingValue: number }) {
  const [view, setView] = useState<View>("value");
  const [active, setActive] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");
  // Draw at the real on-screen width so labels keep their size on phones
  // instead of shrinking a wide drawing to fit.
  const frame = useRef<HTMLDivElement>(null);
  const [WIDTH, setWidth] = useState(720);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(Math.round(entry.contentRect.width), 260)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (rows.length === 0) return null;

  const compact = WIDTH < 480;
  const HEIGHT = compact ? 220 : 280;
  const PAD = { top: 16, right: 8, bottom: 28, left: compact ? 44 : 60 };
  const INNER_W = WIDTH - PAD.left - PAD.right;
  const INNER_H = HEIGHT - PAD.top - PAD.bottom;

  const bars = buildBars(rows, startingValue);
  const n = bars.length;
  const index = active === null || active >= n ? n - 1 : active;
  const current = bars[index];

  const max = niceMax(Math.max(...bars.map((b) => (view === "value" ? b.totalValue : b.netIncome))));
  const band = INNER_W / n;
  const barW = Math.max(band * 0.68, 1.5);
  const x = (i: number) => PAD.left + i * band + (band - barW) / 2;
  const y = (v: number) => PAD.top + INNER_H - (Math.max(v, 0) / max) * INNER_H;
  const labelStep = Math.ceil(n / Math.max(Math.floor(INNER_W / 44), 2));

  const describe = (b: Bar) =>
    view === "value"
      ? `Year ${b.year}: total value ${formatCurrency(b.totalValue)}.`
      : `Year ${b.year}: dividend income ${formatCurrency(b.netIncome)}, about ${formatCurrency(b.netIncome / 12)} a month.`;

  const select = (i: number, fromKeyboard = false) => {
    const next = Math.min(Math.max(i, 0), n - 1);
    setActive(next);
    if (fromKeyboard) setAnnounce(describe(bars[next]));
  };

  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * WIDTH;
    select(Math.floor((svgX - PAD.left) / band));
  };

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const moves: Record<string, number> = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: n - 1 };
    if (e.key in moves) {
      e.preventDefault();
      select(moves[e.key], true);
    }
  };

  const first = bars[0];
  const last = bars[n - 1];
  const summary =
    view === "value"
      ? `Bar chart of portfolio value by year, from ${formatCurrency(first.totalValue)} in year 1 to ${formatCurrency(last.totalValue)} in year ${last.year}. Use the left and right arrow keys to inspect each year.`
      : `Bar chart of yearly dividend income, from ${formatCurrency(first.netIncome)} in year 1 to ${formatCurrency(last.netIncome)} in year ${last.year}. Use the left and right arrow keys to inspect each year.`;

  // Tooltip position as a percentage of the chart width, kept inside the frame.
  const tipLeft = ((x(index) + barW / 2) / WIDTH) * 100;
  const tipAlign = tipLeft < 22 ? "translate-x-0" : tipLeft > 78 ? "-translate-x-full" : "-translate-x-1/2";

  return (
    <figure>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Chart view" className="inline-flex rounded-lg border border-line bg-paper p-0.5 text-sm">
          {(
            [
              ["value", "Portfolio value"],
              ["income", "Dividend income"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                view === key ? "bg-accent font-semibold text-accent-ink" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">Hover, tap, or use arrow keys</p>
      </div>

      <div ref={frame} className="relative">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={summary}
          tabIndex={0}
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
          onKeyDown={onKeyDown}
          onFocus={() => active === null && select(n - 1, true)}
          onBlur={() => setActive(null)}
          className="h-auto w-full touch-pan-y rounded-lg"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <g key={f}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={y(f * max)}
                y2={y(f * max)}
                className="stroke-line"
                strokeWidth="1"
                strokeDasharray={f === 0 ? undefined : "3 4"}
              />
              <text x={PAD.left - 10} y={y(f * max) + 4} textAnchor="end" fontSize="11" className="fill-muted">
                {formatCompactCurrency(f * max)}
              </text>
            </g>
          ))}

          {bars.map((b, i) => {
            const opacity = active === null || i === index ? 1 : 0.5;
            if (view === "income") {
              return (
                <rect
                  key={b.year}
                  x={x(i)}
                  y={y(b.netIncome)}
                  width={barW}
                  height={Math.max(PAD.top + INNER_H - y(b.netIncome), 0)}
                  rx={Math.min(barW / 3, 3)}
                  className="fill-chart-dividends transition-opacity"
                  opacity={opacity}
                />
              );
            }
            // Stack the positive parts. If prices fell, growth is negative, so scale the
            // remaining parts down so the bar still matches the real total value.
            const parts = SEGMENTS.map((s) => Math.max(b[s.key], 0));
            const positive = parts.reduce((a, v) => a + v, 0);
            const scale = positive > 0 ? Math.max(b.totalValue, 0) / positive : 0;
            let base = 0;
            return (
              <g key={b.year} opacity={opacity} className="transition-opacity">
                {SEGMENTS.map((s, k) => {
                  const v = parts[k] * scale;
                  const top = y(base + v);
                  const h = y(base) - top;
                  base += v;
                  return h > 0 ? <rect key={s.key} x={x(i)} y={top} width={barW} height={h} className={s.fill} /> : null;
                })}
              </g>
            );
          })}

          {bars.map((b, i) =>
            i % labelStep === 0 || i === n - 1 ? (
              <text key={b.year} x={x(i) + barW / 2} y={HEIGHT - 10} textAnchor="middle" fontSize="11" className="fill-muted">
                {b.year}
              </text>
            ) : null,
          )}
        </svg>

        {active !== null && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 z-10 w-52 rounded-lg border border-line bg-raised/95 p-3 text-xs shadow-xl backdrop-blur ${tipAlign}`}
          style={{ left: `${tipLeft}%` }}
        >
          <p className="font-semibold text-ink">Year {current.year}</p>
          {view === "value" ? (
            <dl className="mt-1.5 space-y-1 tabular-nums">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Total value</dt>
                <dd className="font-semibold text-accent">{formatCurrency(current.totalValue)}</dd>
              </div>
              {SEGMENTS.map((s) => (
                <div key={s.key} className="flex justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-muted">
                    <span className={`inline-block h-2 w-2 rounded-sm ${s.swatch}`} />
                    {s.label}
                  </dt>
                  <dd className="text-ink">{formatCurrency(current[s.key])}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <dl className="mt-1.5 space-y-1 tabular-nums">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Yearly income</dt>
                <dd className="font-semibold text-accent">{formatCurrency(current.netIncome)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Per month</dt>
                <dd className="text-ink">{formatCurrency(current.netIncome / 12)}</dd>
              </div>
              {current.grossIncome !== current.netIncome && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Before tax</dt>
                  <dd className="text-ink">{formatCurrency(current.grossIncome)}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
        )}
      </div>

      <p role="status" className="sr-only">
        {announce}
      </p>

      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
        {view === "value" ? (
          SEGMENTS.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 rounded-sm ${s.swatch}`} /> {s.label}
            </span>
          ))
        ) : (
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-sm bg-chart-dividends" /> Dividend income
            each year (after any tax)
          </span>
        )}
      </figcaption>
    </figure>
  );
}

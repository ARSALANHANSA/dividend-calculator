import { parseNumber } from "@/lib/validation";

/** Reads one number field. Blank optional fields count as 0. */
export function readNumber(
  raw: string,
  label: string,
  { min = 0, max = 1_000_000, above = false, optional = false, integer = false } = {},
): { value: number; error?: string } {
  if (optional && raw.trim() === "") return { value: 0 };
  const value = parseNumber(raw);
  if (Number.isNaN(value)) return { value, error: `${label} must be a number.` };
  if (integer && !Number.isInteger(value)) return { value, error: `${label} must be a whole number.` };
  if (above ? value <= min : value < min) return { value, error: `${label} must be ${above ? "more than" : "at least"} ${min}.` };
  if (value > max) return { value, error: `${label} cannot be more than ${max.toLocaleString("en-US")}.` };
  return { value };
}

export const FREQUENCY_OPTIONS = [
  { value: "12", label: "Monthly" },
  { value: "4", label: "Quarterly" },
  { value: "2", label: "Semi-annual" },
  { value: "1", label: "Annual" },
];

/** Headline figure, matching the main calculator's results card. */
export function HeroResult({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div
      aria-live="polite"
      className="rounded-2xl bg-gradient-to-br from-accent via-[#2DD4BF] to-[#5EEAD4] px-5 py-5 text-accent-ink sm:px-6"
    >
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-1 text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">{value}</p>
      <p className="mt-1 text-sm font-medium">{detail}</p>
    </div>
  );
}

export function ResultTile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-line bg-raised/60 p-4">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-1 text-xl font-bold tabular-nums text-ink">{value}</dd>
      {note && <dd className="mt-0.5 text-xs text-muted">{note}</dd>}
    </div>
  );
}

export function FixInputs() {
  return (
    <p role="status" className="rounded-lg border border-warn/30 bg-warn/5 px-4 py-3 text-sm text-warn">
      Fix the highlighted fields to see your results.
    </p>
  );
}

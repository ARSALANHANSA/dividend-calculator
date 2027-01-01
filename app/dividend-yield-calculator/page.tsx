import Link from "next/link";
import ToolPage, { Formula } from "@/components/ToolPage";
import YieldTool from "@/components/calculator/YieldTool";
import { yieldTool } from "@/data/tools";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: yieldTool.metaTitle,
  description: yieldTool.metaDescription,
  path: yieldTool.path,
  absoluteTitle: true,
});

export default function DividendYieldCalculatorPage() {
  return (
    <ToolPage tool={yieldTool} calculator={<YieldTool />}>
      <h2>The formulas</h2>
      <Formula label="Trailing dividend yield">Dividends paid in the last 12 months ÷ Share price × 100</Formula>
      <Formula label="Forward dividend yield">Latest payment × Payments per year ÷ Share price × 100</Formula>
      <Formula label="Share price for a target yield">Annual dividend ÷ Target yield</Formula>
      <p>
        The target price uses the forward dividend. It shows the price at which the yield would reach your target, not
        what the share is worth.
      </p>

      <h2>Worked example</h2>
      <p>
        A share costs $62. Its last four quarterly dividends were $0.45, $0.45, $0.48 and $0.48. These are the values
        already in the calculator above.
      </p>
      <ol>
        <li>
          <strong>Trailing yield:</strong> the payments add up to $1.86, and $1.86 ÷ $62 = 3.00%.
        </li>
        <li>
          <strong>Forward yield:</strong> $0.48 × 4 = $1.92, and $1.92 ÷ $62 = 3.10%.
        </li>
        <li>
          <strong>Price for a 3.5% yield:</strong> $1.92 ÷ 0.035 = $54.86, which is 11.5% below today&apos;s price.
        </li>
      </ol>
      <p>
        The forward yield is higher because the dividend was raised during the year. At that rate, $5,000 invested would
        pay about $155 a year before tax.
      </p>

      <h2>Before you rely on a yield</h2>
      <p>
        A yield can rise only because the share price has fallen, so a very high one is worth checking. Look at the{" "}
        <Link href="/dividend-guides/payout-ratio">payout ratio</Link> to see whether earnings cover the dividend. Future
        dividends can also be raised, cut or stopped.
      </p>

      <h2>Where to go next</h2>
      <ul>
        <li>
          To learn the method by hand, read the{" "}
          <Link href="/dividend-guides/dividend-yield">guide to calculating dividend yield</Link>.
        </li>
        <li>
          To project income over many years, use the <Link href="/">dividend calculator</Link>.
        </li>
        <li>
          If you already own the shares, compare{" "}
          <Link href="/blog/yield-on-cost-vs-current-yield">yield on cost and current yield</Link>.
        </li>
      </ul>
    </ToolPage>
  );
}

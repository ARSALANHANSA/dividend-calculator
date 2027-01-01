import Link from "next/link";
import DataTable from "@/components/blog/DataTable";
import ToolPage, { Formula } from "@/components/ToolPage";
import DripTool from "@/components/calculator/DripTool";
import { dripTool } from "@/data/tools";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: dripTool.metaTitle,
  description: dripTool.metaDescription,
  path: dripTool.path,
  absoluteTitle: true,
});

export default function DripCalculatorPage() {
  return (
    <ToolPage tool={dripTool} calculator={<DripTool />}>
      <h2>The formulas</h2>
      <Formula label="Shares bought by each payment">
        (Payment after tax + Leftover cash) ÷ (Share price × (1 − DRIP discount))
      </Formula>
      <Formula label="Average reinvestment price">Total amount reinvested ÷ Shares bought</Formula>
      <p>
        With whole shares only, the first result is rounded down and the rest waits as cash. With fractional shares,
        there is no leftover cash.
      </p>

      <h2>Worked example</h2>
      <p>
        You own 150 shares at $40, and each pays $0.40 a quarter. The price and dividend stay the same for a year, with no
        tax. The first payment is 150 × $0.40 = $60.
      </p>
      <DataTable
        caption="150 shares after four reinvested quarterly payments, by type of plan"
        headers={["Type of plan", "First payment buys", "Shares after one year", "Leftover cash"]}
        rows={[
          ["Fractional shares", "1.5 shares", "156.09", "$0"],
          ["Whole shares only", "1 share, $20 left", "156", "$3.20"],
          ["Fractional, 5% discount", "1.579 shares", "156.42", "$0"],
        ]}
      />
      <p>
        Whole shares end up only slightly behind, because the leftover cash is used later. To check these numbers, enter
        150 shares and 1 year, and set both growth rates to 0%.
      </p>

      <h2>What this calculator assumes</h2>
      <ul>
        <li>The share price changes evenly through the year, and the dividend changes once a year.</li>
        <li>Dividends taken as cash earn no interest.</li>
        <li>Fees are not included, and any extra tax on a DRIP discount is not calculated.</li>
      </ul>
      <p>
        In the US, reinvested dividends are generally taxable in the year they are paid. Each reinvestment also adds to
        your <Link href="/blog/cost-basis-for-drip-shares">cost basis</Link>.
      </p>

      <h2>Where to go next</h2>
      <ul>
        <li>
          To learn how plans work, read the{" "}
          <Link href="/dividend-guides/dividend-reinvestment-drip">dividend reinvestment guide</Link>.
        </li>
        <li>
          To add monthly contributions and project your income, use the <Link href="/">dividend calculator</Link>.
        </li>
        <li>
          To aim for one new share per payment, see{" "}
          <Link href="/blog/how-many-shares-for-dividends-to-buy-one-free-share">how many shares you need</Link>.
        </li>
      </ul>
    </ToolPage>
  );
}

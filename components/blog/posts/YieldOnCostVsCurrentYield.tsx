import Link from "next/link";
import DataTable from "../DataTable";

export default function YieldOnCostVsCurrentYield() {
  return (
    <>
      <p className="!mt-0">
        Two investors can own the same stock and report two very different yields. One says 3.7%. The other says 5.4%.
        Neither is wrong. They are measuring different things. This article explains yield on cost and current yield,
        shows how far apart they drift over time, and covers when each number is actually useful.
      </p>

      <h2>What is current yield?</h2>
      <p>Current yield compares the annual dividend with today&apos;s share price:</p>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Current yield = annual dividend per share ÷ current share price
        </p>
      </div>
      <p>
        It answers one question: if I bought today, what income would I get for each dollar I put in? That makes it the
        right number for comparing a stock you might buy against other options. Our{" "}
        <Link href="/dividend-yield-calculator">dividend yield calculator</Link> works it out from recent payments, and the{" "}
        <Link href="/dividend-guides/dividend-yield">dividend yield guide</Link> covers the formula, trailing vs.
        forward yield, and why yield moves when the price does.
      </p>

      <h2>What is yield on cost?</h2>
      <p>Yield on cost (YOC) compares the dividend with what you originally paid:</p>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Yield on cost = annual dividend per share ÷ your purchase price per share
        </p>
      </div>
      <p>
        It answers a different question: how much income is my original money producing now? The dividend can grow
        while your purchase price stays fixed, so YOC rises over time for a growing dividend.
      </p>
      <p>
        The <Link href="/">Dividend Calculator</Link> reports a portfolio version: the final year&apos;s dividends
        divided by the total money you contributed (your initial investment plus any additions).
      </p>

      <h2>A worked example: the same share, two yields</h2>
      <p>
        Say you buy a share at $50 that pays $1.75 a year, a 3.5% yield. Assume the dividend grows 5% a year and the
        share price grows 4% a year (these are the calculator&apos;s default example values, not predictions).
      </p>
      <DataTable
        caption="Current yield vs. yield on cost for a $50 share paying $1.75 with 5% dividend growth and 4% price growth"
        headers={["Year", "Dividend / share", "Share price", "Current yield", "Yield on cost"]}
        rows={[
          ["1", "$1.75", "$52.00", "3.4%", "3.5%"],
          ["10", "$2.71", "$74.01", "3.7%", "5.4%"],
          ["20", "$4.42", "$109.56", "4.0%", "8.8%"],
        ]}
      />
      <p>
        By year 20 the dividend is about 2.5 times larger, so YOC has climbed to 8.8%. Current yield has barely moved,
        because the price rose alongside the dividend. Someone buying the same share in year 20 would earn about 4.0%,
        not 8.8%.
      </p>
      <p>
        The portfolio version tells the same story. With 200 starting shares, $100 added every month and dividends
        reinvested, the calculator shows about $4,055 of income in year 20 on $34,000 contributed, which is a yield on
        cost of 11.93%. Measured against the portfolio&apos;s ending value of about $103,584, that same income is only
        about 3.9%.
      </p>
      <p>
        The gap is real, but it is mostly a result of the denominator. YOC divides by a number frozen in the past.
      </p>

      <h2>Why yield on cost can mislead</h2>
      <ul>
        <li>
          <strong>It ignores opportunity cost.</strong> A $50 stock now worth $110 has a $110 claim on your money. If
          its current yield is 4.0%, then holding it means accepting 4.0% on that capital, not 8.8%. YOC does not show
          what you give up by staying put.
        </li>
        <li>
          <strong>It flatters long holdings.</strong> The older the purchase, the bigger the number, whether or not the
          investment was a good one. A stock bought long ago at a low price can show a huge YOC while the
          company&apos;s dividend growth has stalled.
        </li>
        <li>
          <strong>It is hard to compare.</strong> Two investors holding the same stock can post different YOCs just
          because they bought at different times. The number describes your history, not the stock.
        </li>
        <li>
          <strong>Reinvestment and contributions blur it.</strong> Each reinvested dividend and each new contribution
          is bought at a different price, so a single portfolio-level YOC is an average of many purchase prices. In the
          calculator, the reinvested dividends are not counted as contributed money, so DRIP pushes the ratio higher by
          growing income without growing the denominator.
        </li>
      </ul>

      <h2>When yield on cost is useful</h2>
      <p>YOC is not a bad metric. It is a good personal progress metric:</p>
      <ul>
        <li>
          <strong>Tracking income growth.</strong> It shows how much your original capital now produces, which is what
          many income-focused investors care about.
        </li>
        <li>
          <strong>Setting income goals.</strong> If you need a certain amount of income, YOC shows how close your cost
          base is to delivering it. Our post on{" "}
          <Link href="/blog/how-much-to-invest-for-1000-a-month-in-dividends">
            how much you need to invest to make $1,000 a month
          </Link>{" "}
          pairs well with this.
        </li>
        <li>
          <strong>Seeing the power of dividend growth.</strong> A rising YOC is a clean way to see how{" "}
          <Link href="/dividend-guides/dividend-growth">dividend growth</Link> compounds.
        </li>
      </ul>
      <p>The key is to use it for what it measures: your income relative to your own cost.</p>

      <h2>Use current yield to decide, YOC to track</h2>
      <p>A simple rule of thumb:</p>
      <ul>
        <li>
          <strong>Deciding whether to buy or hold more?</strong> Look at current yield, along with dividend growth and
          the <Link href="/dividend-guides/payout-ratio">payout ratio</Link>.
        </li>
        <li>
          <strong>Checking how your income has grown?</strong> Look at yield on cost.
        </li>
      </ul>
      <p>
        Mixing the two up is the common mistake. Comparing your 8.8% YOC to a new stock&apos;s 4.0% current yield is
        not a fair comparison.
      </p>

      <h2>High starting yield vs. high growth</h2>
      <p>
        YOC also exposes a trade-off. Compare two per-share dividends bought at $50 each (no reinvestment, dividends
        only):
      </p>
      <ul>
        <li>
          <strong>Stock A:</strong> pays $1.75 (3.5%) and grows 5% a year.
        </li>
        <li>
          <strong>Stock B:</strong> pays $3.00 (6.0%) and does not grow.
        </li>
      </ul>
      <p>
        Stock B looks better for years. But Stock A&apos;s annual dividend passes $3.00 in year 13 ($3.14 vs. $3.00).
        By year 20, A&apos;s YOC is 8.8% against B&apos;s fixed 6.0%. Cumulative dividends catch up around year 22.
      </p>
      <p>
        This ignores price changes, risk, taxes and the chance that either dividend is cut, so it is not a case for one
        stock over the other. It shows why starting yield alone says little about where income ends up.
      </p>

      <h2>Try it yourself</h2>
      <p>
        Open the <Link href="/">Dividend Calculator</Link> and run these experiments:
      </p>
      <ol>
        <li>
          Keep the defaults and watch the <strong>yield on cost</strong> column rise each year.
        </li>
        <li>Set dividend growth to 0%. YOC then rises only because of contributions and reinvestment, not growth.</li>
        <li>Switch DRIP off and compare the final-year income and yield on cost.</li>
        <li>Set share price growth to 0% and see how closely current yield and YOC track each other.</li>
      </ol>
      <p>Changing one input at a time shows which assumption drives the number.</p>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function YieldOnCostKeyTakeaways() {
  return (
    <>
      <h2>Key takeaways</h2>
      <ul>
        <li>
          <strong>Current yield</strong> = dividend ÷ today&apos;s price. Use it to compare opportunities.
        </li>
        <li>
          <strong>Yield on cost</strong> = dividend ÷ what you paid. Use it to track your own income growth.
        </li>
        <li>
          A rising YOC mostly reflects dividend growth and time, not a better investment than a new purchase would be.
        </li>
        <li>Neither number predicts future returns, and dividends can be cut or suspended at any time.</li>
      </ul>
    </>
  );
}

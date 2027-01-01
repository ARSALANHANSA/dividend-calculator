import Link from "next/link";
import DataTable from "../DataTable";

export default function RetireOnDividends() {
  return (
    <>
      <p className="!mt-0 rounded-xl border border-line bg-surface p-5">
        <strong>Quick answer: </strong>
        To retire on dividends, divide the yearly income your portfolio must provide by the dividend yield you expect.
        $3,000 a month ($36,000 a year) takes about $900,000 at a 4% yield, $1.2 million at 3%, or $720,000 at 5%,
        before taxes. Most retirees need less than they think, because dividends only have to fill the gap that Social
        Security and any pension leave. They usually need more than they think, too, because that income has to keep
        rising with inflation for 25 years or longer.
      </p>
      <p>
        This guide works through the full picture: how to size your income gap, how much capital each income level
        requires, what taxes and inflation do to the target, how long it takes to build the portfolio, and how living
        on dividends compares with the familiar 4% rule. Every projection comes from our free{" "}
        <Link href="/">Dividend Calculator</Link>, so you can rerun it with your own numbers.
      </p>

      <h2>Step 1: Find your income gap, not your total spending</h2>
      <p>
        Your dividend portfolio doesn&apos;t have to pay for everything. Start with what you expect to spend each year
        in retirement, then subtract income you&apos;ll receive from other sources:
      </p>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Income gap = Annual retirement spending − (Social Security + pensions + other income)
        </p>
        <p className="mt-1 font-medium tabular-nums text-ink">Portfolio needed = Income gap ÷ Dividend yield</p>
      </div>
      <p>
        For example, a couple expecting to spend $5,000 a month who will receive $2,000 a month from Social Security
        has a gap of $3,000 a month, or $36,000 a year. At a 4% yield, that gap takes $36,000 ÷ 0.04 = $900,000. Without
        counting Social Security, the same couple would think they need $1.5 million.
      </p>
      <p>
        Your estimated Social Security benefit is on your statement at ssa.gov. Use the benefit for the age you actually
        plan to claim, since it changes depending on when you start.
      </p>

      <h2>How much you need for each monthly income</h2>
      <p>
        The table shows the portfolio required at three realistic yields for a diversified dividend portfolio. Figures
        are before taxes and assume the dividend holds steady:
      </p>
      <DataTable
        caption="Portfolio needed to retire on dividends by monthly income and dividend yield"
        headers={["Monthly income", "Yearly income", "At 3% yield", "At 4% yield", "At 5% yield"]}
        rows={[
          ["$2,000", "$24,000", "$800,000", "$600,000", "$480,000"],
          ["$3,000", "$36,000", "$1,200,000", "$900,000", "$720,000"],
          ["$4,000", "$48,000", "$1,600,000", "$1,200,000", "$960,000"],
          ["$5,000", "$60,000", "$2,000,000", "$1,500,000", "$1,200,000"],
        ]}
      />
      <p>
        A higher yield shrinks the target, but it usually means slower dividend growth or more risk of a cut, which
        matters a great deal over a long retirement (see the inflation section below). For a single income level broken
        down in more detail, read{" "}
        <Link href="/blog/how-much-to-invest-for-1000-a-month-in-dividends">
          how much you need to invest to make $1,000 a month in dividends
        </Link>
        .
      </p>

      <h2>Taxes raise the target</h2>
      <p>
        If your dividends land in a taxable account, you need more pre-tax income to spend the same amount. In the US,
        qualified dividends are taxed at 0%, 15% or 20% depending on taxable income, plus a 3.8% net investment income
        tax for higher earners. Ordinary (non-qualified) dividends, including most REIT payouts, are taxed at regular
        income tax rates. Divide your income gap by (1 − tax rate) to find the pre-tax figure:
      </p>
      <DataTable
        caption="Portfolio needed for $3,000 a month after tax at a 4% dividend yield"
        headers={["Tax rate on dividends", "Pre-tax income needed", "Portfolio needed at 4%"]}
        rows={[
          ["0%", "$36,000", "$900,000"],
          ["15%", "$42,353", "$1,058,824"],
          ["20%", "$45,000", "$1,125,000"],
          ["23.8% (20% + NIIT)", "$47,244", "$1,181,102"],
        ]}
      />
      <p>
        Many retirees with moderate taxable income pay 0% on qualified dividends, which is one reason dividend income
        can be tax-efficient in retirement. See{" "}
        <Link href="/blog/how-much-dividend-income-is-tax-free">how much dividend income is tax-free</Link> for the limits,
        including the extra deductions after age 65. Dividends held inside a traditional IRA or 401(k) are not taxed when paid,
        but withdrawals are taxed as ordinary income, and required minimum distributions generally begin at age 73
        under current rules. Qualified withdrawals from a Roth IRA are tax-free. The{" "}
        <Link href="/dividend-guides/dividend-taxes">dividend taxes guide</Link> explains qualified dividends, the
        holding period and Form 1099-DIV. Tax rules change and depend on your situation, so confirm your numbers with a
        tax professional.
      </p>

      <h2>Inflation: the risk most dividend plans underestimate</h2>
      <p>
        $3,000 a month buys less every year. At 3% inflation, matching today&apos;s $3,000 takes about $5,418 a month
        in 20 years. A retirement that lasts 25 or 30 years needs income that grows, not just income that arrives.
      </p>
      <p>
        We ran a $900,000 portfolio at a 4% yield through the calculator in retirement mode: dividends taken as cash
        (DRIP off), a flat share price, and no new money. The &ldquo;needed&rdquo; column is the original $36,000
        increased by 3% inflation each year:
      </p>
      <DataTable
        caption="Yearly dividend income from $900,000 at different dividend growth rates compared with inflation"
        headers={["Retirement year", "0% dividend growth", "2% dividend growth", "5% dividend growth", "Needed at 3% inflation"]}
        rows={[
          ["Year 1", "$36,000", "$36,000", "$36,000", "$36,000"],
          ["Year 10", "$36,000", "$43,023", "$55,848", "$46,972"],
          ["Year 20", "$36,000", "$52,445", "$90,970", "$63,126"],
          ["Year 30", "$36,000", "$63,930", "$148,181", "$84,836"],
        ]}
      />
      <p>
        The difference is stark. A portfolio whose dividends never grow covers only about 42% of the inflation-adjusted
        need by year 30. At 2% dividend growth the shortfall still widens every year. At 5% growth, income comfortably
        outpaces inflation and leaves room to reinvest the surplus. This is why many dividend investors favor
        companies with a long record of raising payouts over the highest current yield. The{" "}
        <Link href="/dividend-guides/dividend-growth">dividend growth guide</Link> covers how to choose a realistic
        growth assumption, and the <Link href="/dividend-guides/payout-ratio">payout ratio guide</Link> explains how
        to judge whether growth is sustainable.
      </p>

      <h2>How long it takes to build a dividend retirement portfolio</h2>
      <p>
        Suppose your goal is $3,000 a month and you start with $50,000 already invested at a 4% yield, paid quarterly,
        with every dividend reinvested and no taxes. Here is how many years the calculator shows before yearly dividend
        income reaches $36,000:
      </p>
      <DataTable
        caption="Years to reach $3,000 a month in dividends starting from $50,000"
        headers={["Monthly contribution", "Years with no growth", "Years with 5% dividend growth and 4% price growth", "Your money in (growth case)"]}
        rows={[
          ["$1,000", "32 years", "20 years", "$290,000"],
          ["$2,000", "22 years", "15 years", "$410,000"],
          ["$3,000", "17 years", "13 years", "$518,000"],
        ]}
      />
      <p>
        In the growth scenario at $1,000 a month, you contribute $290,000 of your own money and reinvested dividends
        plus growth do the rest. Two levers matter most: how much you add each month, and whether your holdings raise
        their dividends. Starting earlier is the third, because it gives both levers more years to work. Paying 15% tax
        on dividends along the way, instead of investing through a tax-advantaged account, stretches the $2,000-a-month
        growth case from 15 years to 17. The{" "}
        <Link href="/dividend-guides/dividend-reinvestment-drip">DRIP guide</Link> shows why reinvesting is so powerful
        during these building years.
      </p>

      <h2>Living on dividends vs. the 4% rule</h2>
      <p>
        The best-known retirement guideline, the 4% rule, comes from 1990s research by financial planner William Bengen.
        It suggests withdrawing 4% of your portfolio in the first year, then raising the dollar amount with inflation,
        selling shares as needed. A dividend strategy instead lives on the income the portfolio pays and aims to leave
        the shares untouched. Each approach has real strengths:
      </p>
      <ul>
        <li>
          <strong>You don&apos;t have to sell in a downturn.</strong> Living on dividends means you aren&apos;t forced
          to sell shares when prices are low, which reduces sequence-of-returns risk as long as the dividends hold up.
        </li>
        <li>
          <strong>Dividends can be cut.</strong> Dividend income is not guaranteed. Payouts fell sharply across many
          companies during the 2008–2009 financial crisis, and a portfolio concentrated in a few sectors can see larger
          cuts. Selling shares under the 4% rule doesn&apos;t depend on any company&apos;s board.
        </li>
        <li>
          <strong>Yield determines how much you need.</strong> At a 4% yield, both approaches need about the same
          portfolio. At a 3% yield, a pure dividend strategy needs a third more capital than the 4% rule for the same
          starting income.
        </li>
        <li>
          <strong>Your principal is more likely to remain.</strong> Spending only dividends tends to preserve the
          share count, which can matter if you want to leave money to heirs.
        </li>
        <li>
          <strong>Total return is what counts.</strong> A dollar of dividends and a dollar from selling shares spend the
          same. Choosing stocks only for yield can lower total return and concentrate risk.
        </li>
      </ul>
      <p>
        Many retirees blend the two: they spend dividends first and sell a small number of shares only when income
        falls short, keeping a buffer of one to two years of expenses in cash or short-term bonds so a dividend cut or
        market slump doesn&apos;t force an immediate change.
      </p>

      <h2>Building a dividend portfolio that can last</h2>
      <ul>
        <li>
          <strong>Diversify across sectors.</strong> Utilities, consumer staples, healthcare, financials, industrials
          and technology each respond differently to the economy. A broad dividend ETF such as{" "}
          <Link href="/dividend-guides/vym-dividend">VYM</Link> spreads income across hundreds of companies.
        </li>
        <li>
          <strong>Balance yield and growth.</strong> A mix of moderate-yield companies that raise their payouts and a
          smaller slice of higher-yield holdings usually produces more dependable income over decades than chasing the
          highest yield.
        </li>
        <li>
          <strong>Understand option-income funds.</strong> Funds such as JEPQ pay high, monthly distributions, but the
          amount changes every month and the strategy gives up some upside. Model them with the{" "}
          <Link href="/dividend-guides/jepq-dividend">JEPQ dividend calculator</Link> before relying on the income.
        </li>
        <li>
          <strong>Watch the payout ratio.</strong> Companies paying out most of their earnings have little room to keep
          raising dividends or to absorb a bad year.
        </li>
        <li>
          <strong>Plan the cash flow.</strong> Most stocks pay quarterly. Combining holdings with different payment
          months, or holding monthly payers, smooths your income. The{" "}
          <Link href="/dividend-guides/payout-frequency">payout frequency guide</Link> explains how schedules work.
        </li>
      </ul>

      <h2>Run your own retirement numbers</h2>
      <p>Use the Dividend Calculator twice: once for the building years and once for retirement itself.</p>
      <h3>While you&apos;re still saving</h3>
      <ol>
        <li>Enter what you have invested today and its current share price.</li>
        <li>Enter the portfolio&apos;s dividend yield and payout frequency.</li>
        <li>Add a dividend growth rate and a share price growth rate. Run one version at 0% for a cautious estimate.</li>
        <li>Enter your monthly contribution and, for a taxable account, your dividend tax rate.</li>
        <li>
          Switch on <strong>Reinvest dividends (DRIP)</strong>, set the period to the years until you retire, and press{" "}
          <strong>Calculate dividends</strong>. The year-by-year table shows when income crosses your gap.
        </li>
      </ol>
      <h3>Once you&apos;re retired</h3>
      <ol>
        <li>Enter your projected portfolio value and yield, with no contributions.</li>
        <li>
          Switch DRIP off, so dividends are treated as income you spend, and enter your dividend tax rate.
        </li>
        <li>
          Try dividend growth rates of 0%, 2% and 5%, then compare each year&apos;s income with your spending increased
          for inflation.
        </li>
      </ol>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function RetireOnDividendsBottomLine() {
  return (
    <>
      <h2>The bottom line</h2>
      <p>
        Retiring on dividends takes a portfolio of roughly 25 times your yearly income gap at a 4% yield: about $900,000
        for $3,000 a month, more in a taxable account and more at lower yields. The size of the portfolio is only half
        the plan. The other half is income that keeps growing faster than inflation, which comes from dividend growth,
        diversification and a cash buffer for the years when payouts are cut.
      </p>
      <p>
        Start with your own gap, then test it in the <Link href="/">Dividend Calculator</Link> with cautious and
        realistic assumptions side by side.
      </p>
    </>
  );
}

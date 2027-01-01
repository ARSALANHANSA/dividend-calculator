import Link from "next/link";
import DataTable from "../DataTable";

function Example({ title, lines }: { title: string; lines: [string, string][] }) {
  return (
    <div className="not-prose my-4 rounded-xl border border-line bg-surface p-5">
      <p className="font-semibold text-ink">{title}</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm tabular-nums">
        {lines.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function SharesForOneFreeShare() {
  return (
    <>
      <p className="!mt-0 rounded-xl border border-line bg-surface p-5">
        <strong>Quick answer: </strong>
        Divide the share price by the dividend you receive per share at each payment. If a stock costs $50 and pays
        $0.50 every quarter, you need 100 shares. Each quarterly payment is then $50, enough to buy one more share.
      </p>
      <p>
        Many dividend investors use this as their first milestone, because your holding then adds a full share every
        payment without new money from you.
      </p>

      <h2>The formula</h2>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">Shares needed = Share price ÷ Dividend per payment</p>
      </div>
      <p>If you only know the yield, use this version:</p>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula using yield</p>
        <p className="mt-1 font-medium tabular-nums text-ink">Shares needed = Payments per year ÷ Annual dividend yield</p>
      </div>
      <p>For a 4% yield paid quarterly, that is 4 ÷ 0.04 = 100 shares.</p>
      <p>
        The second formula has no share price in it. A $20 stock and a $200 stock with the same yield and payment
        schedule need the same number of shares. The price only changes how much those shares cost.
      </p>
      <p>
        Not sure which yield to use? See our <Link href="/dividend-guides/dividend-yield">dividend yield guide</Link>.
      </p>

      <h2>Shares needed by yield and payout frequency</h2>
      <p>This table shows the shares needed for each payment to buy one full share, rounded up.</p>
      <DataTable
        caption="Shares needed for one payment to buy one full share, by yield and payout frequency"
        headers={["Dividend yield", "Monthly", "Quarterly", "Semi-annual", "Annual"]}
        rows={[
          ["2%", "600", "200", "100", "50"],
          ["3%", "400", "134", "67", "34"],
          ["4%", "300", "100", "50", "25"],
          ["5%", "240", "80", "40", "20"],
          ["6%", "200", "67", "34", "17"],
          ["8%", "150", "50", "25", "13"],
          ["10%", "120", "40", "20", "10"],
        ]}
      />
      <p>
        Monthly payers need more shares because the yearly dividend is split into 12 smaller payments. That
        doesn&apos;t make them worse: 300 shares at a 4% yield buy one share a month, or about 12 a year. Our{" "}
        <Link href="/dividend-guides/payout-frequency">payout frequency guide</Link> explains the difference.
      </p>

      <h2>How much money does it take?</h2>
      <p>Multiply the shares needed by the share price. These figures are for a stock that pays quarterly.</p>
      <DataTable
        caption="Money needed for one free share per quarterly payment, by yield and share price"
        headers={["Dividend yield", "Shares needed", "$25 share", "$50 share", "$100 share", "$200 share"]}
        rows={[
          ["2%", "200", "$5,000", "$10,000", "$20,000", "$40,000"],
          ["3%", "134", "$3,350", "$6,700", "$13,400", "$26,800"],
          ["4%", "100", "$2,500", "$5,000", "$10,000", "$20,000"],
          ["5%", "80", "$2,000", "$4,000", "$8,000", "$16,000"],
          ["6%", "67", "$1,675", "$3,350", "$6,700", "$13,400"],
        ]}
      />
      <p>
        A cheaper share gets you to the milestone with less money, but it isn&apos;t a better investment for that
        reason. $5,000 at a 4% yield earns $200 a year whether it buys 200 shares or 25.
      </p>

      <h2>Worked examples</h2>
      <p>These examples are hypothetical.</p>
      <Example
        title="Example 1: a quarterly payer"
        lines={[
          ["Share price", "$50"],
          ["Quarterly dividend", "$0.50 per share"],
          ["Shares needed", "$50 ÷ $0.50 = 100"],
          ["Cost", "100 × $50 = $5,000"],
        ]}
      />
      <Example
        title="Example 2: a monthly payer"
        lines={[
          ["Share price", "$20"],
          ["Monthly dividend", "$0.10 per share"],
          ["Shares needed", "$20 ÷ $0.10 = 200"],
          ["Cost", "200 × $20 = $4,000"],
        ]}
      />
      <h3>Example 3: a smaller first goal</h3>
      <p>
        Suppose 100 shares is too many for now. Aim for one free share per year instead. With the stock in Example 1,
        the yearly dividend is $2.00, so you need $50 ÷ $2.00 = 25 shares, or $1,250.
      </p>

      <h2>What happens after your first free share?</h2>
      <p>
        Each new share pays dividends too. Here is how 100 shares grow at a 4% yield, paid quarterly and fully
        reinvested, if the price and dividend stay the same:
      </p>
      <DataTable
        caption="Growth of 100 shares at a 4% yield, paid quarterly and fully reinvested"
        headers={["Time", "Shares owned", "Shares added per quarter"]}
        rows={[
          ["Start", "100", "1.0"],
          ["5 years", "122", "1.2"],
          ["10 years", "149", "1.5"],
          ["20 years", "222", "2.2"],
          ["30 years", "330", "3.3"],
        ]}
      />
      <p>
        Growth is slow at first, then speeds up. Real results will differ because prices and dividends change. Our{" "}
        <Link href="/dividend-guides/dividend-reinvestment-drip">DRIP guide</Link> covers the compounding in more
        detail.
      </p>

      <h2>Why your number changes over time</h2>
      <p>Your target moves whenever the price or dividend does. Starting from a $50 share that pays $0.50 a quarter:</p>
      <ul>
        <li>
          <strong>The price rises to $60:</strong> you need 120 shares.
        </li>
        <li>
          <strong>The dividend rises to $0.55:</strong> you need 91 shares.
        </li>
        <li>
          <strong>The dividend is cut to $0.25:</strong> you need 200 shares.
        </li>
      </ul>
      <p>
        If the price and dividend grow at the same rate, your number stays the same. It&apos;s worth owning a few more
        shares than the minimum so that a small price rise doesn&apos;t put you below the target.
      </p>
      <p>
        Be careful with very high yields. They make the number look small, but they can also signal that a cut is
        expected. Check the <Link href="/dividend-guides/payout-ratio">payout ratio</Link> first.
      </p>

      <h2>Do you need a full share&apos;s worth of dividends?</h2>
      <p>
        Often, no. Many brokers reinvest dividends into fractional shares, so a $20 dividend can buy 0.4 of a $50
        share.
      </p>
      <p>
        If your broker only reinvests into whole shares, the number matters more. A payment that is too small to buy
        one share usually stays in your account as cash. Check your broker&apos;s DRIP rules before you set a target. The{" "}
        <Link href="/drip-calculator">DRIP calculator</Link> shows the difference between whole and fractional shares.
      </p>

      <h2>Is the share really free?</h2>
      <p>Not quite. You don&apos;t add new money, but there are two costs to know about:</p>
      <ul>
        <li>
          <strong>The share price adjusts.</strong> A stock&apos;s price typically drops by about the dividend amount
          on the <Link href="/dividend-guides/ex-dividend-date">ex-dividend date</Link>. The dividend is part of your
          return, not a bonus on top of it.
        </li>
        <li>
          <strong>Taxes may apply.</strong> In a taxable US account, reinvested dividends are generally taxed in the
          year they are paid, even though you never held the cash.
        </li>
      </ul>
      <p>To cover the tax from the dividend itself, divide your number by (1 − your tax rate). For a target of 100 shares:</p>
      <DataTable
        caption="Shares needed to cover dividend tax, for a target of 100 shares"
        headers={["Dividend tax rate", "Shares needed"]}
        rows={[
          ["0%", "100"],
          ["15%", "118"],
          ["22%", "129"],
        ]}
      />
      <p>
        See <Link href="/dividend-guides/dividend-taxes">how dividends are taxed</Link> for current US rates.
        Reinvested dividends also add to your{" "}
        <Link href="/blog/cost-basis-for-drip-shares">cost basis</Link>, so keep your records.
      </p>

      <h2>Find your own number</h2>
      <ol>
        <li>Look up the share price, annual yield and payment schedule.</li>
        <li>Divide the payments per year by the yield, and round up.</li>
        <li>
          Open the <Link href="/">Dividend Calculator</Link> and enter that number of shares, the share price and the
          yield.
        </li>
        <li>Choose the payout frequency and turn on DRIP.</li>
        <li>Add your monthly contribution to see how your holding could grow.</li>
      </ol>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function SharesForOneFreeShareBottomLine() {
  return (
    <>
      <h2>The bottom line</h2>
      <p>
        To find how many shares you need for dividends to buy one free share, divide the share price by the dividend
        per payment. At a 4% yield paid quarterly, the answer is 100 shares. Use it as a motivating first goal, but
        choose investments for their quality and diversification, not for the smallest number.
      </p>
    </>
  );
}

import Link from "next/link";
import DataTable from "../DataTable";

function Gov({ path, children }: { path: string; children: string }) {
  return (
    <a href={`https://www.gov.uk/${path}`} rel="noopener" target="_blank">
      {children}
    </a>
  );
}

export default function UkDividendTax() {
  return (
    <>
      <p className="!mt-0 rounded-xl border border-line bg-surface p-5">
        <strong>Quick answer: </strong>
        In the 2026/27 tax year, the first £500 of dividends is tax-free. Above that, you pay 10.75% in the basic rate
        band, 35.75% in the higher rate band and 39.35% in the additional rate band. Dividends from shares in an ISA are
        not taxed.
      </p>
      <p>
        The basic and higher rates each went up by 2 percentage points on 6 April 2026, so older articles may show lower
        figures. The rates and the £500 allowance are set to stay the same in 2027/28.
      </p>

      <h2>UK dividend tax rates for 2026/27</h2>
      <p>These rates apply from 6 April 2026 to 5 April 2027, to dividends above your allowances.</p>
      <DataTable
        caption="UK dividend tax rates by Income Tax band, 2025/26 to 2027/28"
        headers={["Tax band", "Total income*", "2025/26", "2026/27", "2027/28"]}
        rows={[
          ["Basic rate", "£12,571 to £50,270", "8.75%", "10.75%", "10.75%"],
          ["Higher rate", "£50,271 to £125,140", "33.75%", "35.75%", "35.75%"],
          ["Additional rate", "Over £125,140", "39.35%", "39.35%", "39.35%"],
        ]}
      />
      <p className="text-sm text-muted">
        *Includes the standard £12,570 Personal Allowance. Sources:{" "}
        <Gov path="tax-on-dividends">GOV.UK: Tax on dividends</Gov> and{" "}
        <Gov path="government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances">
          Budget 2026: rates and allowances
        </Gov>
        .
      </p>
      <p>
        <strong>In Scotland:</strong> you pay the same tax on dividends as the rest of the UK. The separate Scottish
        rates and bands apply to other income, such as wages and pensions.
      </p>

      <h2>How much dividend income is tax-free?</h2>
      <p>Two allowances can cover your dividends:</p>
      <ul>
        <li>
          <strong>Personal Allowance:</strong> £12,570 a year, if your other income hasn&apos;t already used it. It shrinks
          by £1 for every £2 of income above £100,000.
        </li>
        <li>
          <strong>Dividend allowance:</strong> £500 a year, whatever your tax band.
        </li>
      </ul>
      <p>
        If dividends are your only income, you can receive up to £12,570 + £500 = £13,070 before paying any tax. If your
        salary or pension is above £12,570, only the £500 is left.
      </p>
      <p>
        You don&apos;t need a large portfolio to reach £500. Outside an ISA, about £12,500 invested at a 4% yield is enough.
        At 3% it takes about £16,667, and at 5% it takes £10,000. You can check a share&apos;s yield with our{" "}
        <Link href="/dividend-yield-calculator">dividend yield calculator</Link>.
      </p>

      <h2>How much tax will you pay?</h2>
      <p>
        This table shows the 2026/27 tax when your Personal Allowance is already used and all your dividends fall in one
        band.
      </p>
      <DataTable
        caption="Dividend tax for 2026/27 by amount of dividends and tax band, after the £500 allowance"
        headers={["Dividends received", "Basic rate", "Higher rate", "Additional rate"]}
        rows={[
          ["£500", "£0", "£0", "£0"],
          ["£1,000", "£53.75", "£178.75", "£196.75"],
          ["£2,000", "£161.25", "£536.25", "£590.25"],
          ["£5,000", "£483.75", "£1,608.75", "£1,770.75"],
          ["£10,000", "£1,021.25", "£3,396.25", "£3,738.25"],
        ]}
      />

      <h2>Worked examples</h2>
      <p>
        Dividends are added on top of your other income, so they can fall into more than one band. These people are made
        up, and all figures are for 2026/27.
      </p>
      <h3>Example 1: a basic rate taxpayer</h3>
      <p>Aisha earns £35,000 and receives £4,000 in dividends.</p>
      <ul>
        <li>Her total income is £39,000, so all her dividends are in the basic rate band.</li>
        <li>Taxable dividends: £4,000 − £500 = £3,500</li>
        <li>
          Dividend tax: £3,500 × 10.75% = <strong>£376.25</strong>
        </li>
      </ul>
      <h3>Example 2: dividends that cross into the higher rate band</h3>
      <p>Tom earns £48,000 and receives £6,000 in dividends, for a total income of £54,000.</p>
      <ul>
        <li>The first £2,270 of dividends takes him up to £50,270. Of that, £500 is covered by the allowance.</li>
        <li>Basic rate: £1,770 × 10.75% = £190.28</li>
        <li>Higher rate: the other £3,730 × 35.75% = £1,333.48</li>
        <li>
          Total dividend tax: about <strong>£1,524</strong>, or 25% of his dividends
        </li>
      </ul>
      <p>
        The £500 covered by the allowance still uses up part of the basic rate band. That&apos;s why £3,730 is taxed at the
        higher rate, not £3,230.
      </p>
      <h3>Example 3: living on dividends alone</h3>
      <p>Grace has no other income and receives £20,000 in dividends outside an ISA.</p>
      <ul>
        <li>Taxable dividends: £20,000 − £12,570 − £500 = £6,930</li>
        <li>
          Dividend tax: £6,930 × 10.75% = <strong>£744.98</strong>
        </li>
      </ul>

      <h2>Do you need to tell HMRC?</h2>
      <DataTable
        caption="When to report UK dividend income to HMRC"
        headers={["Your dividends", "What to do"]}
        rows={[
          ["Within your allowances", "Usually nothing, unless you already send a tax return"],
          ["Tax to pay, up to £10,000", "Ask HMRC to change your tax code, or call the helpline, before 5 October after the tax year ends"],
          ["Over £10,000", "Fill in a Self Assessment tax return. Register by 5 October if you don't usually send one"],
        ]}
      />
      <p>If you already send a Self Assessment return, include your dividends on it.</p>
      <p>
        <strong>Filing for 2025/26 now?</strong> The online deadline is 31 January 2027, and that return uses the older
        rates of 8.75%, 33.75% and 39.35%.
      </p>

      <h2>Which dividends are taxed differently?</h2>
      <ul>
        <li>
          <strong>ISAs:</strong> dividends inside a stocks and shares ISA are tax-free and don&apos;t go on your tax return.
        </li>
        <li>
          <strong>Accumulation funds:</strong> dividends that a fund reinvests for you still count as taxable income
          outside an ISA, even though you never receive cash.
        </li>
        <li>
          <strong>Bond funds:</strong> payments are usually taxed as interest, not as dividends.
        </li>
        <li>
          <strong>UK REITs:</strong> part of the payment is often a property income distribution, which is taxed as
          property income.
        </li>
        <li>
          <strong>Foreign shares:</strong> UK tax still applies, and the other country may take tax first. You can usually
          claim <Gov path="tax-foreign-income/taxed-twice">Foreign Tax Credit Relief</Gov>, but you may not get it all
          back.
        </li>
      </ul>

      <h2>Legal ways to pay less dividend tax</h2>
      <ul>
        <li>
          <strong>Use your ISA allowance.</strong> You can put up to £20,000 into ISAs each tax year. You can&apos;t usually
          move shares you already own straight into an ISA, so you would need to sell them and buy them again inside it.
          Capital Gains Tax can apply if your gains for the year are above £3,000.
        </li>
        <li>
          <strong>Use both partners&apos; allowances.</strong> Each person has their own £500 dividend allowance. Husbands,
          wives and civil partners who live together can usually give shares to each other without paying Capital Gains Tax.
        </li>
        <li>
          <strong>Consider a pension.</strong> Dividends inside a pension aren&apos;t taxed when they&apos;re paid, but
          most of what you take out later is taxable income.
        </li>
      </ul>

      <h2>What changes in April 2027?</h2>
      <p>
        The dividend rates and the £500 allowance stay the same. What changes is the order in which allowances are used.
        From 6 April 2027, your Personal Allowance is due to go against income such as wages and pensions first. Only what is
        left can cover dividends, savings interest or property income.
      </p>
      <p>
        If you have a salary or pension above £12,570, this normally makes no difference to dividends. It matters most if
        your income is a mix of smaller amounts. HMRC explains it in its{" "}
        <Gov path="government/publications/changes-to-tax-rates-for-property-savings-and-dividend-income/change-to-tax-rates-for-property-savings-and-dividend-income-technical-note">
          technical note
        </Gov>
        .
      </p>

      <h2>How to use your tax rate in the calculator</h2>
      <ol>
        <li>Work out your dividend tax for the year, as in the examples above.</li>
        <li>Divide it by your total dividends. Aisha&apos;s rate is £376.25 ÷ £4,000 = 9.4%.</li>
        <li>
          Enter that as the dividend tax rate in the <Link href="/">dividend calculator</Link>. For an ISA, enter 0%.
        </li>
        <li>Enter every amount in pounds. Results show a $ sign, but you can read them as pounds.</li>
      </ol>
      <p>
        The calculator uses one rate for every year. As your dividends grow, the £500 allowance covers less of them, so
        try a slightly higher rate for long periods.
      </p>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function UkDividendTaxBottomLine() {
  return (
    <>
      <h2>Bottom line</h2>
      <p>
        For 2026/27, the first £500 of dividends is tax-free, and the rest is taxed at 10.75%, 35.75% or 39.35% depending
        on your band. An ISA removes the tax completely, so it is usually the first place to look. Rules can change, so
        check <Gov path="tax-on-dividends">GOV.UK</Gov> before you act.
      </p>
      <p>
        Investing in the US instead? See <Link href="/dividend-guides/dividend-taxes">how US dividends are taxed</Link>.
      </p>
    </>
  );
}

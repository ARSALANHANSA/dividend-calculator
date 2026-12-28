import Link from "next/link";
import DataTable from "../DataTable";

export default function TaxFreeDividendIncome() {
  return (
    <>
      <p className="!mt-0 rounded-xl border border-line bg-surface p-5">
        <strong>Quick answer: </strong>
        If qualified dividends are your only income and you take the standard deduction, you can receive up to $67,650
        as a single filer or $135,300 as a married couple filing jointly in 2027 and owe no federal income tax. Wages,
        pensions, interest and IRA withdrawals reduce that amount.
      </p>
      <p>
        Many investors look up the 0% dividend rate, see a limit of $51,050, and stop there. That limit applies to
        taxable income, which is what remains after deductions. Your real tax-free amount is higher.
      </p>

      <h2>The tax-free dividend formula</h2>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Tax-free qualified dividends = 0% rate limit + your deductions − your other income
        </p>
      </div>
      <DataTable
        caption="Maximum tax-free qualified dividends in 2027 by filing status, with the standard deduction and no other income"
        headers={["Filing status", "0% rate limit", "Standard deduction", "Maximum tax-free dividends", "Monthly average"]}
        rows={[
          ["Single", "$51,050", "$16,600", "$67,650", "$5,638"],
          ["Head of household", "$68,350", "$24,925", "$93,275", "$7,773"],
          ["Married filing jointly", "$102,100", "$33,200", "$135,300", "$11,275"],
        ]}
      />
      <p>
        These figures come from{" "}
        <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" target="_blank" rel="noopener noreferrer">
          IRS Revenue Procedure 2026-35
        </a>
        . They cover dividends paid in 2027 and assume nobody claims you as a dependent.
      </p>
      <p>
        For dividends paid in 2026, the totals are $65,550 (single), $90,350 (head of household) and $131,100 (married
        filing jointly).
      </p>

      <h2>How much is tax-free if you have a job?</h2>
      <p>
        Your salary uses up the room first, and your dividends sit on top of it. This table shows what is left in 2027
        with the standard deduction.
      </p>
      <DataTable
        caption="Tax-free dividend room left in 2027 after wages, for single and married joint filers"
        headers={[
          "Wages (single)",
          "Tax-free dividend room (single)",
          "Wages (married, joint)",
          "Tax-free dividend room (married, joint)",
        ]}
        rows={[
          ["$30,000", "$37,650", "$60,000", "$75,300"],
          ["$45,000", "$22,650", "$90,000", "$45,300"],
          ["$60,000", "$7,650", "$120,000", "$15,300"],
          ["$70,000", "$0", "$140,000", "$0"],
        ]}
      />
      <p>You still owe normal tax on the wages. Only the dividends are taxed at 0%.</p>
      <p>
        Pre-tax contributions to a traditional 401(k) lower your taxable wages, which creates more room. A single worker
        earning $70,000 who contributes $8,000 has $62,000 of taxable wages and $5,650 of tax-free dividend room.
      </p>

      <h2>What happens if you go over the limit?</h2>
      <p>
        Crossing the line does not make all your dividends taxable. Only the part above it is taxed at 15%.
      </p>
      <p>
        <strong>Example:</strong> Maya is single, earns $60,000 and receives $10,000 in qualified dividends.
      </p>
      <ul>
        <li>Tax-free room: $7,650</li>
        <li>Dividends above the limit: $2,350</li>
        <li>Federal tax on her dividends: $2,350 × 15% = $352.50</li>
      </ul>
      <p>Her effective rate on the full $10,000 is about 3.5%, not 15%.</p>

      <h2>How big a portfolio could stay tax-free?</h2>
      <p>
        This table shows the portfolio that would produce the maximum tax-free amount, assuming every dividend is
        qualified and you have no other income.
      </p>
      <DataTable
        caption="Portfolio size that produces the maximum tax-free dividends in 2027, by dividend yield"
        headers={["Dividend yield", "Single ($67,650)", "Married filing jointly ($135,300)"]}
        rows={[
          ["3%", "$2,255,000", "$4,510,000"],
          ["4%", "$1,691,250", "$3,382,500"],
          ["5%", "$1,353,000", "$2,706,000"],
        ]}
      />
      <p>
        Most dividend investors are well below these sizes, so other income usually matters more than the portfolio
        itself. If you are planning around dividends alone, see{" "}
        <Link href="/blog/how-much-do-you-need-to-retire-on-dividends">how much you need to retire on dividends</Link>.
      </p>

      <h2>Which dividends don&apos;t get the 0% rate?</h2>
      <p>
        The 0% rate applies only to qualified dividends. These payments are usually taxed at ordinary income rates:
      </p>
      <ul>
        <li>Most REIT dividends</li>
        <li>Interest paid out by bond and money market funds</li>
        <li>
          Much of the income from option-based funds such as <Link href="/dividend-guides/jepq-dividend">JEPQ</Link>
        </li>
        <li>Dividends on shares you did not hold long enough</li>
      </ul>
      <p>
        If all your income came from these sources, only your deductions would shield it. With the standard deduction,
        that is $16,600 for a single filer or $33,200 for a couple, far below the limits for qualified dividends.
      </p>
      <p>
        Check Form 1099-DIV: box 1a shows total ordinary dividends, and box 1b shows the qualified part. Our{" "}
        <Link href="/dividend-guides/dividend-taxes">dividend taxes guide</Link> explains the holding period rules.
      </p>

      <h2>How much is tax-free after age 65?</h2>
      <p>Older investors can get two extra deductions in 2027:</p>
      <ul>
        <li>
          <strong>Additional standard deduction:</strong> $2,100 if single, or $1,700 per qualifying spouse
        </li>
        <li>
          <strong>Senior deduction:</strong> up to $6,000 per person, available through 2028. It starts shrinking above
          $75,000 of modified adjusted gross income ($150,000 for couples).
        </li>
      </ul>
      <p>
        With only qualified dividends and no Social Security, that raises the tax-free total to roughly $75,700 for a
        single filer, or $150,600 for a couple who are both 65 or older.
      </p>

      <h2>Watch the Social Security effect</h2>
      <p>
        Dividends taxed at 0% still count toward the income test that decides whether your Social Security is taxable:
      </p>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Combined income = adjusted gross income (without benefits) + tax-exempt interest + half of your Social Security
        </p>
      </div>
      <p>Benefits can become partly taxable above $25,000 for single filers or $32,000 for joint filers.</p>
      <p>
        <strong>Example:</strong> Robert is 68 and single, with $24,000 in Social Security and $30,000 in qualified
        dividends.
      </p>
      <ul>
        <li>His combined income is $30,000 + $12,000 = $42,000.</li>
        <li>That makes $11,300 of his benefits taxable.</li>
        <li>His adjusted gross income is $41,300.</li>
        <li>His deductions total $24,700, leaving $16,600 of taxable income.</li>
        <li>All of that is qualified dividends within the 0% limit, so he owes $0.</li>
      </ul>
      <p>
        Robert still pays nothing, but his dividends did make part of his benefits taxable. With a pension or IRA
        withdrawals on top, he could owe tax.
      </p>

      <h2>Is 0% federal tax really tax-free?</h2>
      <p>Not always. A 0% federal rate does not make dividends invisible:</p>
      <ul>
        <li>
          <strong>State tax:</strong> Many states tax dividends as regular income.
        </li>
        <li>
          <strong>Health insurance credits:</strong> Dividends count toward the income used for Affordable Care Act
          premium tax credits.
        </li>
        <li>
          <strong>Medicare premiums:</strong> Higher income can raise Part B and Part D premiums, generally based on
          your tax return from two years earlier.
        </li>
      </ul>

      <h2>How to use your number in the calculator</h2>
      <ol>
        <li>Work out your tax-free room with the formula above.</li>
        <li>
          Open the <Link href="/">dividend calculator</Link> and enter your investment, yield and payout frequency.
        </li>
        <li>
          If your yearly dividends fit inside your room, enter 0% as the dividend tax rate, plus any state rate.
        </li>
        <li>
          If they don&apos;t fit, divide your estimated dividend tax by your total dividends and enter that percentage.
          Maya would enter about 3.5%.
        </li>
        <li>Compare the results with 0% and 15% to see what the tax costs you over time.</li>
      </ol>
      <p>The calculator uses one rate for the whole period, so run it again if your income changes.</p>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function TaxFreeDividendIncomeBottomLine() {
  return (
    <>
      <h2>Bottom line</h2>
      <p>
        In 2027, a single filer can receive up to $67,650 in qualified dividends free of federal income tax, and a
        married couple can receive up to $135,300. Subtract your other income to find your own room, then test it in the{" "}
        <Link href="/">dividend calculator</Link>.
      </p>
    </>
  );
}

import Link from "next/link";
import DataTable from "../DataTable";

export default function DripCostBasis() {
  return (
    <>
      <p className="!mt-0 rounded-xl border border-line bg-surface p-5">
        <strong>Quick answer: </strong>
        Every reinvested dividend is a new purchase, so it adds to your cost basis. Your total cost basis for DRIP
        shares is the money you originally invested plus every dividend that was reinvested. Because you already paid
        tax on those dividends in the year they were paid, leaving them out of your basis means paying tax on the same
        money twice when you sell.
      </p>
      <p>
        Dividend reinvestment plans (DRIPs) are one of the simplest ways to compound income, but they create a
        record-keeping job that many investors don&apos;t notice until they sell. Each payment buys a small number of
        shares at a different price on a different date. This article explains how cost basis works for those shares,
        how brokers report it, which method to choose, and the mistakes that cost DRIP investors money. If you&apos;re
        new to reinvesting, start with the <Link href="/dividend-guides/dividend-reinvestment-drip">DRIP guide</Link>.
      </p>

      <h2>What cost basis means for DRIP shares</h2>
      <p>
        Cost basis is what you paid for an investment, used to work out your gain or loss when you sell. With a DRIP,
        every dividend payment is treated as if you received the cash and immediately used it to buy more shares. Each
        of those purchases becomes its own tax lot, with its own:
      </p>
      <ul>
        <li>
          <strong>Cost:</strong> the dividend amount that was reinvested, plus any fees.
        </li>
        <li>
          <strong>Number of shares:</strong> often a fraction, because the dividend rarely buys a whole share.
        </li>
        <li>
          <strong>Purchase date:</strong> the reinvestment date, which starts that lot&apos;s holding period.
        </li>
      </ul>
      <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
        <p className="text-sm font-medium text-muted">Formula</p>
        <p className="mt-1 font-medium tabular-nums text-ink">
          Total cost basis = Original investment + All reinvested dividends (+ fees)
        </p>
        <p className="mt-1 font-medium tabular-nums text-ink">Taxable gain = Sale proceeds − Cost basis of the shares sold</p>
      </div>

      <h2>A worked example</h2>
      <p>
        An investor buys 100 shares at $50, for $5,000, and enrolls in a DRIP. The stock pays $0.50 per share each
        quarter. Here is the first year:
      </p>
      <DataTable
        caption="Cost basis of each DRIP purchase in the first year"
        headers={["Lot", "Amount invested", "Share price", "Shares bought"]}
        rows={[
          ["Initial purchase", "$5,000.00", "$50.00", "100.0000"],
          ["Q1 dividend", "$50.00", "$50.00", "1.0000"],
          ["Q2 dividend", "$50.50", "$52.00", "0.9712"],
          ["Q3 dividend", "$50.99", "$48.00", "1.0623"],
          ["Q4 dividend", "$51.52", "$55.00", "0.9367"],
        ]}
      />
      <p>
        After a year the investor owns 103.9702 shares with a total cost basis of $5,203.01: the original $5,000 plus
        $203.01 of reinvested dividends. The average cost works out to about $50.04 a share.
      </p>
      <p>
        If they then sell everything at $60, the proceeds are $6,238.21 and the correct taxable gain is $1,035.20. An
        investor who forgets the reinvested dividends and uses only the original $5,000 would report a gain of
        $1,238.21, overstating it by $203.01. At a 15% capital gains rate, that is about $30 of extra tax on money that
        was already taxed as dividends. Over 20 years of reinvesting, the reinvested amount, and the overpayment, can
        grow to thousands of dollars.
      </p>

      <h2>How brokers report DRIP cost basis</h2>
      <p>
        When you sell, your broker reports the sale on Form 1099-B. For shares classed as covered securities, the
        broker must also report your cost basis to you and the IRS. According to the IRS instructions for Form 1099-B,
        stock acquired through a qualifying dividend reinvestment plan is generally a covered security if it was
        acquired in 2012 or later.
      </p>
      <ul>
        <li>
          <strong>Covered shares (generally bought in 2012 or later):</strong> your broker tracks the basis of each
          reinvestment and reports it. Check that the figures look right, especially after a transfer between brokers.
        </li>
        <li>
          <strong>Noncovered shares (generally older purchases):</strong> the broker may not report basis, so the
          responsibility to prove it is yours. Old statements, company DRIP records and historical price data can help
          you reconstruct it.
        </li>
        <li>
          <strong>Company-run plans and transfers:</strong> shares held directly with a company&apos;s transfer agent,
          or moved between brokers, are where basis records most often go missing. Download and keep annual statements.
        </li>
      </ul>

      <h2>Choosing a cost basis method</h2>
      <p>
        When you sell only some of your shares, the method you use decides which lots are treated as sold, and so how
        large your gain is. You generally need to choose before the sale, usually in your brokerage account settings.
      </p>
      <DataTable
        caption="Cost basis methods for DRIP shares"
        headers={["Method", "How it works", "Good to know"]}
        rows={[
          ["First in, first out (FIFO)", "The oldest shares are sold first.", "A common default for stocks. Older lots often have the lowest cost, so gains can be larger."],
          ["Specific identification", "You choose exactly which lots to sell.", "Most control over the gain or loss, but you must identify the lots at the time of the sale."],
          ["Average cost", "Total basis ÷ total shares gives one cost per share.", "Allowed for mutual fund shares and for stock held in a qualifying DRIP. DRIP shares are averaged separately from non-DRIP shares of the same stock."],
        ]}
      />
      <p>
        IRS rules allow the average basis method for stock acquired through a dividend reinvestment plan that meets the
        requirements, but only while the shares stay in the plan. If you elect average cost, the election generally can
        only be revoked within a limited time and before you sell. Check the details with your broker before relying on
        it.
      </p>

      <h2>Holding periods: why some DRIP shares are short-term</h2>
      <p>
        Each reinvestment starts its own holding period. Gains on shares held for more than one year are long-term and
        taxed at the lower capital gains rates; gains on shares held for one year or less are short-term and taxed as
        ordinary income.
      </p>
      <p>
        So if you sell your whole position 13 months after your first purchase, the original shares qualify as
        long-term, but the dividends reinvested in the last 12 months are short-term lots. The amounts are usually
        small, but they show up separately on your tax forms. The{" "}
        <Link href="/dividend-guides/dividend-taxes">dividend tax rate guide</Link> covers how both rates work.
      </p>

      <h2>The DRIP wash sale trap</h2>
      <p>
        The wash sale rule disallows a loss when you buy substantially identical shares within 30 days before or after
        selling at a loss. An automatic dividend reinvestment counts as a purchase.
      </p>
      <p>
        If you sell shares at a loss to harvest it for tax purposes and your DRIP reinvests a dividend in the same stock
        within that 61-day window, part of your loss is disallowed. The disallowed amount isn&apos;t lost for good: it
        is added to the cost basis of the newly purchased shares. To avoid the problem, turn off reinvestment for that
        holding before a planned loss sale.
      </p>

      <h2>Common DRIP cost basis mistakes</h2>
      <ul>
        <li>
          <strong>Using only your original investment as the basis.</strong> This overstates your gain and taxes
          reinvested dividends twice.
        </li>
        <li>
          <strong>Losing records after a broker transfer.</strong> Basis information should move with covered shares,
          but check that it arrived correctly.
        </li>
        <li>
          <strong>Forgetting short-term lots.</strong> Recent reinvestments can turn part of a sale into a short-term
          gain.
        </li>
        <li>
          <strong>Triggering a wash sale by accident.</strong> An automatic reinvestment near a loss sale can disallow
          part of the loss.
        </li>
        <li>
          <strong>Not reporting reinvested dividends as income.</strong> Reinvested dividends are taxable in the year
          they&apos;re paid, and they appear on Form 1099-DIV even though you never received cash.
        </li>
      </ul>

      <h2>How to keep clean records</h2>
      <ol>
        <li>Download your brokerage&apos;s year-end statements and realized gain and loss reports every year.</li>
        <li>For older or directly held shares, keep the transfer agent&apos;s statements showing each reinvestment.</li>
        <li>Choose your cost basis method deliberately in your account settings instead of accepting the default.</li>
        <li>Before selling, review the lots your broker will use and their holding periods.</li>
        <li>
          Keep the records for as long as you own the shares and for several years after you sell, as IRS{" "}
          <a href="https://www.irs.gov/publications/p550" rel="noopener" target="_blank">
            Publication 550
          </a>{" "}
          recommends keeping records that support your basis.
        </li>
      </ol>
      <p>
        Want to see how fast reinvested dividends add up in your own portfolio? The{" "}
        <Link href="/">Dividend Calculator</Link> shows how many shares DRIP buys year by year, and its total
        dividends figure is a good estimate of how much reinvested money should be in your cost basis.
      </p>
    </>
  );
}

/** Closing section, rendered after the FAQs. */
export function DripCostBasisBottomLine() {
  return (
    <>
      <h2>The bottom line</h2>
      <p>
        Your cost basis for DRIP shares is your original investment plus every reinvested dividend. Brokers track this
        for most shares bought since 2012, but you are responsible for older and directly held shares. Pick a cost
        basis method before you sell, watch for short-term lots and wash sales, and keep your statements. It is a small
        amount of paperwork that keeps you from paying tax twice on the same dividends.
      </p>
      <p>
        Tax rules are complex and change over time. For your own situation, check the{" "}
        <a href="https://www.irs.gov/forms-pubs/about-form-1099-b" rel="noopener" target="_blank">
          IRS guidance on Form 1099-B
        </a>{" "}
        or speak with a qualified tax professional.
      </p>
    </>
  );
}

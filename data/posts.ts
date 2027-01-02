import type { BlogPost } from "@/types/content";

// Newest first. Each post's body lives in components/blog/posts and is mapped
// to its slug in app/blog/[slug]/page.tsx.
export const posts: BlogPost[] = [
  {
    slug: "uk-dividend-tax",
    related: [
      "how-much-do-you-need-to-retire-on-dividends",
      "yield-on-cost-vs-current-yield",
      "how-many-shares-for-dividends-to-buy-one-free-share",
    ],
    title: "UK Dividend Tax 2026/27: Rates, Allowance and Examples",
    metaTitle: "UK Dividend Tax 2026/27: Rates, Allowance and Examples",
    metaDescription:
      "UK dividends over the £500 allowance are taxed at 10.75%, 35.75% or 39.35% in 2026/27. See worked examples, when to tell HMRC, and what changes in 2027.",
    summary:
      "The current UK dividend tax rates, how much you can receive tax-free, three worked examples, when to tell HMRC, and what changes in April 2027.",
    published: "2027-01-02",
    updated: "2027-01-02",
    readingMinutes: 7,
    faqs: [
      {
        question: "What is the dividend allowance for 2026/27?",
        answer:
          "It is £500, the same as in 2025/26, and it is set to stay at £500 in 2027/28. It applies to everyone, whatever their tax band.",
      },
      {
        question: "Do I pay dividend tax if I reinvest my dividends?",
        answer:
          "Yes, if the shares or funds are held outside an ISA or pension. Reinvested dividends are taxed like dividends paid in cash, including those kept inside accumulation funds.",
      },
      {
        question: "Do I pay National Insurance on dividends?",
        answer: "No. National Insurance is charged on earnings from work, not on dividends from shares.",
      },
      {
        question: "Do dividends count towards my tax band?",
        answer:
          "Yes. Dividends are added on top of your other income, including the part covered by the £500 allowance, so they can push some of your dividends into a higher band.",
      },
      {
        question: "Do pensioners pay tax on dividends?",
        answer:
          "Yes, the same rules apply at any age. The State Pension and most private pension income use up the Personal Allowance first, which leaves less of it to cover dividends.",
      },
    ],
  },
  {
    slug: "how-much-dividend-income-is-tax-free",
    related: [
      "cost-basis-for-drip-shares",
      "how-much-do-you-need-to-retire-on-dividends",
      "how-much-dividend-income-does-100000-generate",
      "uk-dividend-tax",
    ],
    title: "How Much Dividend Income Is Tax-Free in 2027?",
    metaTitle: "How Much Dividend Income Is Tax-Free in 2027?",
    metaDescription:
      "Up to $67,650 (single) or $135,300 (married filing jointly) of qualified dividends can be free of federal tax in 2027. See how wages and age change it.",
    summary:
      "The formula for your tax-free dividend room in 2027, what's left after wages, how the limits change at 65, and what a 0% federal rate doesn't cover.",
    published: "2026-12-28",
    updated: "2026-12-28",
    readingMinutes: 6,
    faqs: [
      {
        question: "Do I have to report dividends taxed at 0%?",
        answer: "Yes. If you file a return, report all taxable dividends, even when the tax on them is $0.",
      },
      {
        question: "Are reinvested dividends tax-free?",
        answer:
          "No. In a taxable account, reinvested dividends are taxed like cash dividends. They can still fall under the 0% rate, and they add to your cost basis.",
      },
      {
        question: "Do capital gains use the same 0% room?",
        answer:
          "Yes. Long-term capital gains and qualified dividends share the same limit, so a large stock sale can push your dividends into the 15% rate.",
      },
      {
        question: "Do Roth IRA dividends count toward the limit?",
        answer:
          "No. Dividends earned inside a Roth IRA do not appear in your taxable income, and qualified withdrawals are tax-free.",
      },
    ],
  },
  {
    slug: "how-many-shares-for-dividends-to-buy-one-free-share",
    related: [
      "cost-basis-for-drip-shares",
      "yield-on-cost-vs-current-yield",
      "how-much-to-invest-for-1000-a-month-in-dividends",
    ],
    title: "How Many Shares Do You Need for Dividends to Buy One Free Share?",
    metaTitle: "How Many Shares for Dividends to Buy One Free Share?",
    metaDescription:
      "Divide the share price by the dividend per payment. At a 4% yield paid quarterly you need 100 shares. See tables by yield, payout frequency and price.",
    summary:
      "The formula for your first dividend milestone, tables by yield and payout frequency, the money it takes, and why the share isn't completely free.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    faqs: [
      {
        question: "How many shares do I need to get one free share every month?",
        answer:
          "For a monthly payer, divide 12 by the yield. At 4%, that is 300 shares. A quarterly payer with the same yield also needs 300 shares, but you would receive about three shares each quarter.",
      },
      {
        question: "Does a higher share price mean I need more shares?",
        answer: "Not if the yield is the same. You need the same number of shares, but they cost more in total.",
      },
      {
        question: "How long does it take to reach one free share per payment?",
        answer:
          "It depends on how much you invest. If you need 100 shares at $50 each and invest $250 a month, you buy five shares a month and get there in about 20 months. Reinvested dividends can shorten that slightly.",
      },
      {
        question: "Should I choose stocks with the lowest number?",
        answer:
          "No. A low number usually just means a high yield or less frequent payments. It tells you nothing about whether the dividend is safe or likely to grow.",
      },
      {
        question: "Should I stop investing once I reach the number?",
        answer:
          "You don't have to. It's a milestone, not a finish line. Continuing to invest usually builds income much faster than reinvested dividends alone.",
      },
    ],
  },
  {
    slug: "cost-basis-for-drip-shares",
    related: [
      "how-many-shares-for-dividends-to-buy-one-free-share",
      "how-much-dividend-income-is-tax-free",
      "yield-on-cost-vs-current-yield",
    ],
    title: "Cost Basis for DRIP Shares: How to Track Reinvested Dividends",
    metaTitle: "Cost Basis for DRIP Shares: How to Track Reinvested Dividends",
    metaDescription:
      "Reinvested dividends add to your cost basis. See how DRIP cost basis works, how brokers report it, which method to choose, and how to avoid paying tax twice.",
    summary:
      "How each reinvested dividend adds to your cost basis, how brokers report it, FIFO vs. average cost, short-term lots, and the DRIP wash sale trap.",
    published: "2026-12-21",
    updated: "2026-12-21",
    readingMinutes: 8,
    faqs: [
      {
        question: "Do reinvested dividends increase cost basis?",
        answer:
          "Yes. Each reinvested dividend is a purchase of new shares, so the amount reinvested is added to your cost basis. That's what prevents the same money from being taxed again when you sell.",
      },
      {
        question: "How do I calculate cost basis for DRIP shares?",
        answer:
          "Add your original investment to every dividend that was reinvested, plus any fees. To find the basis of specific shares you sell, use the lots chosen by your cost basis method: FIFO, specific identification or average cost.",
      },
      {
        question: "Does my broker track DRIP cost basis?",
        answer:
          "For covered securities, yes. Stock acquired through a qualifying dividend reinvestment plan in 2012 or later is generally covered, so your broker reports its basis on Form 1099-B. For older shares, or shares held directly with a company, you may need your own records.",
      },
      {
        question: "Can I use average cost for DRIP shares?",
        answer:
          "Generally yes, for stock held in a qualifying dividend reinvestment plan, and for mutual fund shares. DRIP shares are averaged separately from shares of the same stock held outside the plan, and the method only applies while the shares stay in the plan.",
      },
      {
        question: "Are reinvested dividends taxed?",
        answer:
          "Yes. In a taxable account, reinvested dividends are taxable in the year they're paid, exactly as if you'd received cash. They're reported on Form 1099-DIV.",
      },
    ],
  },
  {
    slug: "how-much-do-you-need-to-retire-on-dividends",
    related: [
      "how-much-to-invest-for-1000-a-month-in-dividends",
      "how-much-dividend-income-is-tax-free",
      "how-much-dividend-income-does-100000-generate",
    ],
    title: "How Much Do You Need to Retire on Dividends?",
    metaTitle: "How Much Do You Need to Retire on Dividends?",
    metaDescription:
      "$3,000 a month takes about $900,000 at a 4% yield. Size your income gap, then see how taxes, inflation and the 4% rule change your dividend target.",
    summary:
      "How to size your income gap, the portfolio needed for $2,000 to $5,000 a month, how taxes and inflation change the target, and how dividends compare with the 4% rule.",
    published: "2026-12-15",
    updated: "2026-12-15",
    readingMinutes: 10,
    faqs: [
      {
        question: "How much do I need to retire on $50,000 a year in dividends?",
        answer:
          "About $1.25 million at a 4% yield, roughly $1.67 million at 3%, or $1 million at 5%, before taxes. If Social Security or a pension covers part of that $50,000, you only need dividends for the remaining gap.",
      },
      {
        question: "Is $1 million enough to retire on dividends?",
        answer:
          "At a 4% yield, $1 million pays about $40,000 a year, or $3,333 a month, before taxes. Combined with Social Security, that is enough for many households. Whether it lasts depends on your spending and on the dividends growing at least as fast as inflation.",
      },
      {
        question: "Can I retire on $500,000 in dividends?",
        answer:
          "At a 4% yield, $500,000 pays about $20,000 a year, or $1,667 a month. That rarely covers retirement alone, but it can close the gap for someone with solid Social Security or pension income and modest expenses.",
      },
      {
        question: "Is living off dividends better than the 4% rule?",
        answer:
          "Neither is always better. Living on dividends avoids selling shares in a downturn, but dividends can be cut and a 3% yield needs a third more capital than the 4% rule. Many retirees spend dividends first and sell shares only to cover any shortfall.",
      },
      {
        question: "What happens if my dividends are cut in retirement?",
        answer:
          "Your income falls until the payout recovers. A cash reserve of one to two years of expenses, diversification across sectors and the option to sell a few shares help you ride out cuts without changing your lifestyle.",
      },
      {
        question: "Should I keep reinvesting dividends after I retire?",
        answer:
          "Reinvest any dividends you don't need to spend. Reinvesting a surplus in the early years builds extra income that helps protect against inflation and future cuts later in retirement.",
      },
    ],
  },
  {
    slug: "yield-on-cost-vs-current-yield",
    related: [
      "how-many-shares-for-dividends-to-buy-one-free-share",
      "how-much-dividend-income-does-100000-generate",
      "cost-basis-for-drip-shares",
    ],
    title: "Yield on Cost vs. Current Yield: Which Number Should You Trust?",
    metaTitle: "Yield on Cost vs. Current Yield: Which Number to Trust",
    metaDescription:
      "Yield on cost divides dividends by what you paid; current yield divides by today's price. See how far apart they drift, and when to use each.",
    summary:
      "Why the same stock can show a 3.7% and a 5.4% yield, how far yield on cost and current yield drift apart, and when each number is actually useful.",
    published: "2026-12-01",
    updated: "2026-12-01",
    readingMinutes: 6,
    faqs: [
      {
        question: "What is the difference between yield on cost and current yield?",
        answer:
          "Current yield divides the annual dividend by today's share price. Yield on cost divides it by the price you originally paid. Current yield tells you what a new buyer would earn; yield on cost tells you what your original money is producing now.",
      },
      {
        question: "Is a high yield on cost a good sign?",
        answer:
          "It shows your income has grown relative to what you paid, usually because of dividend growth and time. It does not mean the stock is a better buy today. For that, look at current yield, dividend growth and the payout ratio.",
      },
      {
        question: "Which yield should I use to compare stocks?",
        answer:
          "Use current yield. Yield on cost depends on when each investor bought, so it describes your history rather than the stock itself.",
      },
      {
        question: "How does the Dividend Calculator work out yield on cost?",
        answer:
          "It divides the final year's dividends by the total money you contributed, meaning your initial investment plus any additions. Reinvested dividends are not counted as contributions, so DRIP pushes the figure higher.",
      },
    ],
  },
  {
    slug: "how-much-dividend-income-does-100000-generate",
    related: [
      "how-much-to-invest-for-1000-a-month-in-dividends",
      "yield-on-cost-vs-current-yield",
      "how-much-do-you-need-to-retire-on-dividends",
    ],
    title: "How Much Dividend Income Does $100,000 Generate?",
    metaTitle: "How Much Can You Make in Dividends With $100K? By Yield",
    metaDescription:
      "At a 4% yield, $100,000 pays about $333 a month in dividends. See monthly and yearly income at yields from 1.5% to 10%, after tax and with DRIP.",
    summary:
      "Income from $100,000 at every common yield, what you keep after taxes, and a 20-year projection with and without reinvestment.",
    published: "2026-11-10",
    updated: "2026-12-28",
    readingMinutes: 8,
    faqs: [
      {
        question: "How much does $100,000 in dividend stocks pay per month?",
        answer:
          "At a 3% yield, about $250 a month; at 4%, about $333; at 6%, about $500. These are averages. Most stocks pay quarterly, so you'd get larger payments four times a year.",
      },
      {
        question: "Can you live off dividends from $100,000?",
        answer:
          "Not on its own for most people. At a 4% yield it pays $4,000 a year. It can cover a specific bill, such as a phone plan or utilities, and it grows if you keep reinvesting and adding money.",
      },
      {
        question: "How much do I need to invest to make $1,000 a month?",
        answer:
          "About $300,000 at a 4% yield, or $240,000 at 5%, before taxes. We break it down by yield and timeline in how much to invest for $1,000 a month in dividends.",
      },
      {
        question: "Is it better to take the cash or reinvest?",
        answer:
          "If you don't need the income yet, reinvesting usually builds far more income over time, as the 20-year table above shows. If you need the money now, taking the cash is fine. The calculator shows both outcomes side by side.",
      },
      {
        question: "What does $100,000 in VYM or JEPQ pay?",
        answer:
          "It depends on each fund's current yield, which changes over time. Use the preset VYM dividend calculator or JEPQ dividend calculator and enter 100000 as your investment.",
      },
      {
        question: "When do I get paid?",
        answer:
          "You must own the shares before the ex-dividend date to receive the next payment. Our ex-dividend date guide explains the four key dates.",
      },
    ],
  },
  {
    slug: "how-much-to-invest-for-1000-a-month-in-dividends",
    related: [
      "how-much-dividend-income-does-100000-generate",
      "how-much-do-you-need-to-retire-on-dividends",
      "how-many-shares-for-dividends-to-buy-one-free-share",
    ],
    title: "How Much Do You Need to Invest to Make $1,000 a Month in Dividends?",
    metaTitle: "How Much to Invest for $1,000 a Month in Dividends",
    metaDescription:
      "You need about $300,000 at a 4% yield to earn $1,000 a month in dividends. See the formula, a table for every yield, timelines, and the effect of taxes.",
    summary:
      "The formula, the amount needed at every common yield, how long it takes with monthly contributions and DRIP, and how taxes change the target.",
    published: "2026-11-08",
    updated: "2026-11-08",
    readingMinutes: 7,
    faqs: [
      {
        question: "How much do I need to invest to make $500 a month in dividends?",
        answer: "About $150,000 at a 4% yield. $500 a month is $6,000 a year, and $6,000 ÷ 0.04 = $150,000.",
      },
      {
        question: "How much do I need for $2,000 a month in dividends?",
        answer: "About $600,000 at a 4% yield, or $400,000 at a 6% yield. Divide $24,000 by your yield.",
      },
      {
        question: "How much does $100,000 pay in dividends per month?",
        answer: "At a 4% yield, $100,000 pays about $4,000 a year, or roughly $333 a month before taxes. At 3% it's $250 a month.",
      },
      {
        question: "Can I get paid every month?",
        answer:
          "Yes. Some stocks, REITs, and funds pay monthly, and you can also combine quarterly payers with different schedules. The payout frequency guide explains how schedules affect each payment.",
      },
      {
        question: "Is $1,000 a month in dividends realistic?",
        answer:
          "For many investors, yes, with time. Investing $1,000 a month into a 4% yielder with moderate dividend growth could get there in about 13 years in our example. Results depend on markets, and dividends are never guaranteed.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

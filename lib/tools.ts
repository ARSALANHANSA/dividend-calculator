// Pure math for the dividend yield and DRIP tool pages (no React, no runtime imports).

export type PaymentsPerYear = 1 | 2 | 4 | 12;

/** `payments` holds the last 12 months of dividends per share, oldest first. */
export function dividendYields(price: number, payments: number[]) {
  const trailingDividend = payments.reduce((sum, p) => sum + p, 0);
  const forwardDividend = (payments[payments.length - 1] ?? 0) * payments.length;
  return {
    trailingDividend,
    forwardDividend,
    trailingYield: (trailingDividend / price) * 100,
    forwardYield: (forwardDividend / price) * 100,
  };
}

/** Share price at which an annual dividend gives the target yield (percent). */
export function priceForYield(annualDividend: number, targetYield: number): number {
  return annualDividend / (targetYield / 100);
}

export type DripInputs = {
  shares: number;
  price: number;
  /** Dividend per share for each payment in year 1. */
  dividendPerPayment: number;
  frequency: PaymentsPerYear;
  years: number;
  /** Percent per year. May be negative. */
  dividendGrowth: number;
  priceGrowth: number;
  taxRate: number;
  /** Percent off the market price for reinvested shares. */
  discount: number;
  wholeSharesOnly: boolean;
};

export type DripPayment = {
  number: number;
  year: number;
  /** Payment after tax. */
  payment: number;
  /** Price paid per reinvested share, after any discount. */
  reinvestPrice: number;
  bought: number;
  shares: number;
  leftoverCash: number;
};

/**
 * Follows each payment. The price grows evenly through the year and the dividend
 * rises once a year, matching the main calculator. With whole shares only, money
 * that can't buy a full share waits as cash for the next payment.
 */
export function simulateDrip(i: DripInputs) {
  const keep = 1 - i.taxRate / 100;
  const rows: DripPayment[] = [];
  let shares = i.shares;
  let cash = 0;
  let spent = 0;
  let cashDividends = 0;
  let firstFullShare: number | null = null;

  for (let n = 1; n <= i.years * i.frequency; n++) {
    const year = Math.ceil(n / i.frequency);
    const perShare = i.dividendPerPayment * (1 + i.dividendGrowth / 100) ** (year - 1) * keep;
    const reinvestPrice = i.price * (1 + i.priceGrowth / 100) ** (n / i.frequency) * (1 - i.discount / 100);
    const payment = shares * perShare;
    cashDividends += i.shares * perShare;
    // The tiny allowance stops rounding error from hiding an exact full share.
    if (firstFullShare === null && payment >= reinvestPrice * (1 - 1e-9)) firstFullShare = n;

    const available = cash + payment;
    const bought = i.wholeSharesOnly ? Math.floor(available / reinvestPrice + 1e-9) : available / reinvestPrice;
    const cost = bought * reinvestPrice;
    cash = i.wholeSharesOnly ? Math.max(available - cost, 0) : 0;
    spent += cost;
    shares += bought;
    rows.push({ number: n, year, payment, reinvestPrice, bought, shares, leftoverCash: cash });
  }

  const endingPrice = i.price * (1 + i.priceGrowth / 100) ** i.years;
  const sharesGained = shares - i.shares;
  return {
    rows,
    endingPrice,
    endingShares: shares,
    sharesGained,
    leftoverCash: cash,
    averagePrice: sharesGained > 0 ? spent / sharesGained : null,
    /** Number of the first payment big enough to buy a full share by itself. */
    firstFullShare,
    valueWithDrip: shares * endingPrice + cash,
    cashDividends,
    valueWithCash: i.shares * endingPrice + cashDividends,
  };
}

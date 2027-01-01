import type { Faq } from "@/types/content";

/** Single-purpose calculator pages. The homepage calculator stays the full long-term projection. */
export type Tool = {
  path: "/dividend-yield-calculator" | "/drip-calculator";
  /** The page H1, also used in navigation. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** ISO date first published. */
  published: string;
  faqs: Faq[];
};

export const yieldTool: Tool = {
  path: "/dividend-yield-calculator",
  title: "Dividend Yield Calculator",
  metaTitle: "Dividend Yield Calculator: Trailing, Forward & Target Price",
  metaDescription:
    "Work out a stock's trailing and forward dividend yield from its payments, then find the share price that would give you the yield you want. Free, no sign-up.",
  intro: "Enter a share price and its recent dividends to get the yield now, and the price that would give you your target yield.",
  published: "2027-01-02",
  faqs: [
    {
      question: "Should I use the trailing or the forward yield?",
      answer:
        "Use the forward yield to estimate what you might receive next, and the trailing yield to see what was actually paid. If the two are far apart, the dividend changed recently, so check why before relying on either one.",
    },
    {
      question: "Should I include special dividends?",
      answer:
        "Usually not. A special dividend is a one-time payment, so including it makes the yield look higher than what you can expect in a normal year.",
    },
    {
      question: "How do I enter a monthly dividend?",
      answer:
        "Choose Monthly as the payment schedule. Twelve boxes appear, one for each of the last 12 payments, with the latest one at the end.",
    },
    {
      question: "Why does my broker show a different yield?",
      answer:
        "It may use the other method (trailing instead of forward), an older share price, or a total that includes special dividends. Funds can also report yields calculated in their own way.",
    },
  ],
};

export const dripTool: Tool = {
  path: "/drip-calculator",
  title: "DRIP Calculator",
  metaTitle: "DRIP Calculator: Shares, Average Price & Reinvested Growth",
  metaDescription:
    "See how many shares your reinvested dividends buy, payment by payment. Compare whole and fractional shares, DRIP discounts and taking the dividends as cash.",
  intro: "See what each reinvested dividend buys, your average reinvestment price, and how DRIP compares with taking the cash.",
  published: "2027-01-02",
  faqs: [
    {
      question: "What happens if my broker only buys whole shares?",
      answer:
        "Money that can't buy a full share stays in your account as cash. This calculator carries it forward and adds it to the next payment. Some brokers don't do this automatically, so check how yours handles leftover cash.",
    },
    {
      question: "What is a DRIP discount?",
      answer:
        "Some companies sell reinvested shares through their own plan for slightly less than the market price. A 5% discount on a $40 share means you pay $38. Most brokerage DRIPs buy at the market price, so leave this at 0% unless your plan offers a discount.",
    },
    {
      question: "How is the average DRIP price worked out?",
      answer:
        "It is the total amount reinvested divided by the number of shares those payments bought. It covers reinvested shares only, not the shares you started with.",
    },
    {
      question: "How is this different from the dividend calculator?",
      answer:
        "This page follows each reinvested payment for a holding you already own. The main Dividend Calculator projects long-term income and growth, and lets you add regular contributions.",
    },
  ],
};

export const tools: Tool[] = [yieldTool, dripTool];

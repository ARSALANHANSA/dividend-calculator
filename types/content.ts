import type { CalculatorFormValues } from "@/lib/validation";

/** Small calculators available on guide pages. */
export type QuickCalculatorKind = "yield" | "payout-ratio" | "growth" | "qualified-tax";

export type Faq = { question: string; answer: string };

export type Source = { label: string; url: string };

export type BlogPost = {
  slug: string;
  /** Slugs of posts to suggest at the end, most relevant first. */
  related: string[];
  /** The page H1. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Shown on the blog index and under the H1. */
  summary: string;
  /** ISO dates (YYYY-MM-DD). */
  published: string;
  updated: string;
  readingMinutes: number;
  faqs: Faq[];
};

export type GuideSection = {
  heading: string;
  /** Paragraphs and bullets may contain internal links written as [label](/path). */
  paragraphs?: string[];
  bullets?: string[];
  /** Rendered after the paragraphs and bullets. */
  table?: { caption: string; headers: string[]; rows: string[][] };
  /** Small print under the table. */
  note?: string;
};

export type WorkedExample = {
  title: string;
  steps: string[];
  result: string;
};

export type Guide = {
  slug: string;
  /** ISO date the guide first went live. */
  published: string;
  /** ISO date, when revised after siteConfig.guidesReviewed. */
  updated?: string;
  /** Used in navigation and cards. */
  shortTitle: string;
  /** The page H1. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  definition: string;
  formula?: { label: string; expression: string; note?: string }[];
  sections: GuideSection[];
  examples: WorkedExample[];
  /** Replaces the default note under the worked examples. */
  examplesNote?: string;
  misconceptions: { myth: string; reality: string }[];
  faqs: Faq[];
  related: string[];
  sources: Source[];
  /** Shows a small single-purpose calculator after the definition. */
  quickCalculator?: { heading: string; kind: QuickCalculatorKind };
  /** Shows the calculator at the top of the page, preset for this topic. */
  calculator?: {
    heading: string;
    intro: string;
    /** Where readers find current figures to enter. */
    dataSource: Source;
    defaults: Partial<CalculatorFormValues>;
  };
};

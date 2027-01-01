// Public site configuration. Nothing here is secret, so it lives in code
// instead of environment variables.

export type NavLink = { href: string; label: string };

export const siteConfig = {
  name: "Dividend Calculator",
  url: "https://dividend-calculator.pro",
  locale: "en_US",
  language: "en",
  description:
    "Free dividend calculator for estimating dividend income, DRIP reinvestment growth, and yield on cost. Runs entirely in your browser.",
  // Shown as the byline on guides and posts, and on the About page.
  author: {
    name: "Arsalan Hansa",
    path: "/about#author",
    description: "Content creator and builder of free online tools",
  },
  // Public contact address shown on the contact and legal pages. Set to null
  // to hide it; the contact page then says no address has been published.
  contactEmail: "arsalooa@gmail.com" as string | null,
  // Google Search Console ownership token (public by design).
  googleSiteVerification: "28hWSdkSRnHyaAx7EjMfjosdquDuMwRrVFOUm4ckweg",
  // Date each page's content last changed. Shown on the page and used in the sitemap.
  pageUpdated: {
    "/": "2027-01-01",
    "/dividend-yield-calculator": "2027-01-02",
    "/drip-calculator": "2027-01-02",
    "/faq": "2027-01-01",
    "/about": "2027-01-01",
    "/contact": "2026-11-04",
    "/privacy-policy": "2026-11-04",
    "/cookie-policy": "2026-11-01",
    "/terms-and-conditions": "2026-11-04",
    "/disclaimer": "2026-11-01",
  },
  // Date the dividend guides were last reviewed. A guide revised later sets its own `updated`.
  guidesReviewed: "2026-12-28",
  mainNav: [
    { href: "/", label: "Calculator" },
    { href: "/dividend-guides", label: "Dividend Guides" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
  ] satisfies NavLink[],
  legalNav: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms and Conditions" },
    { href: "/cookie-policy", label: "Cookie Policy" },
    { href: "/disclaimer", label: "Disclaimer" },
  ] satisfies NavLink[],
};

export type DatedPath = keyof typeof siteConfig.pageUpdated;

export function absoluteUrl(path = "/"): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

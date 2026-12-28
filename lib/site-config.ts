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
    linkedIn: "https://www.linkedin.com/in/arsalan-hansa-79a4a1261",
  },
  // Public contact address shown on the contact and legal pages. Set to null
  // to hide it; the contact page then says no address has been published.
  contactEmail: "arsalooa@gmail.com" as string | null,
  // Google Search Console ownership token (public by design).
  googleSiteVerification: "28hWSdkSRnHyaAx7EjMfjosdquDuMwRrVFOUm4ckweg",
  // Date the content was last reviewed. Update when guides are revised.
  lastReviewed: "2026-12-21",
  // Date the dividend guides and homepage were last revised (legal pages use lastReviewed).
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

export function absoluteUrl(path = "/"): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

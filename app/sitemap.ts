import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { posts } from "@/data/posts";
import { absoluteUrl, siteConfig, type DatedPath } from "@/lib/site-config";

const latest = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b));

// Only canonical, indexable pages. The 404 page is intentionally excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, updated: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: new Date(`${updated}T00:00:00Z`),
    changeFrequency,
    priority,
  });
  const page = (path: DatedPath, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") =>
    entry(path, siteConfig.pageUpdated[path], priority, changeFrequency);
  const guideDates = guides.map((g) => g.updated ?? siteConfig.guidesReviewed);

  return [
    page("/", 1),
    page("/dividend-yield-calculator", 0.9),
    page("/drip-calculator", 0.9),
    entry("/dividend-guides", latest(guideDates), 0.8),
    ...guides.map((g, i) => entry(`/dividend-guides/${g.slug}`, guideDates[i], 0.7)),
    entry("/blog", latest(posts.map((p) => p.updated)), 0.7),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated, 0.6)),
    page("/faq", 0.5),
    page("/about", 0.4, "yearly"),
    page("/contact", 0.3, "yearly"),
    page("/privacy-policy", 0.2, "yearly"),
    page("/cookie-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
    page("/disclaimer", 0.2, "yearly"),
  ];
}

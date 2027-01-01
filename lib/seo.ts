import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site-config";

// Static image in app/opengraph-image.png.
const ogImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Dividend Calculator: estimate dividend income, DRIP growth, and yield on cost",
};

type PageMetaOptions = {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of appending the site name. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noIndex?: boolean;
  /** ISO dates, for articles. */
  published?: string;
  modified?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  noIndex,
  published,
  modified,
}: PageMetaOptions): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(type === "article" ? { type, publishedTime: published, modifiedTime: modified } : { type }),
      // Page-level openGraph replaces the inherited one, so restate the image.
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}

/** Image for Article structured data. */
export const articleImage = absoluteUrl(ogImage.url);

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export const authorJsonLd = {
  "@type": "Person",
  name: siteConfig.author.name,
  url: absoluteUrl(siteConfig.author.path),
  description: siteConfig.author.description,
};

export const publisherJsonLd = {
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
};

import Link from "next/link";
import type { ReactNode } from "react";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { formatPostDate } from "@/data/posts";
import type { Tool } from "@/data/tools";
import { authorJsonLd, publisherJsonLd } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

/** Shared layout for single-purpose calculator pages: tool first, short explanation after. */
export default function ToolPage({ tool, calculator, children }: { tool: Tool; calculator: ReactNode; children: ReactNode }) {
  const updated = siteConfig.pageUpdated[tool.path];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.title,
          url: absoluteUrl(tool.path),
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any (web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: tool.metaDescription,
          datePublished: tool.published,
          dateModified: updated,
          author: authorJsonLd,
          publisher: publisherJsonLd,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <PageHeader
        title={tool.title}
        intro={tool.intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: tool.title, path: tool.path },
        ]}
      />
      <section className="container-page py-8" aria-label="Calculator">
        {calculator}
        <p className="mt-6 text-sm text-muted">
          By <Link href={siteConfig.author.path} className="link">{siteConfig.author.name}</Link> · Last updated{" "}
          <time dateTime={updated}>{formatPostDate(updated)}</time> · General education, not financial or tax advice
        </p>
      </section>
      <div className="container-page">
        <article className="prose-content mx-auto">
          {children}
          <h2>Frequently asked questions</h2>
          <div className="not-prose">
            <FaqList faqs={tool.faqs} />
          </div>
        </article>
      </div>
    </>
  );
}

export function Formula({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="not-prose my-3 rounded-xl border border-line bg-surface p-4">
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-1 font-medium tabular-nums text-ink">{children}</p>
    </div>
  );
}

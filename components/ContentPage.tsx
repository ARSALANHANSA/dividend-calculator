import type { ReactNode } from "react";
import PageHeader from "./PageHeader";
import { formatPostDate } from "@/data/posts";
import { siteConfig, type DatedPath } from "@/lib/site-config";

/** Shared shell for About, legal, and policy pages. */
export default function ContentPage({
  title,
  path,
  intro,
  showUpdated = true,
  children,
}: {
  title: string;
  path: DatedPath;
  intro?: ReactNode;
  showUpdated?: boolean;
  children: ReactNode;
}) {
  const updated = siteConfig.pageUpdated[path];
  return (
    <>
      <PageHeader
        title={title}
        intro={intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
        meta={showUpdated ? <>Last updated <time dateTime={updated}>{formatPostDate(updated)}</time></> : undefined}
      />
      <div className="container-page py-10">
        <article className="prose-content">{children}</article>
      </div>
    </>
  );
}

/** Renders the contact address, or an honest note if the owner hasn't configured one. */
export function ContactEmail() {
  const email = siteConfig.contactEmail;
  if (!email) return <>the contact page (an email address will be published there)</>;
  return <a href={`mailto:${email}`}>{email}</a>;
}

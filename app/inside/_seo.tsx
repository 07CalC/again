import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://vinm.me";
const siteName = "Vinayak Maheshwari — CalC";

export const insideAuthor = "Vinayak Maheshwari";

type PageInfo = {
  title: string;
  description: string;
  href: string;
};

export function insideMetadata(
  { title, description, href }: PageInfo,
  article?: { date: string; tags: string[]; series: string }
): Metadata {
  const social = { title, description, url: href, siteName, locale: "en_US" };

  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: article
      ? {
          ...social,
          type: "article",
          publishedTime: article.date,
          authors: [siteUrl],
          section: article.series,
          tags: article.tags,
        }
      : { ...social, type: "website" },
  };
}

export function insideUrl(href: string) {
  return new URL(href, siteUrl).href;
}

export function InsideJsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function InsideBreadcrumbs({
  trail,
}: {
  trail: { title: string; href: string }[];
}) {
  const items = [{ title: "Inside", href: "/inside" }, ...trail];

  return (
    <nav aria-label="Breadcrumb" className="pt-10 sm:pt-14">
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[13px]">
        {items.map(({ title, href }, index) => (
          <li key={href} className="flex min-w-0 items-baseline gap-2">
            {index > 0 && <span aria-hidden className="text-faint">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-faint">{title}</span>
            ) : (
              <Link href={href} className="link-quiet">{title}</Link>
            )}
          </li>
        ))}
      </ol>
      <InsideJsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: items.map(({ title, href }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: title,
            item: insideUrl(href),
          })),
        }}
      />
    </nav>
  );
}

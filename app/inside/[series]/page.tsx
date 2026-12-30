import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { absoluteUrl, websiteId } from "@/lib/seo";
import { InsideBreadcrumbs, insideMetadata } from "../_seo";

export const dynamicParams = false;

type Props = PageProps<"/inside/[series]">;

export function generateStaticParams() {
  return insideSeries.map(({ slug }) => ({ series: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();

  return insideMetadata({
    title: series.seoTitle,
    description: series.description,
    href: series.href,
  });
}

export default async function InsideSeriesPage({ params }: Props) {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();
  const seriesUrl = absoluteUrl(series.href);

  return (
    <>
      <JsonLd
        data={{
          "@type": "CollectionPage",
          "@id": `${seriesUrl}#collection`,
          url: seriesUrl,
          name: series.seoTitle,
          description: series.description,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: series.entries.length,
            itemListElement: series.entries.map((entry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: entry.title,
              url: absoluteUrl(entry.href),
            })),
          },
        }}
      />
      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <InsideBreadcrumbs trail={[series]} />
      <header className="pb-12 pt-10 sm:pb-14">
        <p className="voice-label">{series.href}</p>
        <h1 className="voice-display mt-4 text-5xl text-fg sm:text-6xl">
          Inside {series.title}<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{series.description}</p>
      </header>

      <section className="max-w-3xl">
        <div className="flex items-baseline gap-6">
          <h2 className="voice-label">Parts</h2>
          <hr className="rule flex-1" />
        </div>
        <div className="mt-2 divide-y divide-line">
          {series.entries.map((entry) => (
            <Link key={entry.slug} href={entry.href} className="group block py-5 sm:py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="voice-display min-w-0 text-[1.65rem] leading-tight text-fg transition-colors group-hover:text-accent sm:text-3xl">
                  {entry.part && <span className="voice-label mr-3">{entry.part}</span>}
                  {entry.title}
                </h3>
                <span className="voice-meta shrink-0 text-faint">{entry.readingTime} min</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {entry.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      </main>
    </>
  );
}

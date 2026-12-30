import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { insideDescription, insideSeries, insideTitle } from "@/lib/inside";
import { absoluteUrl, websiteId } from "@/lib/seo";
import { insideMetadata } from "./_seo";
import IndexHeader from "@/components/IndexHeader";

export const metadata = insideMetadata({
  title: insideTitle,
  description: insideDescription,
  href: "/inside",
});

export default function InsidePage() {
  const insideUrl = absoluteUrl("/inside");

  return (
    <>
      <JsonLd
        data={{
          "@type": "CollectionPage",
          "@id": `${insideUrl}#collection`,
          url: insideUrl,
          name: insideTitle,
          description: insideDescription,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: insideSeries.length,
            itemListElement: insideSeries.map((series, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Inside ${series.title}`,
              url: absoluteUrl(series.href),
            })),
          },
        }}
      />
      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <IndexHeader section="inside" title="Inside">
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{insideDescription}</p>
      </IndexHeader>

      <div className="grid border-t border-line-strong md:grid-cols-[9rem_1fr]">
        <h2 className="voice-label mt-6 md:mt-8">Series</h2>
        <div className="divide-y divide-line">
          {insideSeries.map((series) => (
            <section key={series.slug} className="py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="voice-display text-3xl text-fg">
                  <Link href={series.href} className="transition-colors hover:text-accent">
                    {series.title}
                  </Link>
                </h3>
                <span className="voice-meta shrink-0 text-faint">
                  {series.entries.length} {series.entries.length === 1 ? "part" : "parts"}
                </span>
              </div>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{series.description}</p>
          <Link href={series.entries[0].href} className="link-arrow mt-4 font-mono text-[13px]">
            <span>Start with: {series.entries[0].title}</span>
            <ArrowRight size={13} strokeWidth={1.75} />
          </Link>
        </section>
          ))}
        </div>
      </div>
      </main>
    </>
  );
}

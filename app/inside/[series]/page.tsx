import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getInsideSeries, insideSeries } from "@/lib/inside";

export const dynamicParams = false;

type Props = PageProps<"/inside/[series]">;

export function generateStaticParams() {
  return insideSeries.map(({ slug }) => ({ series: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();

  const title = `Inside ${series.title}`;
  return {
    title,
    description: series.description,
    alternates: { canonical: series.href },
    openGraph: { title, description: series.description, url: series.href },
  };
}

export default async function InsideSeriesPage({ params }: Props) {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <nav aria-label="Inside" className="pt-10 sm:pt-14">
        <Link href="/inside" className="link-arrow font-mono text-[13px]">
          <ArrowLeft size={13} strokeWidth={1.75} />
          all series
        </Link>
      </nav>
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
  );
}

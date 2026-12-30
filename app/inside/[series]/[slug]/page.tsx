import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { MDXComponents } from "@/components/MDXComponents";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { websiteId } from "@/lib/seo";
import { insideAuthor, InsideBreadcrumbs, InsideJsonLd, insideMetadata, insideUrl } from "../../_seo";

export const dynamicParams = false;

type Props = PageProps<"/inside/[series]/[slug]">;

export function generateStaticParams() {
  return insideSeries.flatMap((series) =>
    series.entries.map(({ slug }) => ({ series: series.slug, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series: seriesSlug, slug } = await params;
  const series = getInsideSeries(seriesSlug);
  const entry = series?.entries.find((entry) => entry.slug === slug);
  if (!series || !entry) notFound();

  return insideMetadata(
    {
      title: entry.seoTitle ?? entry.title,
      description: entry.description,
      href: entry.href,
    },
    { date: entry.date, tags: entry.tags, series: series.title },
  );
}

export default async function InsideArticlePage({ params }: Props) {
  const { series: seriesSlug, slug } = await params;
  const series = getInsideSeries(seriesSlug);
  const entry = series?.entries.find((entry) => entry.slug === slug);
  if (!series || !entry) notFound();

  // The page header already displays the title from frontmatter.
  const source = entry.content.replace(/^(?:[ \t]*\r?\n)*# (.*)\r?\n/, (heading, title) =>
    title.trim() === entry.title ? "" : heading
  );
  const { content } = await compileMDX({
    source,
    options: { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeHighlight] } },
    components: MDXComponents,
  });

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <InsideBreadcrumbs trail={[series, entry]} />

      <article className="mx-auto mt-10 w-full max-w-[46rem]">
        <InsideJsonLd
          data={{
            "@type": "BlogPosting",
            "@id": `${insideUrl(entry.href)}#article`,
            url: insideUrl(entry.href),
            mainEntityOfPage: insideUrl(entry.href),
            headline: entry.title,
            name: entry.seoTitle ?? entry.title,
            description: entry.description,
            image: insideUrl(`${entry.href}/opengraph-image`),
            datePublished: entry.date,
            dateModified: entry.date,
            author: { "@type": "Person", name: insideAuthor, url: insideUrl("/") },
            publisher: { "@type": "Person", name: insideAuthor, url: insideUrl("/") },
            articleSection: series.title,
            keywords: entry.tags.join(", "),
            wordCount: entry.words,
            timeRequired: `PT${entry.readingTime}M`,
            inLanguage: "en",
            isPartOf: [
              { "@id": websiteId },
              { "@type": "WebPage", name: `Inside ${series.title}`, url: insideUrl(series.href) },
            ],
          }}
        />
        <header className="border-t border-line pt-8">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {entry.part && <span className="voice-label">Part {entry.part}</span>}
            <time dateTime={entry.date} className="voice-meta">
              {new Date(entry.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </time>
            <span className="voice-meta text-faint">{entry.readingTime} min read</span>
          </div>
          <h1 className="voice-display mt-5 text-4xl leading-[1.1] text-fg sm:text-[3.25rem]">
            {entry.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{entry.description}</p>
          <p className="mt-3 text-sm text-muted">
            By <Link href="/" className="link-quiet">{insideAuthor}</Link>
          </p>
        </header>

        <div className="article mt-12">{content}</div>

        {(entry.prev || entry.next) && (
          <footer className="mt-20 border-t border-line pt-8">
            <nav
              aria-label={`${series.title} part navigation`}
              className="grid gap-6 sm:grid-cols-2"
            >
              {entry.prev ? (
                <Link href={entry.prev.href} className="group min-w-0">
                  <span className="voice-label flex items-center gap-2">
                    <ArrowLeft
                      size={13}
                      strokeWidth={1.75}
                      className="shrink-0 transition-transform group-hover:-translate-x-0.5"
                    />
                    previous part
                  </span>
                  <span className="voice-display mt-2 block text-2xl leading-tight text-fg transition-colors group-hover:text-accent">
                    {entry.prev.part && <span className="voice-label mr-2">{entry.prev.part}</span>}
                    {entry.prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {entry.next && (
                <Link href={entry.next.href} className="group min-w-0 sm:text-right">
                  <span className="voice-label flex items-center gap-2 sm:justify-end">
                    next part
                    <ArrowRight
                      size={13}
                      strokeWidth={1.75}
                      className="shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="voice-display mt-2 block text-2xl leading-tight text-fg transition-colors group-hover:text-accent">
                    {entry.next.part && <span className="voice-label mr-2">{entry.next.part}</span>}
                    {entry.next.title}
                  </span>
                </Link>
              )}
            </nav>
          </footer>
        )}
      </article>
    </main>
  );
}

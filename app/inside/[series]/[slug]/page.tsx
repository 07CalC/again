import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import { MDXComponents } from "@/components/MDXComponents";
import { getInsideSeries, insideSeries } from "@/lib/inside";

export const dynamicParams = false;

type Props = PageProps<"/inside/[series]/[slug]">;

export function generateStaticParams() {
  return insideSeries.flatMap((series) =>
    series.entries.map(({ slug }) => ({ series: series.slug, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series, slug } = await params;
  const entry = getInsideSeries(series)?.entries.find((entry) => entry.slug === slug);
  if (!entry) notFound();

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: entry.href },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: entry.href,
      type: "article",
      publishedTime: entry.date,
      authors: ["Vinayak Maheshwari"],
      tags: entry.tags,
    },
  };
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
    options: { mdxOptions: { rehypePlugins: [rehypeHighlight] } },
    components: MDXComponents,
  });

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <nav aria-label="Inside series" className="pb-10 pt-10 sm:pt-14">
        <Link href={series.href} className="link-arrow font-mono text-[13px]">
          <ArrowLeft size={13} strokeWidth={1.75} />
          Inside {series.title}
        </Link>
      </nav>

      <article className="mx-auto w-full max-w-[46rem]">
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
        </header>

        <div className="article mt-12">{content}</div>

        <footer className="mt-20 border-t border-line pt-8">
          <Link href={series.href} className="link-arrow font-mono text-[13px]">
            <ArrowLeft size={13} strokeWidth={1.75} />
            all {series.title} parts
          </Link>
        </footer>
      </article>
    </main>
  );
}

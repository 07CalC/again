import insideData from "./generated/inside.json";
import { withReadingTime, type PostMeta } from "./posts";

type InsideEntry = PostMeta & { content: string; series: string };

const seriesDetails: Record<string, { title: string; description: string }> = {
  cloudflare: {
    title: "Cloudflare",
    description: "Follow a request to this site through DNS, the edge, and everything behind it.",
  },
};

const entries = (insideData as InsideEntry[]).map((entry) => {
  const seriesHref = `/inside/${entry.series}`;
  return {
    ...withReadingTime(entry),
    href: `${seriesHref}/${entry.slug}`,
    part: entry.slug.match(/^(\d+)-/)?.[1],
  };
});

export const insideSeries = Array.from(new Set(entries.map((entry) => entry.series))).map(
  (slug) => ({
    slug,
    href: `/inside/${slug}`,
    title: seriesDetails[slug]?.title ?? slug.replaceAll("-", " "),
    description: seriesDetails[slug]?.description ?? "",
    entries: entries.filter((entry) => entry.series === slug),
  })
);

export function getInsideSeries(slug: string) {
  return insideSeries.find((series) => series.slug === slug);
}

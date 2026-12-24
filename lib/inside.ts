import insideData from "./generated/inside.json";
import { withReadingTime, type PostMeta } from "./posts";

type InsideEntry = PostMeta & { content: string; series: string; seoTitle?: string };

export const insideTitle = "Inside: How Technologies and Companies Work";
export const insideDescription =
  "Deep dives into how technologies and companies work, starting with Cloudflare’s DNS, anycast routing, and edge caching on vinm.me.";

const seriesDetails: Record<string, { title: string; seoTitle: string; description: string }> = {
  cloudflare: {
    title: "Cloudflare",
    seoTitle: "Inside Cloudflare: DNS, Anycast, and the Edge",
    description:
      "Follow a request to vinm.me through Cloudflare’s authoritative DNS, anycast network, TLS, and edge cache. See what the response headers reveal.",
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
    seoTitle: seriesDetails[slug]?.seoTitle ?? `Inside ${slug.replaceAll("-", " ")}`,
    description: seriesDetails[slug]?.description ?? `A series on how ${slug.replaceAll("-", " ")} works.`,
    entries: entries.filter((entry) => entry.series === slug),
  })
);

export function getInsideSeries(slug: string) {
  return insideSeries.find((series) => series.slug === slug);
}

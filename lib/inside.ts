import insideData from "./generated/inside.json";
import { withReadingTime, type PostMeta } from "./posts";

type InsideEntry = PostMeta & {
  content: string;
  series: string;
  seoTitle?: string;
  prev?: string;
  next?: string;
};

type InsideNavLink = {
  slug: string;
  href: string;
  title: string;
  part?: string;
};

export const insideTitle = "Inside: How Technologies and Companies Work";
export const insideDescription =
  "Deep dives into how technologies and companies work, from the protocols underneath to the systems that keep them running.";

const seriesDetails: Record<string, { title: string; seoTitle: string; description: string }> = {
  cloudflare: {
    title: "Cloudflare",
    seoTitle: "Inside Cloudflare: DNS, Anycast, and the Edge",
    description:
      "Follow a request to vinm.me through Cloudflare’s authoritative DNS, anycast network, TLS, and edge cache. See what the response headers reveal.",
  },
};

function toNavLink(entry: { slug: string; series: string; title: string; part?: string }): InsideNavLink {
  return {
    slug: entry.slug,
    href: `/inside/${entry.series}/${entry.slug}`,
    title: entry.title,
    part: entry.part,
  };
}

const baseEntries = (insideData as InsideEntry[]).map((entry) => {
  const seriesHref = `/inside/${entry.series}`;
  return {
    ...withReadingTime(entry),
    href: `${seriesHref}/${entry.slug}`,
    part: entry.slug.match(/^(\d+)-/)?.[1],
  };
});

const entries = baseEntries.map((entry) => {
  const siblings = baseEntries.filter((candidate) => candidate.series === entry.series);
  const findLink = (slug?: string) => {
    if (!slug) return undefined;
    const target = siblings.find((candidate) => candidate.slug === slug);
    return target ? toNavLink(target) : undefined;
  };

  return {
    ...entry,
    prev: findLink(entry.prev),
    next: findLink(entry.next),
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

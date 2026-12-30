import { notFound } from "next/navigation";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Inside article — Vinayak Maheshwari";
export const dynamicParams = false;

export function generateStaticParams() {
  return insideSeries.flatMap((series) =>
    series.entries.map(({ slug }) => ({ series: series.slug, slug })),
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ series: string; slug: string }>;
}) {
  const { series: seriesSlug, slug } = await params;
  const series = getInsideSeries(seriesSlug);
  const entry = series?.entries.find((entry) => entry.slug === slug);
  if (!series || !entry) notFound();

  const date = new Date(entry.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return renderShareCard({
    title: entry.seoTitle ?? entry.title,
    description: entry.description,
    label: `vinm.me / inside ${series.title}`,
    meta: `${date} · ${entry.readingTime} min read`,
    artwork: "inside",
  });
}

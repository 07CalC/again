import { notFound } from "next/navigation";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { insideCardSize, insideShareCard } from "../../_share-card";

export const size = insideCardSize;
export const contentType = "image/png";
export const alt = "Inside article cover";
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

  return insideShareCard(entry.seoTitle ?? entry.title, `vinm.me / inside ${series.title}`);
}

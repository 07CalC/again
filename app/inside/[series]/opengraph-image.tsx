import { notFound } from "next/navigation";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Inside series — Vinayak Maheshwari";
export const dynamicParams = false;

export function generateStaticParams() {
  return insideSeries.map(({ slug }) => ({ series: slug }));
}

export default async function Image({ params }: { params: Promise<{ series: string }> }) {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();

  return renderShareCard({
    title: series.seoTitle,
    description: series.description,
    label: "vinm.me / inside",
    meta: `${series.entries.length} parts · Inside ${series.title}`,
    artwork: "inside",
  });
}

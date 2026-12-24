import { notFound } from "next/navigation";
import { getInsideSeries, insideSeries } from "@/lib/inside";
import { insideCardSize, insideShareCard } from "../_share-card";

export const size = insideCardSize;
export const contentType = "image/png";
export const alt = "Inside series cover";
export const dynamicParams = false;

export function generateStaticParams() {
  return insideSeries.map(({ slug }) => ({ series: slug }));
}

export default async function Image({ params }: { params: Promise<{ series: string }> }) {
  const series = getInsideSeries((await params).series);
  if (!series) notFound();

  return insideShareCard(series.seoTitle, "vinm.me / inside");
}

import { notFound } from "next/navigation";
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  getPublishedShelfItemBySlug,
  type PublicShelfItem,
} from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Shelf item — Vinayak Maheshwari";
export const dynamic = "force-dynamic";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let item: PublicShelfItem | null = null;
  try {
    item = await getPublishedShelfItemBySlug(slug);
  } catch (error) {
    console.error("shelf og: failed to load item", error);
  }
  if (!item) notFound();

  const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category;
  const statusLabel =
    STATUS_LABELS[item.status as keyof typeof STATUS_LABELS] ?? item.status;
  const description =
    item.description ??
    (item.creator
      ? `${item.title} by ${item.creator} — on The Shelf.`
      : `${item.title} — on The Shelf.`);

  return renderShareCard({
    title: item.title,
    description,
    label: `vinm.me / shelf / ${item.category}`,
    meta: `${categoryLabel} · ${statusLabel}`,
    artwork: "shelf",
  });
}

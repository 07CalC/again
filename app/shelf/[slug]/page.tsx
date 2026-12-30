import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ShelfItemView from "@/components/ShelfItemView";
import {
  CATEGORY_LABELS,
  getPublishedShelfItemBySlug,
  listPublishedShelfItems,
  shelfItemSchemaType,
  type PublicShelfItem,
} from "@/lib/shelf";
import { absoluteUrl, pageMetadata, websiteId } from "@/lib/seo";

export const dynamic = "force-dynamic";

function itemDescription(item: PublicShelfItem) {
  if (item.description) return item.description;
  const parts = [item.creator, CATEGORY_LABELS[item.category] ?? item.category].filter(Boolean);
  return `${item.title}${parts.length > 0 ? ` — ${parts.join(" · ")}` : ""}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let item: PublicShelfItem | null = null;
  try {
    item = await getPublishedShelfItemBySlug(slug);
  } catch {
    return {};
  }
  if (!item) return {};

  return pageMetadata({
    title: item.title,
    description: itemDescription(item),
    path: `/shelf/${item.slug}`,
    keywords: [
      item.title,
      ...(item.creator ? [item.creator] : []),
      CATEGORY_LABELS[item.category] ?? item.category,
      ...item.tags,
      "The Shelf",
    ],
  });
}

export default async function ShelfItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let item: PublicShelfItem | undefined;
  let nearby: PublicShelfItem[] = [];
  try {
    const found = await getPublishedShelfItemBySlug(slug);
    if (found) {
      item = found;
      const all = await listPublishedShelfItems();
      nearby = all
        .filter((entry) => entry.id !== found.id && entry.category === found.category && entry.imageUrl)
        .slice(0, 4);
      if (nearby.length < 4) {
        nearby = [
          ...nearby,
          ...all
            .filter((entry) => entry.id !== found.id && entry.category !== found.category && entry.imageUrl && !nearby.some((n) => n.id === entry.id))
            .slice(0, 4 - nearby.length),
        ];
      }
    }
  } catch (error) {
    console.error("shelf item: failed to load", error);
  }
  if (!item) notFound();

  const itemUrl = absoluteUrl(`/shelf/${item.slug}`);
  const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category;
  const schema = {
    "@type": shelfItemSchemaType(item.category),
    "@id": `${itemUrl}#item`,
    url: itemUrl,
    name: item.title,
    description: itemDescription(item),
    image: item.imageUrl
      ? absoluteUrl(item.imageUrl)
      : absoluteUrl(`/shelf/${item.slug}/opengraph-image`),
    genre: categoryLabel,
    dateCreated: item.addedAt,
    ...(item.creator
      ? {
          creator: { "@type": "Person", name: item.creator },
          ...(item.category === "books" || item.category === "papers"
            ? { author: { "@type": "Person", name: item.creator } }
            : {}),
        }
      : {}),
    ...(item.tags.length > 0 ? { keywords: item.tags.join(", ") } : {}),
    ...(item.externalUrl ? { sameAs: item.externalUrl } : {}),
    isPartOf: { "@id": websiteId },
  };

  return (
    <>
      <JsonLd data={schema} />
      <ShelfItemView item={item} nearby={nearby} />
    </>
  );
}

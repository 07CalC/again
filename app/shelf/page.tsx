import type { Metadata } from "next";
import { Suspense } from "react";
import JsonLd from "@/components/JsonLd";
import ShelfCollections from "@/components/ShelfCollections";
import IndexHeader from "@/components/IndexHeader";
import {
  CATEGORY_LABELS,
  SHELF_CATEGORIES,
  listPublishedShelfItemsByActivity,
} from "@/lib/shelf";
import { absoluteUrl, pageMetadata, websiteId } from "@/lib/seo";

const shelfDescription =
  "What I read, watch, play, and skim — books, anime, movies, research papers, games. Rated honestly, with notes when something moved me.";

export const metadata: Metadata = pageMetadata({
  title: "The Shelf",
  description: shelfDescription,
  path: "/shelf",
  keywords: [
    "shelf",
    "books",
    "anime",
    "movies",
    "research papers",
    "games",
    "Vinayak Maheshwari",
  ],
});

export const dynamic = "force-dynamic";

function ShelfSkeleton() {
  return (
    <div aria-hidden className="space-y-14 border-t border-line pt-10">
      {Array.from({ length: 3 }).map((_, row) => (
        <div key={row}>
          <div className="h-8 w-32 bg-line/60" />
          <div className="mt-6 flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((__, item) => (
              <div
                key={item}
                className="frame relative w-[180px] shrink-0 bg-line/60"
                style={{ aspectRatio: "2 / 3" }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

async function ShelfWall() {
  let items;
  try {
    items = await listPublishedShelfItemsByActivity();
  } catch (err) {
    // DB unreachable — fail soft, the page itself must still render.
    console.error("shelf: failed to load items", err);
    return (
      <p className="border-y border-line py-20 text-center font-mono text-sm text-faint">
        the shelf is unreachable right now — try again in a moment.
      </p>
    );
  }

  return <ShelfCollections items={items} />;
}

export default function ShelfPage() {
  const shelfUrl = absoluteUrl("/shelf");

  return (
    <>
      <JsonLd
        data={{
          "@type": "CollectionPage",
          "@id": `${shelfUrl}#collection`,
          url: shelfUrl,
          name: "The Shelf — Vinayak Maheshwari",
          description: shelfDescription,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: SHELF_CATEGORIES.length,
            itemListElement: SHELF_CATEGORIES.map((category, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: CATEGORY_LABELS[category] ?? category,
              url: absoluteUrl(`/shelf/${category}`),
            })),
          },
        }}
      />
      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <IndexHeader section="shelf" title="The Shelf">
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Everything I read, watch, play, and skim — kept like a real
            bookshelf: stacked, occasionally reorganized, rated honestly. Notes
            only when something actually earned them.
          </p>
        </IndexHeader>

        <Suspense fallback={<ShelfSkeleton />}>
          <ShelfWall />
        </Suspense>
      </main>
    </>
  );
}

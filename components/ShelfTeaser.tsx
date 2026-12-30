import Link from "next/link";
import { listPublishedShelfItems } from "@/lib/shelf";
import ShelfCover from "./ShelfCover";

/**
 * Small row of the newest shelf covers, streamed via Suspense. Renders
 * nothing when the database is unavailable or empty — the home page never
 * depends on it.
 */
export default async function ShelfTeaser() {
  let items;
  try {
    const all = await listPublishedShelfItems();
    items = all.filter((i) => i.imageUrl).slice(0, 6);
  } catch {
    return null;
  }
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/shelf/${item.slug}`}
          className="group block"
          title={`${item.title}${item.creator ? ` — ${item.creator}` : ""}`}
        >
          <ShelfCover title={item.title} creator={item.creator} imageUrl={item.imageUrl} aspect={item.aspect} />
        </Link>
      ))}
    </div>
  );
}

export function ShelfTeaserSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="frame relative w-full" style={{ aspectRatio: "2 / 3" }}>
          <div className="absolute inset-0 bg-line/60" />
        </div>
      ))}
    </div>
  );
}

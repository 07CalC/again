import { CATEGORY_LABELS } from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Books on The Shelf — Vinayak Maheshwari";

export default function Image() {
  const label = CATEGORY_LABELS.books;

  return renderShareCard({
    title: label,
    description:
      "What I'm reading, have read, and want to read — rated honestly, with notes when a book earned them.",
    label: `vinm.me / shelf / books`,
    meta: "The Shelf",
    artwork: "shelf",
  });
}

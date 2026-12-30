import { CATEGORY_LABELS } from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Games on The Shelf — Vinayak Maheshwari";

export default function Image() {
  const label = CATEGORY_LABELS.games;

  return renderShareCard({
    title: label,
    description:
      "What I'm playing and have played — rated honestly, with notes when something earned them.",
    label: "vinm.me / shelf / games",
    meta: "The Shelf",
    artwork: "shelf",
  });
}

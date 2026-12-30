import { CATEGORY_LABELS } from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Anime on The Shelf — Vinayak Maheshwari";

export default function Image() {
  const label = CATEGORY_LABELS.anime;

  return renderShareCard({
    title: label,
    description:
      "What I'm watching and have watched in anime — rated honestly, with notes when something earned them.",
    label: "vinm.me / shelf / anime",
    meta: "The Shelf",
    artwork: "shelf",
  });
}

import { CATEGORY_LABELS } from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Other items on The Shelf — Vinayak Maheshwari";

export default function Image() {
  const label = CATEGORY_LABELS.other;

  return renderShareCard({
    title: label,
    description:
      "Everything else worth shelving — tools, courses, talks, and oddments, rated honestly.",
    label: "vinm.me / shelf / other",
    meta: "The Shelf",
    artwork: "shelf",
  });
}

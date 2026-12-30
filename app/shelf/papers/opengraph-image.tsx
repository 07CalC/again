import { CATEGORY_LABELS } from "@/lib/shelf";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Research papers on The Shelf — Vinayak Maheshwari";

export default function Image() {
  const label = CATEGORY_LABELS.papers;

  return renderShareCard({
    title: label,
    description:
      "Papers I'm reading and return to — rated honestly, with notes when something earned them.",
    label: "vinm.me / shelf / papers",
    meta: "The Shelf",
    artwork: "shelf",
  });
}

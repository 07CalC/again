import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "The Shelf — Vinayak Maheshwari";

export default function Image() {
  return renderShareCard({
    title: "The Shelf",
    description:
      "What I read, watch, play, and skim — books, anime, movies, research papers, games. Rated honestly, with notes when something moved me.",
    label: "vinm.me / shelf",
    meta: "books · movies · anime · papers · games",
    artwork: "shelf",
  });
}

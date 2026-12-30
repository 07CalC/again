import { getAllPostsDetailed } from "@/lib/posts";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Writing — Vinayak Maheshwari";

export default function Image() {
  const posts = getAllPostsDetailed();

  return renderShareCard({
    title: "Writing",
    description:
      "Long-form articles, technical notes, and experiments — databases, storage engines, the web, and whatever else I'm taking apart.",
    label: "vinm.me / writing",
    meta: `${posts.length} posts · learnings, logged`,
    artwork: "writing",
  });
}

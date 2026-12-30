import { projects } from "@/lib/projects";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Projects — Vinayak Maheshwari";

export default function Image() {
  return renderShareCard({
    title: "Projects",
    description:
      "A curated collection of things I've built: storage engines, self-hosted platforms, developer tools, and the occasional abandoned experiment.",
    label: "vinm.me / projects",
    meta: `${projects.length} projects · things i build and maintain`,
    artwork: "projects",
  });
}

import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Vinayak Maheshwari — CalC";

export default function OgImage() {
  return renderShareCard({
    title: "Vinayak Maheshwari",
    description:
      "Building storage engines, self-hosted platforms, and developer tools — comfortable at the systems layer, curious everywhere else.",
    label: "vinm.me",
    meta: "India · systems, storage & the web",
    artwork: "desk",
  });
}

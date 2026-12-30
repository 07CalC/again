import { nowData } from "@/lib/now";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Now — Vinayak Maheshwari";

export default function Image() {
  const updated = new Date(nowData.updatedAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return renderShareCard({
    title: "Now",
    description:
      "Building Fiber, a WebAssembly workflow engine in Rust, learning model inference, and digging into database internals.",
    label: "vinm.me / now",
    meta: `last updated ${updated}`,
    artwork: "now",
  });
}

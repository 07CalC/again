import { insideSeries } from "@/lib/inside";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Inside — How technologies and companies work";

export default function Image() {
  return renderShareCard({
    title: "Inside",
    description:
      "How technologies and companies work — deep dives into the protocols, systems, and decisions underneath.",
    label: "vinm.me / inside",
    meta: `${insideSeries.length} series · how things work`,
    artwork: "inside",
  });
}

import { insideCardSize, insideShareCard } from "./_share-card";

export const size = insideCardSize;
export const contentType = "image/png";
export const alt = "Inside: How technologies and companies work";

export default function Image() {
  return insideShareCard("How technologies and companies work", "vinm.me / inside");
}

"use client";

import { useState } from "react";
import type { PublicShelfItem } from "@/lib/shelf";
import PixelIcon from "./PixelIcon";

type Cover = Pick<PublicShelfItem, "title" | "creator" | "imageUrl" | "aspect">;

export default function ShelfCover({
  title,
  creator,
  imageUrl,
  aspect,
  large = false,
}: Cover & { large?: boolean }) {
  const [unavailable, setUnavailable] = useState<string | null>(null);
  const aspectRatio = aspect === "landscape" ? "3 / 2" : aspect === "square" ? "1" : "2 / 3";

  function checkCover(image: HTMLImageElement | null) {
    // A cached placeholder can finish loading before hydration.
    if (image?.complete && Math.max(image.naturalWidth, image.naturalHeight) <= 8) {
      setUnavailable(imageUrl);
    }
  }

  return (
    <div className="frame relative w-full" style={{ aspectRatio }}>
      {imageUrl && unavailable !== imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={checkCover}
          src={imageUrl}
          alt={title}
          loading={large ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setUnavailable(imageUrl)}
          onLoad={({ currentTarget }) => checkCover(currentTarget)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-center gap-3 border-l-4 border-l-accent bg-raised px-[10%]">
          <PixelIcon name="books" />
          <span
            className={`voice-display line-clamp-4 ${large ? "text-3xl" : "text-base sm:text-lg"}`}
          >
            {title}
          </span>
          {creator && (
            <span className="line-clamp-2 font-mono text-[11px] text-faint">{creator}</span>
          )}
        </div>
      )}
    </div>
  );
}

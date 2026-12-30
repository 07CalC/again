import Link from "next/link";
import { getListening } from "@/lib/spotify";
import PixelIcon from "./PixelIcon";

/**
 * Compact listening line for the home page. Streams in via Suspense;
 * renders nothing when Spotify is unavailable (it should never break a page).
 */
export default async function Listening() {
  const listening = await getListening();
  if (!listening) return null;

  const { track, isPlaying } = listening;
  const artists = track.artists.map((a) => a.name).join(", ");

  return (
    <div>
      <p className="voice-label flex items-center gap-2.5">
        <PixelIcon name="music" size={17} />
        On the record player
      </p>
      <Link
        href={track.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 flex items-center gap-3.5"
        title={isPlaying ? "Now playing on Spotify" : "Last played on Spotify"}
      >
        {track.album.images[0]?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.album.images[0].url}
            alt=""
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
            className="h-14 w-14 shrink-0 rounded-sm bg-line object-cover"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                isPlaying ? "bg-accent animate-pulse" : "bg-faint"
              }`}
            />
            <span className="font-mono text-xs text-faint">
              {isPlaying ? "Now playing" : "Last played"}
            </span>
          </span>
          <span className="mt-1 block truncate text-[15px] text-fg transition-colors group-hover:text-accent-ink">
            {track.name} <span className="text-faint">—</span>{" "}
            <span className="text-muted">{artists}</span>
          </span>
        </span>
      </Link>
    </div>
  );
}

export function ListeningSkeleton() {
  return (
    <div className="flex items-center gap-3.5 py-1" aria-hidden>
      <div className="h-11 w-11 shrink-0 bg-line" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-2.5 w-20 bg-line" />
        <div className="h-3 w-48 max-w-full bg-line" />
      </div>
    </div>
  );
}

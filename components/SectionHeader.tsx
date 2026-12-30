import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PixelIcon, { type PixelName } from "./PixelIcon";

export default function SectionHeader({
  icon,
  title,
  note,
  href,
  linkLabel,
}: {
  icon: PixelName;
  title: string;
  note?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <PixelIcon name={icon} size={24} />
        <h2 className="voice-display text-[1.55rem] sm:text-[1.8rem]">{title}</h2>
        {note && <span className="ml-1 hidden text-sm text-faint sm:block">{note}</span>}
      </div>
      {href && (
        <Link href={href} className="link-arrow font-mono text-xs sm:text-[13px]">
          {linkLabel}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

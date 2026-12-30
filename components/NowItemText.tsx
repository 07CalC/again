import Link from "next/link";
import type { NowItem } from "@/lib/now";

export default function NowItemText({ item }: { item: NowItem }) {
  if (typeof item === "string") return <span>{item}</span>;

  return (
    <span>
      <strong className="font-semibold text-fg">
        {item.href ? (
          <Link
            href={item.href}
            className="underline decoration-accent underline-offset-4 hover:text-accent-ink"
          >
            {item.title}
          </Link>
        ) : item.title}
      </strong>
      {" — "}{item.text}
    </span>
  );
}

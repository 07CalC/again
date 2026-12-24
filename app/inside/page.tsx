import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insideSeries } from "@/lib/inside";

const description = "Taking apart technologies and companies to see how they actually work.";

export const metadata: Metadata = {
  title: "Inside",
  description,
  alternates: { canonical: "/inside" },
  openGraph: { title: "Inside", description, url: "/inside" },
};

export default function InsidePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <header className="pb-12 pt-14 sm:pb-14 sm:pt-20">
        <p className="voice-label">/inside</p>
        <h1 className="voice-display mt-4 text-5xl text-fg sm:text-6xl">
          Inside<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
      </header>

      <div className="max-w-3xl">
        <div className="flex items-baseline gap-6">
          <h2 className="voice-label">Series</h2>
          <hr className="rule flex-1" />
        </div>
        <div className="mt-2 divide-y divide-line">
          {insideSeries.map((series) => (
            <section key={series.slug} className="py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="voice-display text-3xl text-fg">
                  <Link href={series.href} className="transition-colors hover:text-accent">
                    {series.title}
                  </Link>
                </h3>
                <span className="voice-meta shrink-0 text-faint">
                  {series.entries.length} {series.entries.length === 1 ? "part" : "parts"}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{series.description}</p>
              <Link href={series.entries[0].href} className="link-arrow mt-4 font-mono text-[13px]">
                <span>Start with: {series.entries[0].title}</span>
                <ArrowRight size={13} strokeWidth={1.75} />
              </Link>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

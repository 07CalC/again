import { Suspense } from "react";
import JsonLd from "@/components/JsonLd";
import SectionHeader from "@/components/SectionHeader";
import IndexHeader from "@/components/IndexHeader";
import NowItemText from "@/components/NowItemText";
import Listening, { ListeningSkeleton } from "@/components/Listening";
import Monkeytype from "@/components/Monkeytype";
import Heatmap, { HeatmapSkeleton } from "@/components/Heatmap";
import { nowData } from "@/lib/now";
import { absoluteUrl, pageMetadata, personId, websiteId } from "@/lib/seo";

export const dynamic = "force-dynamic";

const nowDescription =
  "Building Fiber, a WebAssembly workflow engine in Rust, learning model inference, and digging into database internals.";

export const metadata = pageMetadata({
  title: "Now",
  description: nowDescription,
  path: "/now",
  keywords: [
    "now",
    "Vinayak Maheshwari",
    "Fiber",
    "WebAssembly",
    "model inference",
    "database internals",
  ],
});

export default function NowPage() {
  const nowUrl = absoluteUrl("/now");

  return (
    <>
      <JsonLd
        data={{
          "@type": "WebPage",
          "@id": `${nowUrl}#webpage`,
          url: nowUrl,
          name: "Now — Vinayak Maheshwari",
          description: nowDescription,
          dateModified: new Date(nowData.updatedAt).toISOString(),
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          about: { "@id": personId },
          author: { "@id": personId },
        }}
      />
      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <IndexHeader section="now" title="What has my attention">
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {nowData.intro}
        </p>
        <p className="mt-4 font-mono text-xs text-faint">
          {nowData.location} · last updated{" "}
          {new Date(nowData.updatedAt).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </IndexHeader>

      <div className="grid gap-14 border-t border-line pt-10 lg:grid-cols-[1fr_290px] lg:gap-20">
        {/* main entries */}
        <div className="divide-y divide-line">
          {nowData.entries.map((entry) => (
            <section key={entry.label} className="py-8 first:pt-0">
              <h2 className="voice-display text-3xl text-fg">
                {entry.label}
                <span className="text-accent">.</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {entry.items.map((item) => (
                  <li
                    key={typeof item === "string" ? item : item.title}
                    className="flex items-baseline gap-4 text-[15.5px] leading-relaxed text-muted"
                  >
                    <span aria-hidden className="shrink-0 text-accent">
                      —
                    </span>
                    <NowItemText item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* right rail: listening + typing */}
        <aside className="flex flex-col gap-10 border-t border-line pt-10 lg:border-t-0 lg:pt-1">
          <Suspense fallback={<ListeningSkeleton />}>
            <Listening />
          </Suspense>
          <Suspense fallback={null}>
            <Monkeytype />
          </Suspense>
        </aside>
      </div>

      <div className="mt-6">
        <SectionHeader icon="graph" title="Commit history" note="the greyscale graph of attention" />
        <Suspense fallback={<HeatmapSkeleton />}>
          <Heatmap />
        </Suspense>
      </div>

      <footer className="mt-20 border-t border-line pt-12">
        <p className="voice-label">What I believe, roughly</p>
        <div className="mt-6 max-w-2xl space-y-4">
          {nowData.beliefs.map((belief) => (
            <p key={belief} className="voice-display text-2xl italic text-fg/85">
              {belief}
            </p>
          ))}
        </div>
        <p className="mt-12 max-w-xl text-sm leading-relaxed text-muted">
          This page is inspired by the{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet text-fg"
          >
            /now page movement
          </a>
          . If something here is stale, that&apos;s honest too.
        </p>
        </footer>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Hammer, Mail } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PixelIcon from "@/components/PixelIcon";
import SectionHeader from "@/components/SectionHeader";
import NowItemText from "@/components/NowItemText";
import ProjectRow from "@/components/ProjectRow";
import RecentWriting from "@/components/RecentWriting";
import Listening, { ListeningSkeleton } from "@/components/Listening";
import Monkeytype from "@/components/Monkeytype";
import Heatmap, { HeatmapSkeleton } from "@/components/Heatmap";
import ShelfTeaser, { ShelfTeaserSkeleton } from "@/components/ShelfTeaser";
import { featuredProjects } from "@/lib/projects";
import { getAllPostsDetailed } from "@/lib/posts";
import { nowData } from "@/lib/now";
import {
  absoluteUrl,
  pageMetadata,
  personId,
  siteAuthor,
  siteDescription,
  siteKeywords,
  siteName,
  siteSocialLinks,
  websiteId,
} from "@/lib/seo";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: siteName,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
  socialTitle: siteName,
  keywords: siteKeywords,
});

function Contacts() {
  return (
    <div className={styles.contacts}>
      <a href="https://github.com/07calc" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.8-.25.8-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.39.97.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.82 0c2.22-1.51 3.2-1.2 3.2-1.2.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.16c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
        github/07calc
      </a>
      <a href="mailto:hello@vinm.me">
        <Mail size={18} strokeWidth={1.9} />
        hello@vinm.me
      </a>
      <a href="https://x.com/not_calc" target="_blank" rel="noopener noreferrer" aria-label="X: @not_calc">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path
            fillRule="evenodd"
            d="M1 1h6.9l5.48 7.94L20.25 1h2.5l-8.24 9.55L23.13 23h-6.9l-5.88-8.51L3 23H.5l8.72-10.11L1 1Zm3.55 1.9 12.67 18.2h2.36L6.91 2.9Z"
          />
        </svg>
        @not_calc
      </a>
      <Link href="/now">
        what i&apos;m doing now
        <ArrowRight size={15} />
      </Link>
    </div>
  );
}

function Snapshot() {
  const latestPost = getAllPostsDetailed()[0];
  return (
    <section className={styles.snapshot} aria-label="Currently">
      <div>
        <SectionHeader
          icon="bolt"
          title="Currently"
          note="a live-ish snapshot"
          href="/now"
          linkLabel="full /now"
        />
        {nowData.entries.slice(0, 2).map((entry, index) => (
          <div className={styles.entry} key={entry.label}>
            <h3>
              {index === 0 ? <Hammer size={17} /> : <BookOpen size={17} />}
              {entry.label}
            </h3>
            <ul>
              {entry.items.slice(0, 2).map((item) => (
                <li key={typeof item === "string" ? item : item.title}>
                  <NowItemText item={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <aside className={styles.rail}>
        <Suspense fallback={<ListeningSkeleton />}>
          <Listening />
        </Suspense>
        {latestPost && (
          <div>
            <p className="voice-label flex items-center gap-2.5">
              <PixelIcon name="pen" size={16} />
              Latest writing
            </p>
            <Link
              href={`/writing/${latestPost.slug}`}
              className="group mt-3 flex items-center justify-between gap-2 font-display font-medium hover:text-accent-ink"
            >
              {latestPost.title}
              <ArrowUpRight size={17} className="shrink-0 text-faint group-hover:text-accent" />
            </Link>
            <p className="mt-1 font-mono text-xs text-faint">{latestPost.readingTime} min read</p>
          </div>
        )}
        <Suspense fallback={null}>
          <Monkeytype />
        </Suspense>
      </aside>
    </section>
  );
}

export default function Home() {
  const homeUrl = absoluteUrl("/");

  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Person",
              "@id": personId,
              name: siteAuthor,
              alternateName: ["CalC", "calc"],
              url: homeUrl,
              email: "hello@vinm.me",
              jobTitle: "Software Engineer",
              description: siteDescription,
              sameAs: siteSocialLinks,
            },
            {
              "@type": "WebSite",
              "@id": websiteId,
              url: homeUrl,
              name: siteName,
              description: siteDescription,
              inLanguage: "en",
              author: { "@id": personId },
              publisher: { "@id": personId },
            },
            {
              "@type": "ProfilePage",
              "@id": `${homeUrl}#webpage`,
              url: homeUrl,
              name: siteName,
              description: siteDescription,
              inLanguage: "en",
              isPartOf: { "@id": websiteId },
              about: { "@id": personId },
              mainEntity: { "@id": personId },
            },
          ],
        }}
      />
      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className={styles.intro}>
          <div>
            <p className={styles.location}>
              <PixelIcon name="pin" size={16} />
              India <span>·</span> 21 <span>·</span> M <span>·</span> Tired
            </p>
            <h1>
              Vinayak
              <br />
              Maheshwari<span>.</span>
            </h1>
            <p className={styles.bio}>
              I build things and take them apart to see how they work — storage engines, self-hosted
              platforms, developer tools. Comfortable at the systems layer, curious everywhere else.
            </p>
            <p className={`voice-display italic ${styles.quote}`}>
              Who am I without my silliness? A CalC.
            </p>
          </div>
          <div className={styles.desk}>
            <Image
              src="/desk.png"
              alt="A ginger cat asleep on a vintage computer beside a coffee mug, books and a plant"
              width={194}
              height={150}
              unoptimized
              preload
            />
          </div>
          <Contacts />
        </section>

        <Snapshot />
        <Suspense fallback={<HeatmapSkeleton className="mb-12" />}>
          <Heatmap className="mb-12" />
        </Suspense>

        <section className={styles.section} aria-label="Selected work">
          <SectionHeader
            icon="folder"
            title="Selected work"
            note="things i build and maintain"
            href="/projects"
            linkLabel="all projects"
          />
          <div className="mt-5 grid gap-x-16 divide-y divide-line md:grid-cols-2 md:[&>*:nth-last-child(2)]:border-0">
            {featuredProjects()
              .slice(0, 4)
              .map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
          </div>
        </section>

        <section className={styles.section} aria-label="Writing">
          <SectionHeader
            icon="pen"
            title="Writing"
            note="learnings, logged"
            href="/writing"
            linkLabel="all writing"
          />
          <div className="mt-9">
            <RecentWriting limit={3} />
          </div>
        </section>

        <section className={styles.section} aria-label="The shelf">
          <SectionHeader
            icon="books"
            title="The shelf"
            note="what i read, watch & play"
            href="/shelf"
            linkLabel="browse the shelf"
          />
          <Suspense fallback={<ShelfTeaserSkeleton />}>
            <ShelfTeaser />
          </Suspense>
        </section>
      </main>
    </>
  );
}

import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getAllPostsDetailed } from "@/lib/posts";
import { absoluteUrl, pageMetadata, personId, websiteId } from "@/lib/seo";
import IndexHeader from "@/components/IndexHeader";

const writingDescription =
  "Long-form articles, technical notes, and experiments — databases, storage engines, the web, and whatever else I'm taking apart.";

export const metadata = pageMetadata({
  title: "Writing",
  description: writingDescription,
  path: "/writing",
  keywords: [
    "writing",
    "Vinayak Maheshwari",
    "databases",
    "storage engines",
    "systems programming",
    "web development",
  ],
});

export default function WritingPage() {
  const posts = getAllPostsDetailed();
  const writingUrl = absoluteUrl("/writing");

  const years = Array.from(new Set(posts.map((p) => new Date(p.date).getFullYear())))
    .sort((a, b) => b - a);

  return (
    <>
      <JsonLd
        data={{
          "@type": "Blog",
          "@id": `${writingUrl}#blog`,
          url: writingUrl,
          name: "Writing — Vinayak Maheshwari",
          description: writingDescription,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          author: { "@id": personId },
          publisher: { "@id": personId },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            "@id": `${absoluteUrl(`/writing/${post.slug}`)}#article`,
            headline: post.title,
            description: post.description,
            url: absoluteUrl(`/writing/${post.slug}`),
            datePublished: post.date,
            author: { "@id": personId },
          })),
        }}
      />
      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <IndexHeader section="writing" title="Writing">
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Long-form articles, short notes, and experiments — mostly about how
          systems actually work underneath: databases, storage engines, the
          web, the occasional strong opinion.
        </p>
        <p className="mt-4 font-mono text-xs text-faint">
          {posts.length} posts ·{" "}
          <a href="/feed.xml" className="link-quiet">
            RSS
          </a>
        </p>
      </IndexHeader>

      <div>
        {years.map((year) => (
          <section key={year} className="grid border-t border-line-strong md:grid-cols-[9rem_1fr]">
            <h2 className="mt-6 font-mono text-sm font-medium text-faint md:mt-8">{year}</h2>
            <div className="divide-y divide-line">
              {posts
                .filter((p) => new Date(p.date).getFullYear() === year)
                .map((post) => (
                  <Link
                    key={post.slug}
                    href={`/writing/${post.slug}`}
                    className="group block py-5 sm:py-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="voice-display min-w-0 text-[1.4rem] text-fg transition-colors group-hover:text-accent-ink sm:text-[1.7rem]">
                        {post.title}
                      </h3>
                      <span className="voice-meta shrink-0 pt-1.5 text-faint">
                        {post.readingTime} min
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
                      {post.description}
                    </p>
                    <p className="mt-3 font-mono text-[11px] tracking-wide text-faint">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                      })}
                      {post.tags.length > 0 && (
                        <span className="ml-3">{post.tags.join(" · ").toLowerCase()}</span>
                      )}
                    </p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
        </div>
      </main>
    </>
  );
}

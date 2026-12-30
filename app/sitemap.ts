import type { MetadataRoute } from "next";
import { insideSeries } from "@/lib/inside";
import { getAllPostsDetailed } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { SHELF_CATEGORIES, listPublishedShelfItems } from "@/lib/shelf";

const base = "https://vinm.me";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/inside`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/shelf`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/now`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getAllPostsDetailed().map((post) => ({
    url: `${base}/writing/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => p.detail)
    .map((p) => ({
      url: `${base}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const insideRoutes: MetadataRoute.Sitemap = insideSeries.flatMap((series) => [
    {
      url: `${base}${series.href}`,
      lastModified: new Date(
        series.entries.reduce(
          (latest, entry) => (entry.date > latest ? entry.date : latest),
          series.entries[0]?.date ?? "1970-01-01",
        ),
      ),
    },
    ...series.entries.map((entry) => ({
      url: `${base}${entry.href}`,
      lastModified: new Date(entry.date),
    })),
  ]);

  const shelfCategoryRoutes: MetadataRoute.Sitemap = SHELF_CATEGORIES.map((category) => ({
    url: `${base}/shelf/${category}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  let shelfItemRoutes: MetadataRoute.Sitemap = [];
  try {
    const items = await listPublishedShelfItems();
    shelfItemRoutes = items.map((item) => ({
      url: `${base}/shelf/${item.slug}`,
      lastModified: new Date(item.completedAt ?? item.addedAt),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch (error) {
    // Shelf data lives in D1; if it is unavailable keep the rest of the sitemap valid.
    console.error("sitemap: failed to load shelf items", error);
  }

  return [
    ...staticRoutes,
    ...postRoutes,
    ...insideRoutes,
    ...projectRoutes,
    ...shelfCategoryRoutes,
    ...shelfItemRoutes,
  ];
}

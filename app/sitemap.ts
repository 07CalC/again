import type { MetadataRoute } from "next";
import { insideSeries } from "@/lib/inside";
import { getAllPostsDetailed } from "@/lib/posts";
import { projects } from "@/lib/projects";

const base = "https://vinm.me";

export default function sitemap(): MetadataRoute.Sitemap {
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
    { url: `${base}${series.href}` },
    ...series.entries.map((entry) => ({
      url: `${base}${entry.href}`,
      lastModified: new Date(entry.date),
    })),
  ]);

  return [...staticRoutes, ...postRoutes, ...insideRoutes, ...projectRoutes];
}

import { notFound } from "next/navigation";
import { getAllPostsDetailed, getPostBySlug } from "@/lib/posts";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Article — Vinayak Maheshwari";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostsDetailed().map((post) => ({ slug: post.slug }));
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const date = new Date(post.meta.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return renderShareCard({
    title: post.meta.title,
    description: post.meta.description,
    label: "vinm.me / writing",
    meta: `${date} · ${post.meta.readingTime} min read`,
    artwork: "writing",
  });
}

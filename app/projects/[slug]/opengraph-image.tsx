import { notFound } from "next/navigation";
import { getProjectBySlug, projects, STATUS_META } from "@/lib/projects";
import { ogContentType, ogSize, renderShareCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Project — Vinayak Maheshwari";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => project.detail).map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.detail) notFound();

  const period = project.year.trimEnd().endsWith("—")
    ? `${project.year.trimEnd()} present`
    : project.year;

  return renderShareCard({
    title: project.title,
    description: project.description,
    label: "vinm.me / projects",
    meta: `${STATUS_META[project.status].label} · ${period}`,
    artwork: "projects",
  });
}

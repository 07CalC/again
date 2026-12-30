import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STATUS_META, type Project } from "@/lib/projects";

export default function ProjectRow({
  project,
  withDescription = false,
}: {
  project: Project;
  withDescription?: boolean;
}) {
  const meta = STATUS_META[project.status];
  const external = project.detail ? undefined : project.github ?? project.demo;

  return (
    <Link
      href={external ?? `/projects/${project.slug}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-6 sm:py-7 ${
        withDescription ? "sm:grid-cols-[8rem_minmax(0,1fr)_auto]" : ""
      }`}
    >
      {/* meta column */}
      <div className={`col-span-2 mb-2 flex items-baseline gap-4 ${withDescription ? "sm:col-span-1 sm:flex-col sm:gap-1" : ""}`}>
        <span className="voice-meta">{project.year}</span>
        <span
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-faint"
          title={meta.hint}
        >
          <span className={`size-1.5 ${project.status === "building" ? "bg-accent" : "bg-faint"}`} />
          {meta.label}
        </span>
      </div>

      {/* title column */}
      <div className="min-w-0">
        <h3 className="voice-display text-2xl text-fg transition-colors group-hover:text-accent sm:text-[1.75rem]">
          {project.title}
        </h3>
        <p className="mt-1 text-[15px] text-muted">{project.tagline}</p>
        {withDescription && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        )}
        <p className="mt-2.5 font-mono text-[11px] tracking-wide text-faint">
          {project.stack.join(" · ")}
        </p>
      </div>

      {/* arrow column */}
      <div className="pt-1 text-faint transition-colors group-hover:text-accent">
        <ArrowUpRight
          size={17}
          strokeWidth={1.75}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}

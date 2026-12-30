interface Contribution {
  date: string;
  count: number;
  level: number;
}

const levelColors = [
  "bg-line",
  "opacity-25 bg-fg",
  "opacity-45 bg-fg",
  "opacity-65 bg-fg",
  "opacity-90 bg-fg",
];

function getMonthLabels(weeks: Contribution[][]) {
  return weeks.map((week, i) => {
    const day = week[0];
    if (!day?.date) return "";
    const date = new Date(day.date);
    const prev = weeks[i - 1]?.[0];
    if (prev && new Date(prev.date).getMonth() === date.getMonth()) return "";
    return date.toLocaleString("en-US", { month: "short" });
  });
}

export function HeatmapSkeleton({
  className = "mt-16",
}: {
  className?: string;
}) {
  return (
    <section
      aria-hidden
      className={`${className} animate-pulse`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="h-3 w-32 rounded-[2px] bg-line" />
        <div className="h-3 w-24 rounded-[2px] bg-line" />
      </div>
      <div className="no-scrollbar mt-5 overflow-x-auto">
        <div className="min-w-fit">
          <div className="mb-1.5 flex gap-[3px]">
            {Array.from({ length: 53 }).map((_, i) => (
              <div key={i} className="h-3 w-3" />
            ))}
          </div>
          <div className="flex gap-[3px]">
            {Array.from({ length: 53 }).map((_, week) => (
              <div key={week} className="flex min-w-3 flex-1 flex-col gap-[3px]">
                {Array.from({ length: 7 }).map((_, day) => (
                  <div
                    key={day}
                    className="aspect-square w-full rounded-[2px] bg-line"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function Heatmap({
  className = "mt-16",
}: {
  className?: string;
}) {
  const weeks: Contribution[][] = [];

  try {
    const res = await fetch(
      "https://github-contributions-api.jogruber.de/v4/07calc?y=last",
      {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
        // Cache the upstream request at Cloudflare's edge for one hour per colo.
        cf: { cacheEverything: true, cacheTtl: 3600 },
      } as RequestInit & {
        cf: { cacheEverything: boolean; cacheTtl: number };
      }
    );
    const data: { contributions: Contribution[] } = await res.json();
    const contributions = data.contributions;

    for (let i = 0; i < contributions.length; i += 7) {
      weeks.push(contributions.slice(i, i + 7));
    }
  } catch {
    return null;
  }

  const monthLabels = getMonthLabels(weeks);
  const total = weeks.flat().reduce((sum, day) => sum + day.count, 0);

  return (
    <section aria-label="GitHub contributions" className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="voice-label">github · last 12 months</p>
        <p className="voice-meta text-faint">{total.toLocaleString()} contributions</p>
      </div>
      <div className="no-scrollbar mt-5 overflow-x-auto">
        <div className="min-w-fit">
          <div className="mb-1.5 flex gap-[3px]">
            {monthLabels.map((label, i) => (
              <div
                key={i}
                className="min-w-3 flex-1 font-mono text-[10px] text-faint"
              >
                {label}
              </div>
            ))}
          </div>
          <div className="flex gap-[3px]">
            {weeks.map((week, i) => (
              <div key={i} className="flex min-w-3 flex-1 flex-col gap-[3px]">
                {Array.from({ length: 7 }).map((_, j) => {
                  const day = week[j];
                  return (
                    <div
                      key={j}
                      title={
                        day
                          ? `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${new Date(day.date).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}`
                          : undefined
                      }
                      className={`aspect-square w-full rounded-[2px] ${
                        day ? levelColors[day.level] : "bg-transparent"
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

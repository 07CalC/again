/**
 * "Now" — what I'm currently working on, learning, and exploring.
 *
 * This is the file to edit when life changes. Items can include a linked title;
 * `updatedAt` is shown publicly so readers know how stale this is.
 */

export type NowItem = string | { title: string; text: string; href?: string };

export type NowEntry = {
  label: string;
  items: NowItem[];
};

export const nowData = {
  updatedAt: "2026-12-31",

  location: "Prayagraj, India",

  intro:
    "Ask me what I’m building and I’ll tell you about WebAssembly. Give me five minutes and I’ll be talking about SQLite again.",

  entries: [
    {
      label: "Building",
      items: [
        {
          title: "Fiber",
          href: "/projects/fiber",
          text: "a workflow engine I’m writing in Rust. It runs WebAssembly components in response to HTTP requests, cron schedules, queued jobs, and events.",
        },
      ],
    },
    {
      label: "Learning",
      items: [
        {
          title: "Model inference",
          text: "following a prompt through a language model, from the first forward pass to the next token.",
        },
        {
          title: "Database internals",
          text: "as always. I’m tracing a write from the log to a page on disk, then asking what survives a crash.",
        },
      ],
    },
    {
      label: "Reading",
      items: [
        "Designing Data-Intensive Applications — Kleppmann",
        "Research papers on LSM-tree compaction strategies",
      ],
    },
    {
      label: "Exploring",
      items: [
        "What happens if a Fiber worker finishes its job and dies just before it tells the queue?",
        "How much of the work from the previous token can a model reuse, and how much memory does that cost?",
      ],
    },
  ] satisfies NowEntry[],

  /** One-line answers to the implied "why?" of each interest. */
  beliefs: [
    "Systems are best understood by building them twice: once badly, once properly.",
    "Open source is the default — if it runs on my machine, it can run on yours.",
    "Tools should be boring. Infrastructure should be invisible. Interfaces should be fast.",
  ],
} as const;

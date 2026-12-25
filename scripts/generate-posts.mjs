/**
 * generate-posts.mjs
 *
 * Reads MDX from content/blog/ and content/inside/<series>/, parses
 * frontmatter, and writes JSON manifests to lib/generated/.
 *
 * Run before `next build` so the data is available at build time without
 * needing Node `fs` at runtime (which doesn't exist on Cloudflare Workers).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BLOG_DIR = path.join(ROOT, "content", "blog");
const INSIDE_DIR = path.join(ROOT, "content", "inside");
const OUT_DIR = path.join(ROOT, "lib", "generated");

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const yaml = match[1];
  const content = match[2];
  const data = {};

  for (const line of yaml.split("\n")) {
    const kv = line.match(/^(\w+):\s*(.+)$/);
    if (!kv) continue;

    let value = kv[2].trim();

    if (value.startsWith("[")) {
      try {
        value = JSON.parse(value.replace(/'/g, '"'));
      } catch {
      }
    }

    if (typeof value === "string" && value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    if (typeof value === "string" && value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1);
    }

    data[kv[1]] = value;
  }

  return { data, content };
}


function readDirectory(directory) {
  return fs.existsSync(directory) ? fs.readdirSync(directory, { withFileTypes: true }) : [];
}

function readPosts(directory) {
  return readDirectory(directory)
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map(({ name }) => {
      const raw = fs.readFileSync(path.join(directory, name), "utf-8");
      const { data, content } = parseFrontmatter(raw);

      return {
        slug: name.replace(/\.mdx$/, ""),
        title: data.title || name,
        seoTitle: data.seoTitle || undefined,
        date: data.date || "",
        description: data.description || "",
        tags: data.tags || [],
        image: data.image || undefined,
        ...(data.prev ? { prev: data.prev } : {}),
        ...(data.next ? { next: data.next } : {}),
        content,
      };
    });
}

const posts = readPosts(BLOG_DIR);
posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const inside = readDirectory(INSIDE_DIR)
  .filter((entry) => entry.isDirectory())
  .sort((a, b) => a.name.localeCompare(b.name, "en"))
  .flatMap(({ name }) =>
    readPosts(path.join(INSIDE_DIR, name))
      .sort((a, b) => a.slug.localeCompare(b.slug, "en", { numeric: true }))
      .map((post) => ({ ...post, series: name }))
  );

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "posts.json"), JSON.stringify(posts, null, 2), "utf-8");
fs.writeFileSync(path.join(OUT_DIR, "inside.json"), JSON.stringify(inside, null, 2), "utf-8");
console.log(`[generate-posts] wrote ${posts.length} writing posts and ${inside.length} inside posts`);

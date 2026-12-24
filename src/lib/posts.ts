import fs from "node:fs";
import path from "node:path";

export type Post = { slug: string; title: string; date: string; category: string; body: string[]; image?: string; link?: string; linkLabel?: string };

const DIR = path.join(process.cwd(), "content", "news");

/** Studio posts: one Markdown file per post in content/news. `draft: true` hides a post. */
export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .flatMap((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
      const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      if (!m) return [];
      const meta: Record<string, string> = {};
      for (const line of m[1].split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      }
      if (meta.draft === "true" || !meta.title || Number.isNaN(Date.parse(meta.date))) return [];
      return [{
        slug: file.replace(/\.md$/, ""),
        title: meta.title,
        date: meta.date,
        category: meta.category || "Announcement",
        // Cover must be a file in /public, e.g. /news/cover.webp
        image: meta.image?.startsWith("/") ? meta.image : undefined,
        link: meta.link || undefined,
        linkLabel: meta.linkLabel || undefined,
        body: m[2].split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
      }];
    })
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

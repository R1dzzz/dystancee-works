/** Industry news: headlines and links only, never article text or images. */
export const FEEDS = [
  { source: "Godot Engine", url: "https://godotengine.org/rss.xml" },
  { source: "Defold", url: "https://defold.com/feed.xml" },
  { source: "Bevy", url: "https://bevy.org/atom.xml", only: "/news/" },
];

// `only` keeps links containing that path, for feeds that also list non-news pages.
export const REFRESH_SECONDS = 3600;
const PER_SOURCE = 5;

export type Headline = { source: string; title: string; url: string; date: string };

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e: string) => {
      if (e[0] !== "#") return ENTITIES[e.toLowerCase()] ?? all;
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1));
      return n <= 0x10ffff ? String.fromCodePoint(n) : all;
    })
    .trim();
}

/** Minimal RSS 2.0 / Atom reader. */
export function parseFeed(xml: string, source: string, only = ""): Headline[] {
  const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) ?? [];
  return blocks
    .flatMap((block) => {
      // Article bodies can contain tags of their own, so drop them before reading fields.
      const b = block.replace(/<(description|summary|content|content:encoded)[\s>][\s\S]*?<\/\1>/g, "");
      const tag = (name: string) => b.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1];
      const atomLink = (b.match(/<link\b[^>]*>/g) ?? [])
        .find((l) => !/rel=["'](?!alternate)/.test(l))
        ?.match(/href=["']([^"']+)["']/)?.[1];
      const title = decode(tag("title") ?? "");
      const url = decode(tag("link") || atomLink || "");
      const time = Date.parse(decode(tag("pubDate") ?? tag("published") ?? tag("updated") ?? ""));
      if (!title || !/^https:\/\//.test(url) || !url.includes(only) || Number.isNaN(time)) return [];
      return [{ source, title, url, date: new Date(time).toISOString() }];
    })
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, PER_SOURCE);
}

export async function getHeadlines(): Promise<Headline[]> {
  const results = await Promise.all(
    FEEDS.map(async ({ source, url, only }) => {
      try {
        const res = await fetch(url, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(8000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return parseFeed(await res.text(), source, only);
      } catch (err) {
        console.warn(`Feed failed: ${source}`, err);
        return [];
      }
    })
  );
  return results.flat().sort((a, b) => b.date.localeCompare(a.date));
}

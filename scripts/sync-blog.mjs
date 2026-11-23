// Builds src/data/blog.generated.json = the posts that are live today (one new post goes live per day).
// Sources: Supabase (public read; row level security already hides future posts) merged with scripts/blog-local.json,
// keeping whichever copy of each post was updated last. Future-dated posts are never written into the bundle.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("src/data/blog.generated.json");
const url = process.env.VITE_SUPABASE_URL || "https://zyuxtdyswnygtoljlbmt.supabase.co";
const key = process.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_PJY5AGjWsVa0y2XAKWHzCQ_q6sIJphy";
const now = new Date().toISOString();

const readJson = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return [];
  }
};

let rows = [];
try {
  const r = await fetch(`${url}/rest/v1/blog_posts?select=*&published=eq.true&published_at=lte.${encodeURIComponent(now)}&order=published_at.desc`, { headers: { apikey: key } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  rows = await r.json();
} catch (e) {
  console.warn(`blog: Supabase unavailable (${e.message}), using local archive only`);
}

const bySlug = new Map(rows.map((p) => [p.slug, p]));
for (const l of readJson(path.resolve("scripts/blog-local.json"))) {
  const r = bySlug.get(l.slug);
  if (!r || String(l.updated_at) > String(r.updated_at)) bySlug.set(l.slug, l);
}
const live = [...bySlug.values()].filter((p) => p.published && p.published_at <= now).sort((a, b) => (a.published_at < b.published_at ? 1 : -1));
if (live.length === 0) throw new Error("blog: no live posts, refusing to write an empty snapshot");
fs.writeFileSync(out, JSON.stringify(live));
console.log(`blog: ${live.length} live posts (${bySlug.size - live.length} scheduled, hidden until their date)`);

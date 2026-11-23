import { useEffect, useState } from "react";
import snapshot from "@/data/blog.generated.json";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  image: { src: string; alt: string } | null;
};
export type BlogPost = {
  slug: string;
  position: number;
  title: string;
  seo_title: string;
  meta_description: string;
  excerpt: string;
  category: string;
  tags: string[];
  cover_image: string;
  images: string[];
  body: BlogSection[];
  sources: { label: string; url: string }[];
  video_id: string;
  video_title: string;
  reading_minutes: number;
  published: boolean;
  published_at: string;
  updated_at: string;
};

// Public, read-only access (row level security only exposes published posts). Same project as the giveaway entries.
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "https://zyuxtdyswnygtoljlbmt.supabase.co";
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || "sb_publishable_PJY5AGjWsVa0y2XAKWHzCQ_q6sIJphy";

const byDate = (a: BlogPost, b: BlogPost) => (a.published_at < b.published_at ? 1 : a.published_at > b.published_at ? -1 : b.position - a.position);

/** Build-time snapshot (also what search engines see in the prerendered HTML). Newest first. */
// One post goes live per day: anything dated in the future stays hidden (the bundle only ever contains live posts).
const isLive = (p: BlogPost) => p.published && p.published_at <= new Date().toISOString();
export const SNAPSHOT: BlogPost[] = (snapshot as BlogPost[]).filter(isLive).sort(byDate);

let live: BlogPost[] | null = null;
let inflight: Promise<BlogPost[]> | null = null;

function fetchLive(): Promise<BlogPost[]> {
  if (live) return Promise.resolve(live);
  inflight ??= fetch(`${SUPABASE_URL}/rest/v1/blog_posts?select=*&published=eq.true&order=published_at.desc`, {
    headers: { apikey: SUPABASE_KEY },
  })
    .then((r) => (r.ok ? (r.json() as Promise<BlogPost[]>) : Promise.reject(new Error(String(r.status)))))
    .then((rows) => {
      // Keep whichever copy of a post was updated last, so an older database row never replaces newer bundled content.
      const bySlug = new Map(rows.map((r) => [r.slug, r]));
      for (const l of SNAPSHOT) {
        const r = bySlug.get(l.slug);
        if (!r || l.updated_at > r.updated_at) bySlug.set(l.slug, l);
      }
      return (live = [...bySlug.values()].filter(isLive).sort(byDate));
    })
    .finally(() => (inflight = null));
  return inflight;
}

/** Posts newest first. Starts from the snapshot and swaps in the live Supabase rows when they arrive. */
export function useBlogPosts(): BlogPost[] {
  const [posts, setPosts] = useState<BlogPost[]>(live ?? SNAPSHOT);
  useEffect(() => {
    let off = false;
    fetchLive()
      .then((rows) => !off && rows.length && setPosts(rows))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return posts;
}

export const postUrl = (slug: string) => `/blog/${slug}`;
export const absImg = (siteUrl: string, p: string) => (p.startsWith("http") ? p : siteUrl + p);

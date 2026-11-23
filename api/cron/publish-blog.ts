// Vercel Cron target (see vercel.json), runs just after midnight UTC when the next blog post goes live.
// The site is prerendered at build time, so a new post needs a fresh deploy: this triggers one through a Vercel Deploy Hook.
// Set BLOG_DEPLOY_HOOK_URL in Vercel (Project Settings > Git > Deploy Hooks). Vercel sends "Authorization: Bearer $CRON_SECRET".
import { noStore, type Req, type Res } from "../_lib.js";
import crypto from "node:crypto";

export default async function handler(req: Req, res: Res) {
  noStore(res);
  const secret = process.env.CRON_SECRET || "";
  const got = String(req.headers.authorization || "");
  const want = `Bearer ${secret}`;
  if (!secret || got.length !== want.length || !crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want))) return res.status(401).json({ error: "unauthorized" });
  const hook = process.env.BLOG_DEPLOY_HOOK_URL;
  if (!hook) return res.status(200).json({ skipped: "BLOG_DEPLOY_HOOK_URL is not set" });
  try {
    const r = await fetch(hook, { method: "POST" });
    return res.status(r.ok ? 200 : 502).json({ triggered: r.ok, status: r.status });
  } catch (err) {
    console.error("publish-blog cron error", (err as Error).message);
    return res.status(500).json({ error: "server" });
  }
}

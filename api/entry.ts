// Records one entry per (email, resource) for a verified subscriber. Name and email come from their Google sign-in cookie.
import { noStore, parseCookies, recordEntry, sameOrigin, verify, type Req, type Res } from "./_lib.js";

const hits = new Map<string, { n: number; t: number }>();
const limited = (ip: string) => {
  const t = Date.now();
  const h = hits.get(ip);
  if (!h || t - h.t > 60_000) return hits.set(ip, { n: 1, t }), false;
  return ++h.n > 30;
};
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max) : "");

export default async function handler(req: Req, res: Res) {
  noStore(res);
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!sameOrigin(req)) return res.status(403).json({ error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "rate" });
  try {
    const s = verify<{ e?: string; n?: string }>(parseCookies(req).kl_sub);
    if (!s || !s.e) return res.status(401).json({ error: "not_verified" });
    const b = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    const resource = clean(b.resource, 120);
    if (!resource) return res.status(400).json({ error: "invalid" });
    const r = await recordEntry(s.e, s.n || s.e, resource, clean(b.title, 160));
    return r ? res.status(200).json(r) : res.status(502).json({ error: "storage" });
  } catch {
    return res.status(500).json({ error: "server" });
  }
}

// Records one entry per (email, resource). Requires a verified-subscriber cookie. No Klarus account needed.
import { newEntryId, noStore, parseCookies, sameOrigin, sb, verify, type Req, type Res } from "./_lib.js";

const hits = new Map<string, { n: number; t: number }>();
const limited = (ip: string) => {
  const t = Date.now();
  const h = hits.get(ip);
  if (!h || t - h.t > 60_000) return hits.set(ip, { n: 1, t }), false;
  return ++h.n > 20;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max) : "");

export default async function handler(req: Req, res: Res) {
  noStore(res);
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!sameOrigin(req)) return res.status(403).json({ error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "rate" });

  try {
    if (!verify(parseCookies(req).kl_sub)) return res.status(401).json({ error: "not_verified" });
    const b = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    if (b.website) return res.status(200).json({ entryId: "KL-OK" }); // honeypot: bots fill hidden fields
    const name = clean(b.name, 80);
    const email = clean(b.email, 160).toLowerCase();
    const resource = clean(b.resource, 120);
    const title = clean(b.title, 160);
    if (!name || !resource || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ error: "invalid" });

    const entryId = newEntryId();
    const ins = await sb("giveaway_entries", {
      method: "POST",
      prefer: "return=representation",
      body: { entry_id: entryId, email, name, resource, resource_title: title || null },
    });
    if (ins.ok) return res.status(200).json({ entryId, duplicate: false });
    if (ins.status === 409) {
      // Already entered for this resource: return the original entry instead of creating another
      const ex = await sb(`giveaway_entries?select=entry_id&email=eq.${encodeURIComponent(email)}&resource=eq.${encodeURIComponent(resource)}&limit=1`);
      const id = Array.isArray(ex.json) && (ex.json[0] as { entry_id?: string })?.entry_id;
      return res.status(200).json({ entryId: id || entryId, duplicate: true });
    }
    return res.status(502).json({ error: "storage" });
  } catch {
    return res.status(500).json({ error: "server" });
  }
}

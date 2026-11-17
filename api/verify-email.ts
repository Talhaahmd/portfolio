// Email unlock: the visitor says they subscribed and enters their email. We store the entry, start a 30-day unlock cookie
// and send the onboarding email once. (Interim flow while Google OAuth verification is pending.)
import { SUB_TTL, cookie, noStore, now, randomId, recordEntry, sameOrigin, sign, type Req, type Res } from "./_lib.js";
import { sendWelcomeOnce } from "./_mail.js";

const EMAIL_RE = /^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;
const hits = new Map<string, { n: number; t: number }>();
const limited = (ip: string) => {
  const t = Date.now();
  const h = hits.get(ip);
  if (!h || t - h.t > 60_000) return hits.set(ip, { n: 1, t }), false;
  return ++h.n > 8;
};
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max) : "");

export default async function handler(req: Req, res: Res) {
  noStore(res);
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!sameOrigin(req)) return res.status(403).json({ error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "rate" });
  try {
    const b = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    if (clean(b.website, 50)) return res.status(200).json({ ok: true }); // honeypot: pretend success
    const email = clean(b.email, 254).toLowerCase();
    if (!email || email.length > 254 || email.includes("..") || !EMAIL_RE.test(email)) return res.status(400).json({ error: "invalid_email" });
    const resource = clean(b.resource, 120);
    const title = clean(b.title, 160);
    const name = email.split("@")[0].slice(0, 80);

    let entryId = "";
    if (resource) {
      const r = await recordEntry(email, name, resource, title);
      if (!r) return res.status(502).json({ error: "storage" });
      entryId = r.entryId;
    }
    res.setHeader("Set-Cookie", cookie("kl_sub", sign({ s: randomId(12), e: email, n: name, exp: now() + SUB_TTL }), SUB_TTL));
    // Onboarding email (once per address); never blocks the unlock if mail fails
    await sendWelcomeOnce(email, name, resource ? { id: entryId, title: title || resource } : undefined);
    return res.status(200).json({ ok: true, entryId });
  } catch {
    return res.status(500).json({ error: "server" });
  }
}

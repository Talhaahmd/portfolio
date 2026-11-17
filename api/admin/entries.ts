// Admin only (Google sign-in as ADMIN_EMAIL). GET lists entries (or CSV), DELETE removes one.
import { noStore, parseCookies, sameOrigin, sb, verify, type Req, type Res } from "../_lib.js";

const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralize spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export default async function handler(req: Req, res: Res) {
  noStore(res);
  try {
    if (!verify(parseCookies(req).kl_admin)) return res.status(401).json({ error: "unauthorized" });
    const q = req.query || {};
    if (req.method === "DELETE") {
      if (!sameOrigin(req)) return res.status(403).json({ error: "origin" });
      const id = String(Array.isArray(q.id) ? q.id[0] : q.id || "");
      if (!/^KL-[A-Z0-9]+$/.test(id)) return res.status(400).json({ error: "invalid" });
      const r = await sb(`giveaway_entries?entry_id=eq.${id}`, { method: "DELETE" });
      return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
    }
    if (req.method !== "GET") return res.status(405).json({ error: "method" });
    const r = await sb("giveaway_entries?select=entry_id,name,email,resource,resource_title,created_at&order=created_at.desc&limit=5000");
    if (!r.ok) return res.status(502).json({ error: "storage" });
    const rows = r.json as Record<string, string>[];
    if (q.format === "csv") {
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="klarus-entries.csv"');
      const head = "entry_id,name,email,resource,resource_title,created_at";
      return res.send([head, ...rows.map((x) => [x.entry_id, x.name, x.email, x.resource, x.resource_title, x.created_at].map(csvCell).join(","))].join("\n"));
    }
    return res.status(200).json({ entries: rows });
  } catch {
    return res.status(500).json({ error: "server" });
  }
}

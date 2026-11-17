// Admin: mailbox status + subscriber counts (GET), send a test email / run announcements now (POST).
import { ADMIN_EMAIL, noStore, parseCookies, sameOrigin, sb, verify, type Req, type Res } from "../_lib.js";
import { mailStatus, sendGraphMail } from "../_graph.js";
import { runAnnouncements } from "../_announce.js";
import { unsubscribeUrl } from "../_mail.js";
import { WELCOME_SUBJECT, welcomeHtml } from "../_welcome.js";

export default async function handler(req: Req, res: Res) {
  noStore(res);
  try {
    if (!verify(parseCookies(req).kl_admin)) return res.status(401).json({ error: "unauthorized" });
    if (req.method === "GET") {
      const st = await mailStatus();
      const all = await sb("email_subscribers?select=unsubscribed_at");
      const rows = Array.isArray(all.json) ? (all.json as { unsubscribed_at: string | null }[]) : [];
      return res.status(200).json({ ...st, subscribers: { active: rows.filter((r) => !r.unsubscribed_at).length, unsubscribed: rows.filter((r) => r.unsubscribed_at).length } });
    }
    if (req.method !== "POST" || !sameOrigin(req)) return res.status(403).json({ error: "forbidden" });
    const b = (req.body && typeof req.body === "object" ? req.body : {}) as { action?: string };
    if (!(await mailStatus()).connected) return res.status(400).json({ error: "not_connected" });
    if (b.action === "test") {
      await sendGraphMail({ to: ADMIN_EMAIL, subject: `[Test] ${WELCOME_SUBJECT}`, html: welcomeHtml(unsubscribeUrl(ADMIN_EMAIL), { id: "KL-TEST000000", title: "Test resource" }), unsubscribeUrl: unsubscribeUrl(ADMIN_EMAIL) });
      return res.status(200).json({ ok: true, to: ADMIN_EMAIL });
    }
    if (b.action === "announce") return res.status(200).json(await runAnnouncements());
    return res.status(400).json({ error: "invalid" });
  } catch (err) {
    console.error("admin mail error", (err as Error).message);
    return res.status(500).json({ error: "server", detail: (err as Error).message.slice(0, 120) });
  }
}

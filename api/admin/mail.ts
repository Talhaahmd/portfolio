// Admin: mailbox status + subscriber counts (GET), send a test email / run announcements now (POST).
import { ADMIN_EMAIL, noStore, parseCookies, sameOrigin, sb, verify, type Req, type Res } from "../_lib.js";
import { mailStatus, sendGraphMail } from "../_graph.js";
import { announcementHtml, fetchLatestVideos, runAnnouncements } from "../_announce.js";
import { unsubscribeUrl } from "../_mail.js";
import { activeSubscribers, campaignHtml, cancelCampaign, listCampaigns, listPages, runCampaigns, startCampaign } from "../_campaign.js";
import { pickThumb } from "../_announce.js";
import { RESOURCE_PAGES } from "../_resourcePages.js";
import { WELCOME_SUBJECT, welcomeHtml } from "../_welcome.js";

export default async function handler(req: Req, res: Res) {
  noStore(res);
  try {
    if (!verify(parseCookies(req).kl_admin)) return res.status(401).json({ error: "unauthorized" });
    if (req.method === "GET") {
      const st = await mailStatus();
      const all = await sb("email_subscribers?select=unsubscribed_at");
      const rows = Array.isArray(all.json) ? (all.json as { unsubscribed_at: string | null }[]) : [];
      const ann = await sb("announced_videos?select=video_id&baseline=eq.false");
      const announced = Array.isArray(ann.json) ? (ann.json as { video_id: string }[]).map((x) => x.video_id) : [];
      return res.status(200).json({ ...st, pages: listPages().map((p) => ({ ...p, autoAnnounced: announced.includes(p.videoId) })), campaigns: await listCampaigns(), subscribers: { active: rows.filter((r) => !r.unsubscribed_at).length, unsubscribed: rows.filter((r) => r.unsubscribed_at).length } });
    }
    if (req.method !== "POST" || !sameOrigin(req)) return res.status(403).json({ error: "forbidden" });
    const b = (req.body && typeof req.body === "object" ? req.body : {}) as { action?: string; slug?: string; id?: string };
    if (!(await mailStatus()).connected) return res.status(400).json({ error: "not_connected" });
    if (b.action === "test") {
      await sendGraphMail({ to: ADMIN_EMAIL, subject: `[Test] ${WELCOME_SUBJECT}`, html: welcomeHtml(unsubscribeUrl(ADMIN_EMAIL)), unsubscribeUrl: unsubscribeUrl(ADMIN_EMAIL) });
      return res.status(200).json({ ok: true, to: ADMIN_EMAIL });
    }
    if (b.action === "test-video") {
      // Sends the new-video email for the channel's latest video to the admin only
      const v = (await fetchLatestVideos())[0];
      if (!v) return res.status(502).json({ error: "feed_empty" });
      const unsub = unsubscribeUrl(ADMIN_EMAIL);
      await sendGraphMail({ to: ADMIN_EMAIL, subject: `[Test] New video: ${v.title}`, html: announcementHtml(v, unsub, `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`), unsubscribeUrl: unsub });
      return res.status(200).json({ ok: true, to: ADMIN_EMAIL });
    }
    // ---- Send New Video email (page picker, then repeats after 24 hours and 3 more days) ----
    if (b.action === "campaign-start") {
      const r = await startCampaign(String(b.slug || ""));
      if (!r.ok) return res.status(r.error === "already_running" ? 409 : 400).json({ error: r.error });
      return res.status(200).json({ ok: true, id: r.id, ...(await runCampaigns()), subscribers: (await activeSubscribers()).length });
    }
    if (b.action === "campaign-run") return res.status(200).json(await runCampaigns());
    if (b.action === "campaign-cancel") {
      await cancelCampaign(String(b.id || ""));
      return res.status(200).json({ ok: true });
    }
    if (b.action === "campaign-test") {
      const p = RESOURCE_PAGES.find((x) => x.slug === b.slug);
      if (!p) return res.status(400).json({ error: "unknown_page" });
      const unsub = unsubscribeUrl(ADMIN_EMAIL);
      await sendGraphMail({ to: ADMIN_EMAIL, subject: `[Test] New video: ${p.title}`, html: campaignHtml({ video_id: p.videoId, title: p.title, description: p.text, page_path: p.path }, unsub, await pickThumb(p.videoId)), unsubscribeUrl: unsub });
      return res.status(200).json({ ok: true, to: ADMIN_EMAIL });
    }
    if (b.action === "announce") return res.status(200).json(await runAnnouncements());
    return res.status(400).json({ error: "invalid" });
  } catch (err) {
    console.error("admin mail error", (err as Error).message);
    return res.status(500).json({ error: "server", detail: (err as Error).message.slice(0, 120) });
  }
}

// YouTube video announcements: reads the channel's public RSS feed, and emails every active subscriber once per new video.
import { CHANNEL_ID, SITE, sb } from "./_lib.js";
import { getGraphAccessToken, sendGraphMail } from "./_graph.js";
import { unsubscribeUrl } from "./_mail.js";

const O = "#FF5A1F";
type Video = { id: string; title: string; published: string };

export async function fetchLatestVideos(): Promise<Video[]> {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`feed ${r.status}`);
  const xml = await r.text();
  const out: Video[] = [];
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = /<yt:videoId>([^<]+)</.exec(m[1])?.[1];
    const title = /<title>([^<]*)</.exec(m[1])?.[1];
    const published = /<published>([^<]+)</.exec(m[1])?.[1];
    if (id && title && published) out.push({ id, title: title.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">"), published });
  }
  return out;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function announcementHtml(v: Video, unsubUrl: string): string {
  const watch = `https://www.youtube.com/watch?v=${v.id}`;
  const thumb = `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><title>${esc(v.title)}</title>
<style>@media screen and (max-width:600px){.container{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.h1{font-size:28px!important;line-height:31px!important}}</style></head>
<body style="margin:0;padding:0;background:#000000;">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;overflow:hidden;opacity:0;">New video is live: ${esc(v.title)}</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:#000000;"><tr><td align="center">
<table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#000000;">
  <tr><td class="px" bgcolor="${O}" style="background:${O};padding:26px 30px;">
    <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
      <td><img src="${SITE}/assets/email/logo-white.png" width="120" alt="Talha Speaks AI" style="display:block;width:120px;height:auto;"></td>
      <td align="right"><span style="display:inline-block;background:#000000;color:#ffffff;border-radius:999px;padding:9px 16px;font:500 13px/13px 'Helvetica Neue',Helvetica,Arial,sans-serif;">New video</span></td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:28px 30px 0 30px;">
    <a href="${watch}" target="_blank"><img src="${thumb}" width="540" alt="${esc(v.title)}" style="display:block;width:100%;max-width:540px;height:auto;border-radius:18px;"></a>
  </td></tr>
  <tr><td class="px h1" style="padding:24px 30px 0 30px;font:500 32px/35px 'Helvetica Neue',Helvetica,Arial,sans-serif;letter-spacing:-1px;color:#ffffff;">${esc(v.title)}</td></tr>
  <tr><td class="px" style="padding:12px 30px 0 30px;font:400 15px/23px 'Helvetica Neue',Helvetica,Arial,sans-serif;color:#d6d6d6;">A new video is live on the channel. Watch it now, and grab the free resources that go with it on the site.</td></tr>
  <tr><td class="px" style="padding:24px 30px 0 30px;">
    <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="${O}" style="background:${O};border-radius:16px;">
      <a href="${watch}" target="_blank" style="display:block;padding:18px 10px;font:700 16px/18px 'Helvetica Neue',Helvetica,Arial,sans-serif;color:#ffffff;text-decoration:none;">Watch the video &rarr;</a>
    </td></tr></table>
  </td></tr>
  <tr><td class="px" align="center" style="padding:18px 30px 0 30px;font:400 14px/20px 'Helvetica Neue',Helvetica,Arial,sans-serif;"><a href="${SITE}/resources" style="color:${O};text-decoration:underline;">Explore all free resources</a></td></tr>
  <tr><td class="px" align="center" style="padding:36px 30px 40px 30px;font:400 12px/18px 'Helvetica Neue',Helvetica,Arial,sans-serif;color:#6f6f6f;">
    Talha Speaks AI &middot; Lahore, Pakistan<br>You get this because you subscribed to the channel and verified on klarus.io.
    <a href="${unsubUrl}" style="color:#9a9a9a;text-decoration:underline;">Unsubscribe</a> from video announcements.
  </td></tr>
</table></td></tr></table></body></html>`;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Announces each not-yet-announced video to every active subscriber, once.
 * The first ever run only records the existing videos (baseline) so old videos are never blasted out.
 * Sends are rate-limited (Graph allows ~30 mails/min per mailbox) and resume on the next run if time runs out.
 */
export async function runAnnouncements(budgetMs = 50_000): Promise<{ videos: number; sent: number; failed: number; pending: boolean; note?: string }> {
  const started = Date.now();
  const feed = await fetchLatestVideos();
  const known = await sb("announced_videos?select=video_id");
  const knownIds = new Set(Array.isArray(known.json) ? (known.json as { video_id: string }[]).map((x) => x.video_id) : []);
  const firstRun = knownIds.size === 0;

  for (const v of feed) {
    if (knownIds.has(v.id)) continue;
    const stale = Date.now() - Date.parse(v.published) > 14 * 86400_000;
    await sb("announced_videos", {
      method: "POST",
      prefer: "resolution=ignore-duplicates,return=minimal",
      body: { video_id: v.id, title: v.title, published_at: v.published, baseline: firstRun || stale, completed_at: firstRun || stale ? new Date().toISOString() : null },
    });
  }
  if (firstRun) return { videos: 0, sent: 0, failed: 0, pending: false, note: "baseline recorded" };

  const pend = await sb("announced_videos?select=video_id,title,published_at&completed_at=is.null&order=published_at.asc");
  const pending = Array.isArray(pend.json) ? (pend.json as { video_id: string; title: string; published_at: string }[]) : [];
  if (!pending.length) return { videos: 0, sent: 0, failed: 0, pending: false };

  const subsR = await sb("email_subscribers?select=email&unsubscribed_at=is.null");
  const subs = Array.isArray(subsR.json) ? (subsR.json as { email: string }[]).map((x) => x.email) : [];
  const token = await getGraphAccessToken();
  let sent = 0, failed = 0, outOfTime = false;

  for (const pv of pending) {
    const doneR = await sb(`announcement_sends?select=email&video_id=eq.${encodeURIComponent(pv.video_id)}`);
    const done = new Set(Array.isArray(doneR.json) ? (doneR.json as { email: string }[]).map((x) => x.email) : []);
    const todo = subs.filter((e) => !done.has(e));
    for (const email of todo) {
      if (Date.now() - started > budgetMs) { outOfTime = true; break; }
      // claim first (primary key) so a concurrent run cannot double-send
      const claim = await sb("announcement_sends", { method: "POST", prefer: "resolution=ignore-duplicates,return=representation", body: { video_id: pv.video_id, email } });
      if (!claim.ok || !Array.isArray(claim.json) || claim.json.length === 0) continue;
      const unsub = unsubscribeUrl(email);
      try {
        await sendGraphMail({ to: email, subject: `New video: ${pv.title}`, html: announcementHtml({ id: pv.video_id, title: pv.title, published: pv.published_at }, unsub), unsubscribeUrl: unsub, token });
        sent++;
        await sleep(2200);
      } catch (err) {
        failed++;
        console.error("announce failed", (err as Error).message);
        await sb(`announcement_sends?video_id=eq.${encodeURIComponent(pv.video_id)}&email=eq.${encodeURIComponent(email)}`, { method: "DELETE" }); // retry next run
      }
    }
    if (outOfTime) break;
    if (failed === 0) await sb(`announced_videos?video_id=eq.${encodeURIComponent(pv.video_id)}`, { method: "PATCH", body: { completed_at: new Date().toISOString() } });
  }
  return { videos: pending.length, sent, failed, pending: outOfTime || failed > 0 };
}

// YouTube video announcements: reads the channel's public RSS feed, and emails every active subscriber once per new video.
import { CHANNEL_ID, SITE, sb } from "./_lib.js";
import { getGraphAccessToken, sendGraphMail } from "./_graph.js";
import { unsubscribeUrl } from "./_mail.js";
import { RESOURCE_PAGES } from "./_resourcePages.js";
import { O, YT_CHANNEL, emailBottom, emailHero, emailSendCard, emailTop } from "./_emailparts.js";

export type Video = { id: string; title: string; published: string; description?: string };

export async function fetchLatestVideos(): Promise<Video[]> {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`feed ${r.status}`);
  const xml = await r.text();
  const out: Video[] = [];
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = /<yt:videoId>([^<]+)</.exec(m[1])?.[1];
    const title = /<title>([^<]*)</.exec(m[1])?.[1];
    const published = /<published>([^<]+)</.exec(m[1])?.[1];
    const description = teaser(/<media:description>([\s\S]*?)<\/media:description>/.exec(m[1])?.[1]?.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
    if (id && title && published) out.push({ description, id, title: title.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">"), published });
  }
  return out;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** First paragraph of the YouTube description, without links, trimmed to a short teaser. */
export function teaser(desc: string | undefined, max = 230): string {
  const first = (desc || "").replace(/https?:\/\/\S+/g, "").split(/\n\s*\n/).map((x) => x.replace(/\s+/g, " ").trim()).find((x) => x.length > 20) || "";
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 120)).replace(/[,;:.\s-]+$/, "") + "\u2026";
}

/** maxres exists for HD uploads only; fall back to the standard thumbnail so the email never shows a broken image. */
export async function pickThumb(id: string): Promise<string> {
  try {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, { method: "HEAD" });
    if (r.ok) return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  } catch {
    /* use fallback */
  }
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

const UTM = "?utm_source=email&amp;utm_medium=announcement&amp;utm_campaign=new-video";

export function announcementHtml(v: Video, unsubUrl: string, thumb = `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, pagePath = "/resources"): string {
  const watch = `https://www.youtube.com/watch?v=${v.id}`;
  const blurb = esc(v.description || "") || "A new video is live on the channel. Watch it now, then grab the free resources that go with it on the site.";
  return `${emailTop(esc(v.title), `New video is live: ${esc(v.title)}`, UTM)}<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:#000000;">
<tr><td align="center" style="padding:0;">

  <!--[if mso]><table role="presentation" width="600" align="center" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
  <table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#000000;">

${emailHero({
    pill: "New video",
    h1: "New<br>video<br>is live",
    visit: `                    Watch it now&mdash;<br>
                    <a href="${watch}" target="_blank" style="color:#ffffff;text-decoration:underline;">on YouTube</a>
`,
    utm: UTM,
  })}
    <!-- ===================== VIDEO ===================== -->
    <tr>
      <td class="px" style="padding:30px 30px 0 30px;">
        <a href="${watch}" target="_blank"><img class="fluid" src="${thumb}" width="540" alt="${esc(v.title)}" style="display:block;width:100%;max-width:540px;height:auto;border-radius:20px;"></a>
      </td>
    </tr>
    <tr>
      <td class="px font" style="padding:24px 30px 0 30px;font-size:12px;line-height:14px;letter-spacing:2px;text-transform:uppercase;color:${O};font-weight:700;">Latest on the channel</td>
    </tr>
    <tr>
      <td class="px font" style="padding:8px 30px 0 30px;font-size:28px;line-height:31px;letter-spacing:-.9px;font-weight:500;color:#ffffff;">${esc(v.title)}</td>
    </tr>
    <tr>
      <td class="px font" style="padding:12px 30px 0 30px;font-size:15px;line-height:23px;color:#d6d6d6;">${blurb}</td>
    </tr>
    <tr>
      <td class="px" style="padding:24px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" bgcolor="${O}" style="background:${O};border-radius:16px;">
              <a class="font link-hover" href="${watch}" target="_blank" style="display:block;padding:18px 10px;font-size:16px;line-height:18px;font-weight:700;color:#ffffff;">Watch the Video &rarr;</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:0;font-size:0;line-height:0;" height="26">&nbsp;</td>
    </tr>
${emailSendCard("Get the Free Resources", `${SITE}${pagePath}${UTM}`)}
    <!-- ===================== EXPLORE ALL ===================== -->
    <tr>
      <td class="px" style="padding:34px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" bgcolor="${O}" style="background:${O};border-radius:16px;">
              <a class="font link-hover" href="${YT_CHANNEL}" target="_blank" style="display:block;padding:18px 10px;font-size:16px;line-height:18px;font-weight:700;color:#ffffff;">Explore All on YouTube &rarr;</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

${emailBottom({ unsubscribeUrl: unsubUrl, note: "You received this email because you subscribed to the channel and signed up on klarus.io.", utm: UTM })}
  </table>
  <!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>`;
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Announces each not-yet-announced channel video to every active subscriber, once.
 * The first ever run only records the existing videos (baseline) so old videos are never blasted out.
 * Sends are rate-limited (Graph allows ~30 mails/min per mailbox) and resume on the next run if time runs out.
 * (Repeat sends at +24h and +3 days belong to the admin "Send New Video email" button, see _campaign.ts.)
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
    const fv = feed.find((x) => x.id === pv.video_id);
    const thumb = await pickThumb(pv.video_id);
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
        await sendGraphMail({ to: email, subject: `New video: ${pv.title}`, html: announcementHtml({ id: pv.video_id, title: pv.title, published: pv.published_at, description: fv?.description }, unsub, thumb, RESOURCE_PAGES.find((p) => p.videoId === pv.video_id)?.path), unsubscribeUrl: unsub, token });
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

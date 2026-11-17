// "Send New Video email": emails the video of a chosen resource page to every active subscriber,
// then sends the same email again 24 hours later, and again 3 days after that.
import { sb } from "./_lib.js";
import { getGraphAccessToken, sendGraphMail } from "./_graph.js";
import { unsubscribeUrl } from "./_mail.js";
import { announcementHtml, pickThumb, sleep } from "./_announce.js";
import { RESOURCE_PAGES } from "./_resourcePages.js";

export const WAVES = 3;
const nextGapMs = (wave: number) => (wave === 1 ? 24 * 3600_000 : 3 * 86400_000);

export type Campaign = {
  id: string;
  page_slug: string;
  page_name: string;
  video_id: string;
  title: string;
  description: string | null;
  page_path: string | null;
  wave_done: number;
  next_wave_at: string | null;
  status: "active" | "done" | "cancelled";
  created_at: string;
};

const rows = <T>(r: { json: unknown }): T[] => (Array.isArray(r.json) ? (r.json as T[]) : []);

export const listPages = () => RESOURCE_PAGES.map((p) => ({ slug: p.slug, name: p.name, path: p.path, videoId: p.videoId, title: p.title }));

export async function listCampaigns(): Promise<Campaign[]> {
  return rows<Campaign>(await sb("email_campaigns?select=*&order=created_at.desc&limit=30"));
}

export async function activeSubscribers(): Promise<string[]> {
  return rows<{ email: string }>(await sb("email_subscribers?select=email&unsubscribed_at=is.null")).map((x) => x.email);
}

/** Creates the campaign for a page (round 1 is due now). Refuses a second active campaign for the same page. */
export async function startCampaign(slug: string): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const page = RESOURCE_PAGES.find((p) => p.slug === slug);
  if (!page) return { ok: false, error: "unknown_page" };
  const open = rows<{ id: string }>(await sb(`email_campaigns?select=id&page_slug=eq.${encodeURIComponent(slug)}&status=eq.active`));
  if (open.length) return { ok: false, error: "already_running" };
  const ins = await sb("email_campaigns", {
    method: "POST",
    prefer: "return=representation",
    body: { page_slug: page.slug, page_name: page.name, video_id: page.videoId, title: page.title, description: page.text, page_path: page.path },
  });
  const id = rows<{ id: string }>(ins)[0]?.id;
  return id ? { ok: true, id } : { ok: false, error: "storage" };
}

export async function cancelCampaign(id: string): Promise<void> {
  await sb(`email_campaigns?id=eq.${encodeURIComponent(id)}&status=eq.active`, { method: "PATCH", body: { status: "cancelled", next_wave_at: null } });
}

export const campaignHtml = (c: Pick<Campaign, "video_id" | "title" | "description" | "page_path">, unsub: string, thumb: string) =>
  announcementHtml({ id: c.video_id, title: c.title, published: "", description: c.description || undefined }, unsub, thumb, c.page_path || "/resources");

/** Sends every round that is due. Safe to call repeatedly: each (campaign, round, email) is claimed once, and unfinished rounds resume. */
export async function runCampaigns(budgetMs = 50_000): Promise<{ sent: number; failed: number; pending: boolean; rounds: string[] }> {
  const started = Date.now();
  const nowIso = new Date().toISOString();
  const due = rows<Campaign>(await sb(`email_campaigns?select=*&status=eq.active&or=(next_wave_at.is.null,next_wave_at.lte.${nowIso})&order=created_at.asc`));
  const out = { sent: 0, failed: 0, pending: false, rounds: [] as string[] };
  if (!due.length) return out;

  const subs = await activeSubscribers();
  const token = await getGraphAccessToken();

  for (const c of due) {
    const wave = c.wave_done + 1;
    const thumb = await pickThumb(c.video_id);
    const done = new Set(rows<{ email: string }>(await sb(`campaign_sends?select=email&campaign_id=eq.${c.id}&wave=eq.${wave}`)).map((x) => x.email));
    let failed = 0;
    for (const email of subs.filter((e) => !done.has(e))) {
      if (Date.now() - started > budgetMs) { out.pending = true; return out; }
      // claim first (primary key: campaign + round + email) so a concurrent run cannot double-send
      const claim = await sb("campaign_sends", { method: "POST", prefer: "resolution=ignore-duplicates,return=representation", body: { campaign_id: c.id, wave, email } });
      if (!claim.ok || rows(claim).length === 0) continue;
      const unsub = unsubscribeUrl(email);
      try {
        await sendGraphMail({ to: email, subject: `New video: ${c.title}`, html: campaignHtml(c, unsub, thumb), unsubscribeUrl: unsub, token });
        out.sent++;
        await sleep(2200);
      } catch (err) {
        failed++;
        out.failed++;
        console.error("campaign send failed", (err as Error).message);
        await sb(`campaign_sends?campaign_id=eq.${c.id}&wave=eq.${wave}&email=eq.${encodeURIComponent(email)}`, { method: "DELETE" }); // retry next run
      }
    }
    if (failed) { out.pending = true; continue; }
    const last = wave >= WAVES;
    await sb(`email_campaigns?id=eq.${c.id}`, {
      method: "PATCH",
      body: { wave_done: wave, next_wave_at: last ? null : new Date(Date.now() + nextGapMs(wave)).toISOString(), status: last ? "done" : "active" },
    });
    out.rounds.push(`${c.page_name}: round ${wave} of ${WAVES}`);
  }
  return out;
}

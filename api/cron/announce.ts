// Vercel Cron target (see vercel.json). Vercel sends "Authorization: Bearer $CRON_SECRET".
import { noStore, type Req, type Res } from "../_lib.js";
import { runAnnouncements } from "../_announce.js";
import { runCampaigns } from "../_campaign.js";
import { mailStatus } from "../_graph.js";
import crypto from "node:crypto";

export default async function handler(req: Req, res: Res) {
  noStore(res);
  const secret = process.env.CRON_SECRET || "";
  const got = String(req.headers.authorization || "");
  const want = `Bearer ${secret}`;
  if (!secret || got.length !== want.length || !crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want))) return res.status(401).json({ error: "unauthorized" });
  try {
    if (!(await mailStatus()).connected) return res.status(200).json({ skipped: "mailbox not connected" });
    const announce = await runAnnouncements(25_000);
    const campaigns = await runCampaigns(25_000);
    return res.status(200).json({ ...announce, campaigns });
  } catch (err) {
    console.error("announce cron error", (err as Error).message);
    return res.status(500).json({ error: "server" });
  }
}

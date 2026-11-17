// Unsubscribe from emails. GET shows a confirm page (so link scanners cannot unsubscribe anyone); POST performs it
// (also used by the one-click List-Unsubscribe header).
import { noStore, sb, verify, type Req, type Res } from "./_lib.js";

const page = (title: string, body: string) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>
<body style="margin:0;background:#000;color:#fff;font-family:'DM Sans',Helvetica,Arial,sans-serif;display:grid;place-items:center;min-height:100vh;padding:20px">
<main style="max-width:440px;text-align:center"><h1 style="font-size:30px;margin:0 0 12px;letter-spacing:-.03em">${title}</h1>${body}
<p style="margin-top:28px;font-size:14px"><a href="https://www.klarus.io" style="color:#FF5A1F">Back to klarus.io</a></p></main></body></html>`;

export default async function handler(req: Req, res: Res) {
  noStore(res);
  const q = req.query || {};
  const t = String(Array.isArray(q.t) ? q.t[0] : q.t || "");
  let email = "";
  try {
    const d = verify<{ e?: string; u?: number }>(t);
    if (d?.u && d.e) email = d.e;
  } catch {
    /* handled below */
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  if (!email) return res.status(400).send(page("Link not valid", `<p style="color:#b9b9b9">This unsubscribe link is invalid or expired. Reply to any email from me and I will remove you.</p>`));

  if (req.method === "POST") {
    const r = await sb(`email_subscribers?email=eq.${encodeURIComponent(email)}`, { method: "PATCH", body: { unsubscribed_at: new Date().toISOString() } });
    if (!r.ok) return res.status(502).send(page("Something went wrong", `<p style="color:#b9b9b9">Please try again in a moment.</p>`));
    return res.status(200).send(page("You are unsubscribed", `<p style="color:#b9b9b9">You will not get any more emails from me. You can still use the free resources on the site.</p>`));
  }
  return res.status(200).send(
    page(
      "Unsubscribe?",
      `<p style="color:#b9b9b9">Stop emails to <strong style="color:#fff">${email.replace(/[<>&"]/g, "")}</strong>?</p>
<form method="POST" action="/api/unsubscribe?t=${encodeURIComponent(t)}"><button style="margin-top:14px;padding:14px 26px;border:0;border-radius:999px;background:#FF5A1F;color:#fff;font:700 15px inherit;cursor:pointer">Yes, unsubscribe me</button></form>`,
    ),
  );
}

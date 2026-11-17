// One-time mailbox authorization (admin only). Start: GET /api/mail/connect  ->  Microsoft sign-in as the sender mailbox
// -> back here with ?code. The refresh token is stored encrypted; it never reaches the browser.
import { SITE, clearCookie, cookie, noStore, now, parseCookies, randomId, sign, verify, type Req, type Res } from "../_lib.js";
import { MAIL_SENDER, authorizeUrl, exchangeCode, mailConfigured, saveRefreshToken, whoAmI } from "../_graph.js";
import crypto from "node:crypto";

const REDIRECT = `${SITE}/api/mail/connect`;

export default async function handler(req: Req, res: Res) {
  noStore(res);
  const back = (r: string) => {
    res.setHeader("Location", `/admin/entries?mail=${r}`);
    res.status(302).end();
  };
  if (!verify(parseCookies(req).kl_admin)) {
    res.setHeader("Location", "/admin/entries");
    return res.status(302).end();
  }
  if (!mailConfigured()) return back("notconfigured");
  const q = req.query || {};
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || "";

  if (!one(q.code) && !one(q.error)) {
    const nonce = randomId(24);
    res.setHeader("Set-Cookie", cookie("kl_ms_oauth", sign({ n: nonce, exp: now() + 600 }), 600));
    res.setHeader("Location", authorizeUrl(REDIRECT, nonce));
    return res.status(302).end();
  }

  // Callback: verify state (CSRF), exchange the code, make sure the signed-in mailbox is the configured sender
  const st = verify<{ n: string }>(parseCookies(req).kl_ms_oauth);
  const state = one(q.state);
  res.setHeader("Set-Cookie", clearCookie("kl_ms_oauth"));
  if (!st || !state || state.length !== st.n.length || !crypto.timingSafeEqual(Buffer.from(state), Buffer.from(st.n))) return back("state");
  if (one(q.error)) return back("denied");
  try {
    const t = await exchangeCode(one(q.code), REDIRECT);
    if (!t.access_token || !t.refresh_token) return back("tokenfail");
    const who = await whoAmI(t.access_token);
    if (who !== MAIL_SENDER()) return back("wrongaccount");
    await saveRefreshToken(t.refresh_token, who);
    return back("connected");
  } catch {
    return back("error");
  }
}

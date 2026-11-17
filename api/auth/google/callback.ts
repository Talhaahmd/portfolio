// Step 2: Google redirects here with ?code. We exchange it server-side, check the subscription, then forget the token.
import crypto from "node:crypto";
import { sendWelcomeOnce } from "../../_mail.js";
import {
  ADMIN_EMAIL, ADMIN_TTL, CHANNEL_ID, REDIRECT_URI, SUB_TTL, clearCookie, cookie, noStore, now, parseCookies,
  randomId, recordEntry, safePath, sign, verify, type Req, type Res,
} from "../../_lib.js";

type Result = "verified" | "notsub" | "private" | "denied" | "error";

async function isSubscribed(accessToken: string): Promise<Result> {
  let pageToken = "";
  for (let page = 0; page < 40; page++) {
    const u = new URL("https://www.googleapis.com/youtube/v3/subscriptions");
    u.searchParams.set("part", "snippet");
    u.searchParams.set("mine", "true");
    u.searchParams.set("maxResults", "50");
    if (pageToken) u.searchParams.set("pageToken", pageToken);
    const r = await fetch(u, { headers: { Authorization: `Bearer ${accessToken}` } });
    if (!r.ok) {
      const body = (await r.json().catch(() => ({}))) as { error?: { errors?: { reason?: string }[] } };
      const reason = body.error?.errors?.[0]?.reason || "";
      // Subscriptions hidden in the viewer's privacy settings, or the scope was not granted
      if (r.status === 403 && /subscriptionForbidden/i.test(reason)) return "private";
      if (r.status === 401 || r.status === 403) return "denied";
      return "error";
    }
    const data = (await r.json()) as { items?: { snippet?: { resourceId?: { channelId?: string } } }[]; nextPageToken?: string };
    if (data.items?.some((i) => i.snippet?.resourceId?.channelId === CHANNEL_ID)) return "verified";
    if (!data.nextPageToken) return "notsub";
    pageToken = data.nextPageToken;
  }
  return "error";
}

export default async function handler(req: Req, res: Res) {
  noStore(res);
  const q = req.query || {};
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const st = verify<{ n: string; m: string; r: string; res?: string; t?: string }>(parseCookies(req).kl_oauth);
  const back = (result: string, path = "/") => {
    const sep = path.includes("?") ? "&" : "?";
    res.setHeader("Location", `${safePath(path)}${sep}yt=${result}`);
    res.status(302).end();
  };
  const cookies: string[] = [clearCookie("kl_oauth")];
  res.setHeader("Set-Cookie", cookies);

  // CSRF check: the state returned by Google must match the nonce we stored for this browser.
  const state = one(q.state);
  if (!st || !state || state.length !== st.n.length || !crypto.timingSafeEqual(Buffer.from(state), Buffer.from(st.n))) {
    return back("error", "/");
  }
  if (one(q.error) || !one(q.code)) return back("denied", st.r);

  try {
    const tr = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: one(q.code)!,
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        redirect_uri: REDIRECT_URI,
        grant_type: "authorization_code",
      }),
    });
    if (!tr.ok) return back("error", st.r);
    const tok = (await tr.json()) as { access_token?: string; id_token?: string };

    if (st.m === "admin") {
      // The id_token came straight from Google's token endpoint over TLS, so reading its claims is safe here.
      const claims = tok.id_token ? JSON.parse(Buffer.from(tok.id_token.split(".")[1], "base64url").toString("utf8")) : {};
      if (claims.email_verified && String(claims.email).toLowerCase() === ADMIN_EMAIL) {
        res.setHeader("Set-Cookie", [clearCookie("kl_oauth"), cookie("kl_admin", sign({ a: 1, exp: now() + ADMIN_TTL }), ADMIN_TTL)]);
        return back("admin", st.r);
      }
      return back("forbidden", st.r);
    }

    if (!tok.access_token) return back("denied", st.r);
    const result = await isSubscribed(tok.access_token);
    // The access token is never stored or sent to the browser; it is dropped when this function ends.
    if (result === "verified") {
      // Identity comes straight from Google's token response (no form). Kept only in the signed, HttpOnly cookie.
      const c = tok.id_token ? JSON.parse(Buffer.from(tok.id_token.split(".")[1], "base64url").toString("utf8")) : {};
      const email = c.email_verified ? String(c.email || "").toLowerCase() : "";
      const name = String(c.name || c.given_name || email.split("@")[0] || "Subscriber").slice(0, 80);
      if (!email) return back("error", st.r);
      res.setHeader("Set-Cookie", [clearCookie("kl_oauth"), cookie("kl_sub", sign({ s: randomId(12), e: email, n: name, exp: now() + SUB_TTL }), SUB_TTL)]);
      const entry = st.res ? await recordEntry(email, name, st.res, st.t || "") : null;
      await sendWelcomeOnce(email, name, entry && st.res ? { id: entry.entryId, title: st.t || "your resource" } : undefined); // first verification only
    }
    return back(result, st.r);
  } catch {
    return back("error", st.r);
  }
}

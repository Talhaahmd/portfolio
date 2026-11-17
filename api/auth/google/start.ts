// Step 1: send the visitor to Google. mode=sub verifies a YouTube subscription; mode=admin signs the admin in.
import { REDIRECT_URI, cookie, noStore, randomId, safePath, sign, now, type Req, type Res } from "../../_lib.js";

export default function handler(req: Req, res: Res) {
  noStore(res);
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return res.status(500).send("Google sign-in is not configured.");
  const q = req.query || {};
  const mode = q.mode === "admin" ? "admin" : "sub";
  const ret = safePath(Array.isArray(q.return) ? q.return[0] : q.return, mode === "admin" ? "/admin/entries" : "/");

  // CSRF: random nonce kept in an HttpOnly cookie and echoed through Google in `state`.
  const nonce = randomId(24);
  res.setHeader("Set-Cookie", cookie("kl_oauth", sign({ n: nonce, m: mode, r: ret, exp: now() + 600 }), 600));

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    // Least privilege: read-only YouTube for subscription checks; just identity for the admin sign-in.
    scope: mode === "admin" ? "openid email" : "https://www.googleapis.com/auth/youtube.readonly",
    state: nonce,
    access_type: "online",
    include_granted_scopes: "false",
    prompt: "select_account",
  });
  res.setHeader("Location", `https://accounts.google.com/o/oauth2/v2/auth?${params}`);
  res.status(302).end();
}

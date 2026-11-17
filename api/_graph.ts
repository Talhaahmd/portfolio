// Microsoft Graph mail sending with OAuth 2.0 (delegated Mail.Send). No SMTP, no app passwords.
// One-time: the mailbox owner signs in via /api/mail/connect; the refresh token is stored encrypted in Supabase
// and rotated on every use. Client credentials live only in server env vars.
import crypto from "node:crypto";
import { sb } from "./_lib.js";

export const MAIL_SENDER = () => (process.env.MAIL_SENDER || "muhammad.talha@klarus.io").toLowerCase();
const tenant = () => process.env.MS_TENANT_ID || "";
export const GRAPH_SCOPE = "offline_access Mail.Send User.Read";
export const mailConfigured = () => !!(process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET && process.env.MS_TENANT_ID);

// ---- encryption at rest for the stored refresh token (AES-256-GCM, key derived from SESSION_SECRET) ----
const key = () => crypto.createHash("sha256").update(process.env.SESSION_SECRET || "").digest();
export function encrypt(plain: string): string {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64url");
}
export function decrypt(enc: string): string {
  const b = Buffer.from(enc, "base64url");
  const d = crypto.createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8");
}

export function authorizeUrl(redirectUri: string, state: string) {
  const q = new URLSearchParams({
    client_id: process.env.MS_CLIENT_ID || "",
    response_type: "code",
    redirect_uri: redirectUri,
    response_mode: "query",
    scope: GRAPH_SCOPE,
    state,
    prompt: "select_account",
  });
  return `https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/authorize?${q}`;
}

type TokenResp = { access_token?: string; refresh_token?: string; error?: string; error_description?: string };
async function tokenRequest(params: Record<string, string>): Promise<TokenResp> {
  const r = await fetch(`https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: process.env.MS_CLIENT_ID || "", client_secret: process.env.MS_CLIENT_SECRET || "", scope: GRAPH_SCOPE, ...params }),
  });
  return (await r.json().catch(() => ({}))) as TokenResp;
}

export const exchangeCode = (code: string, redirectUri: string) => tokenRequest({ grant_type: "authorization_code", code, redirect_uri: redirectUri });

export async function saveRefreshToken(rt: string, account?: string) {
  await sb("mail_auth", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=minimal",
    body: { id: 1, refresh_token_enc: encrypt(rt), ...(account ? { account } : {}), updated_at: new Date().toISOString() },
  });
}

export async function mailStatus(): Promise<{ configured: boolean; connected: boolean; account: string | null }> {
  if (!mailConfigured()) return { configured: false, connected: false, account: null };
  const r = await sb("mail_auth?select=account&id=eq.1");
  const row = Array.isArray(r.json) ? (r.json[0] as { account?: string } | undefined) : undefined;
  return { configured: true, connected: !!row, account: row?.account ?? null };
}

async function accessToken(): Promise<string> {
  const r = await sb("mail_auth?select=refresh_token_enc&id=eq.1");
  const row = Array.isArray(r.json) ? (r.json[0] as { refresh_token_enc?: string } | undefined) : undefined;
  if (!row?.refresh_token_enc) throw new Error("mailbox not connected");
  const t = await tokenRequest({ grant_type: "refresh_token", refresh_token: decrypt(row.refresh_token_enc) });
  if (!t.access_token) throw new Error(`token refresh failed: ${t.error || "unknown"}`);
  if (t.refresh_token) await saveRefreshToken(t.refresh_token); // refresh tokens rotate
  return t.access_token;
}

export async function whoAmI(access: string): Promise<string> {
  const r = await fetch("https://graph.microsoft.com/v1.0/me?$select=mail,userPrincipalName", { headers: { Authorization: `Bearer ${access}` } });
  const j = (await r.json().catch(() => ({}))) as { mail?: string; userPrincipalName?: string };
  return (j.mail || j.userPrincipalName || "").toLowerCase();
}

/** Sends one HTML email from the connected mailbox. Throws on failure. */
export async function sendGraphMail(o: { to: string; subject: string; html: string; unsubscribeUrl?: string; token?: string }) {
  const access = o.token || (await accessToken());
  const build = (withHeaders: boolean) => ({
    message: {
      subject: o.subject,
      body: { contentType: "HTML", content: o.html },
      toRecipients: [{ emailAddress: { address: o.to } }],
      ...(withHeaders && o.unsubscribeUrl
        ? { internetMessageHeaders: [{ name: "List-Unsubscribe", value: `<${o.unsubscribeUrl}>` }, { name: "List-Unsubscribe-Post", value: "List-Unsubscribe=One-Click" }] }
        : {}),
    },
    saveToSentItems: true,
  });
  const post = (withHeaders: boolean) =>
    fetch("https://graph.microsoft.com/v1.0/me/sendMail", {
      method: "POST",
      headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json" },
      body: JSON.stringify(build(withHeaders)),
    });
  let r = await post(true);
  if (r.status === 400 && o.unsubscribeUrl) r = await post(false); // some tenants reject the List-Unsubscribe headers
  if (r.status === 429 || r.status === 503) {
    await new Promise((res) => setTimeout(res, Math.min(Number(r.headers.get("retry-after") || 3), 8) * 1000));
    r = await post(false);
  }
  if (r.status !== 202) throw new Error(`Graph sendMail ${r.status}`);
}

export { accessToken as getGraphAccessToken };

// Shared helpers for the Vercel serverless functions in /api.
// Secrets (GOOGLE_CLIENT_SECRET, SESSION_SECRET, SUPABASE_SERVICE_ROLE_KEY) only ever live in server env vars.
import crypto from "node:crypto";

export type Req = {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  query?: Record<string, string | string[] | undefined>;
};
export type Res = {
  status(code: number): Res;
  setHeader(name: string, value: string | string[]): Res;
  json(body: unknown): void;
  send(body: string): void;
  end(): void;
};

export const SITE = process.env.SITE_URL || "https://www.klarus.io";
export const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID || "UC-zmICVCMZYf2PIkwyK3Wkw";
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "50muhammadtalha@gmail.com").toLowerCase();
export const REDIRECT_URI = `${SITE}/api/auth/google/callback`;
export const SUB_TTL = 60 * 60 * 24 * 30; // 30 days
export const ADMIN_TTL = 60 * 60 * 8; // 8 hours

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 24) throw new Error("SESSION_SECRET is not configured");
  return s;
};

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");

export function sign(payload: Record<string, unknown>): string {
  const body = b64(JSON.stringify(payload));
  const sig = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verify<T = Record<string, unknown>>(token: string | undefined): (T & { exp: number }) | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expect = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (typeof data.exp !== "number" || data.exp < Date.now() / 1000) return null;
    return data;
  } catch {
    return null;
  }
}

export const now = () => Math.floor(Date.now() / 1000);

export function parseCookies(req: Req): Record<string, string> {
  const raw = req.headers.cookie;
  const out: Record<string, string> = {};
  if (typeof raw !== "string") return out;
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function cookie(name: string, value: string, maxAge: number, opts: { httpOnly?: boolean } = {}) {
  return [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "SameSite=Lax",
    "Secure",
    opts.httpOnly === false ? "" : "HttpOnly",
  ]
    .filter(Boolean)
    .join("; ");
}

export const clearCookie = (name: string) => cookie(name, "", 0);

export const randomId = (n = 16) => crypto.randomBytes(n).toString("base64url");

/** Unique, human-friendly entry ID like KL-7F3K9QXM2A */
export function newEntryId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(10);
  let id = "";
  for (const b of bytes) id += alphabet[b % alphabet.length];
  return `KL-${id}`;
}

export function noStore(res: Res) {
  res.setHeader("Cache-Control", "no-store");
}

/** Only allow same-site relative return paths (prevents open redirects). */
export function safePath(p: unknown, fallback = "/"): string {
  if (typeof p !== "string" || !p.startsWith("/") || p.startsWith("//") || p.includes("\\")) return fallback;
  return p.slice(0, 200);
}

export function sameOrigin(req: Req): boolean {
  const origin = req.headers.origin;
  const o = Array.isArray(origin) ? origin[0] : origin;
  if (o) return o === SITE || o === SITE.replace("://www.", "://");
  return req.headers["x-requested-with"] === "klarus";
}

// ---------- Supabase (PostgREST over fetch, service role, server only) ----------
const SB_URL = () => process.env.SUPABASE_URL || "https://zyuxtdyswnygtoljlbmt.supabase.co";
export async function sb(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured");
  const r = await fetch(`${SB_URL()}/rest/v1/${path}`, {
    method: init.method || "GET",
    headers: {
      apikey: key,
      // Legacy service_role keys are JWTs and go in Authorization too; the new sb_secret_ keys are sent as apikey only.
      ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }),
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  const text = await r.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* ignore */
  }
  return { ok: r.ok, status: r.status, json };
}

/** Inserts one entry per (email, resource). Returns the entry ID (the original one when it already exists). */
export async function recordEntry(email: string, name: string, resource: string, title: string): Promise<{ entryId: string; duplicate: boolean } | null> {
  const entryId = newEntryId();
  const ins = await sb("giveaway_entries", {
    method: "POST",
    prefer: "return=representation",
    body: { entry_id: entryId, email, name, resource, resource_title: title || null },
  });
  if (ins.ok) return { entryId, duplicate: false };
  if (ins.status === 409) {
    const ex = await sb(`giveaway_entries?select=entry_id&email=eq.${encodeURIComponent(email)}&resource=eq.${encodeURIComponent(resource)}&limit=1`);
    const id = Array.isArray(ex.json) && (ex.json[0] as { entry_id?: string })?.entry_id;
    return { entryId: id || entryId, duplicate: true };
  }
  return null;
}

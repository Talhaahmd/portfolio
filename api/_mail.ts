// SMTP sending + subscriber bookkeeping for the welcome email. Everything here is server-side only.
import nodemailer from "nodemailer";
import { SITE, now, sb, sign } from "./_lib.js";
import { WELCOME_SUBJECT, welcomeHtml, welcomeText } from "./_welcome.js";

export const unsubscribeUrl = (email: string) => `${SITE}/api/unsubscribe?t=${encodeURIComponent(sign({ e: email, u: 1, exp: now() + 60 * 60 * 24 * 365 * 2 }))}`;

function transport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("SMTP_USER / SMTP_PASS are not configured");
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.office365.com",
    port,
    secure: process.env.SMTP_SECURE === "true", // false on 587: the connection upgrades with STARTTLS
    requireTLS: process.env.SMTP_TLS !== "none",
    auth: { user, pass },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

/**
 * Sends the welcome email once per address. Skips people who unsubscribed or already got it.
 * Never throws: a mail problem must not break subscription verification.
 */
export async function sendWelcomeOnce(email: string, name: string): Promise<"sent" | "skipped" | "failed"> {
  try {
    const e = encodeURIComponent(email);
    await sb("email_subscribers", { method: "POST", prefer: "resolution=ignore-duplicates,return=minimal", body: { email, name } });
    // Atomically claim the send (only one concurrent request can flip welcome_sent_at from null)
    const claim = await sb(`email_subscribers?email=eq.${e}&welcome_sent_at=is.null&unsubscribed_at=is.null`, {
      method: "PATCH",
      prefer: "return=representation",
      body: { welcome_sent_at: new Date().toISOString() },
    });
    if (!claim.ok || !Array.isArray(claim.json) || claim.json.length === 0) return "skipped";

    const unsub = unsubscribeUrl(email);
    try {
      await transport().sendMail({
        from: `"Talha Speaks AI" <${process.env.SMTP_USER}>`,
        to: email,
        subject: WELCOME_SUBJECT,
        html: welcomeHtml(unsub),
        text: welcomeText(unsub),
        headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      return "sent";
    } catch (err) {
      console.error("welcome email failed", (err as Error).message);
      // release the claim so the next verification can retry
      await sb(`email_subscribers?email=eq.${e}`, { method: "PATCH", body: { welcome_sent_at: null } });
      return "failed";
    }
  } catch (err) {
    console.error("welcome email error", (err as Error).message);
    return "failed";
  }
}

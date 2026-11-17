// Welcome / registration-confirmation email, sent once per subscriber via Microsoft Graph.
import { SITE, now, sb, sign } from "./_lib.js";
import { sendGraphMail } from "./_graph.js";
import { WELCOME_SUBJECT, welcomeHtml } from "./_welcome.js";

export const unsubscribeUrl = (email: string) => `${SITE}/api/unsubscribe?t=${encodeURIComponent(sign({ e: email, u: 1, exp: now() + 60 * 60 * 24 * 365 * 2 }))}`;

/**
 * Sends the welcome + registration confirmation once per address. Skips people who unsubscribed or already got it.
 * Never throws: a mail problem must not break subscription verification.
 */
export async function sendWelcomeOnce(email: string, name: string, entry?: { id: string; title: string }): Promise<"sent" | "skipped" | "failed"> {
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
      await sendGraphMail({ to: email, subject: WELCOME_SUBJECT, html: welcomeHtml(unsub, entry), unsubscribeUrl: unsub });
      return "sent";
    } catch (err) {
      console.error("welcome email failed", (err as Error).message);
      await sb(`email_subscribers?email=eq.${e}`, { method: "PATCH", body: { welcome_sent_at: null } }); // release so it can retry
      return "failed";
    }
  } catch (err) {
    console.error("welcome email error", (err as Error).message);
    return "failed";
  }
}

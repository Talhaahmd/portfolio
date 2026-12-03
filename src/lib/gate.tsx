// Subscriber gate for the resources pages: view freely, but copying / opening links needs a verified YouTube subscription.
// Interim flow: subscribe on YouTube, then enter your email to unlock (stored server-side, onboarding email sent). The browser only holds a signed 30-day cookie.
// The Google OAuth endpoints (/api/auth/google/*) are kept for when Google approves the youtube.readonly scope.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./gate.css";

export const CHANNEL_HANDLE_URL = "https://www.youtube.com/@Talhaspeaksai";
const SUBSCRIBE_URL = `${CHANNEL_HANDLE_URL}?sub_confirmation=1`;

export type GateResource = { id: string; title: string };
type Step = "subscribe" | "email" | "done";

type Ctx = { guard: (r: GateResource, action: () => void) => void; notify: (message: string) => void };
const GateContext = createContext<Ctx>({ guard: (_r, action) => action(), notify: () => {} });
export const useGate = () => useContext(GateContext);

const MESSAGES: Record<string, string> = {
  notsub: "We could not find a subscription to Talha Speaks AI on that Google account. Subscribe below, then verify again.",
  private: "Your YouTube subscriptions are private, so we cannot see them. Make them public in YouTube settings (Privacy), then verify again.",
  denied: "Permission was not granted. Verification needs read-only access to your subscription list and your email. You can try again any time.",
  error: "Something went wrong while checking. Please try again in a moment.",
};

const YT_ICON = (
  <svg width="22" height="16" viewBox="0 0 24 17" aria-hidden="true">
    <path fill="currentColor" d="M23.5 2.7a3 3 0 0 0-2.1-2.1C19.5 0 12 0 12 0S4.5 0 2.6.6A3 3 0 0 0 .5 2.7C0 4.6 0 8.5 0 8.5s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 12.1V4.9l6.2 3.6-6.2 3.6Z" />
  </svg>
);

export function GateProvider({ children }: { children: ReactNode }) {
  const [verified, setVerified] = useState(false);
  const [open, setOpen] = useState<{ step: Step; res: GateResource | null; notice?: string } | null>(null);
  const [toast, setToast] = useState("");
  const claimed = useRef<Set<string>>(new Set());
  const verifiedRef = useRef(false);
  verifiedRef.current = verified;
  const toastTimer = useRef<number>(0);

  const showToast = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3500);
  }, []);

  // Records the entry on the server (name and email come from the visitor's Google sign-in cookie).
  const claim = useCallback(async (r: GateResource): Promise<{ ok: boolean; status?: number }> => {
    try {
      const resp = await fetch("/api/entry", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" },
        body: JSON.stringify({ resource: r.id, title: r.title }),
      });
      if (!resp.ok) return { ok: false, status: resp.status };
      claimed.current.add(r.id);
      try {
        localStorage.setItem("kl_claimed", JSON.stringify([...claimed.current]));
      } catch {
        /* private mode */
      }
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }, []);

  // On load: restore claimed list, check the cookie, and handle the return from Google (?yt=...)
  useEffect(() => {
    try {
      claimed.current = new Set(JSON.parse(localStorage.getItem("kl_claimed") || "[]"));
    } catch {
      /* ignore */
    }
    const url = new URL(window.location.href);
    const yt = url.searchParams.get("yt");
    if (yt) {
      url.searchParams.delete("yt");
      window.history.replaceState({}, "", url.pathname + (url.search || "") + url.hash);
    }
    fetch("/api/session")
      .then((r) => r.json())
      .then((d: { verified?: boolean }) => setVerified(!!d.verified))
      .catch(() => {});
    if (!yt) return;
    let pending: GateResource | null = null;
    try {
      pending = JSON.parse(sessionStorage.getItem("kl_pending") || "null");
    } catch {
      /* ignore */
    }
    if (yt === "verified") {
      setVerified(true);
      if (pending) {
        claimed.current.add(pending.id); // the server recorded the entry during sign-in
        try {
          localStorage.setItem("kl_claimed", JSON.stringify([...claimed.current]));
        } catch {
          /* ignore */
        }
      }
      setOpen({ step: "done", res: pending });
    } else if (MESSAGES[yt]) {
      setOpen({ step: "subscribe", res: pending, notice: MESSAGES[yt] });
    }
  }, []);

  const guard = useCallback(
    (r: GateResource, action: () => void) => {
      if (!verifiedRef.current) return setOpen({ step: "subscribe", res: r });
      if (claimed.current.has(r.id)) return action();
      claim(r).then((res) => {
        if (res.ok) return action();
        if (res.status === 401) {
          setVerified(false);
          setOpen({ step: "subscribe", res: r, notice: "Your verification expired. Please verify again." });
        } else showToast("Could not unlock this right now. Please try again.");
      });
    },
    [claim, showToast],
  );

  const onUnlocked = useCallback((r: GateResource | null) => {
    setVerified(true);
    if (r) {
      claimed.current.add(r.id); // the server recorded the entry together with the email
      try {
        localStorage.setItem("kl_claimed", JSON.stringify([...claimed.current]));
      } catch {
        /* ignore */
      }
    }
    setOpen({ step: "done", res: r });
  }, []);

  const ctx = useMemo(() => ({ guard, notify: showToast }), [guard, showToast]);

  return (
    <GateContext.Provider value={ctx}>
      {children}
      {open && typeof document !== "undefined" ? createPortal(<GateModal state={open} onClose={() => setOpen(null)} onUnlocked={onUnlocked} />, document.body) : null}
      {toast && typeof document !== "undefined"
        ? createPortal(
            <div className="kg-toast" role="status">
              {toast}
            </div>,
            document.body,
          )
        : null}
    </GateContext.Provider>
  );
}

const EMAIL_RE = /^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

function GateModal({ state, onClose, onUnlocked }: { state: { step: Step; res: GateResource | null; notice?: string }; onClose: () => void; onUnlocked: (r: GateResource | null) => void }) {
  const { step: initialStep, res, notice } = state;
  const [step, setStep] = useState<Step>(initialStep);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => setStep(initialStep), [initialStep]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim().toLowerCase();
    if (!EMAIL_RE.test(v) || v.length > 254 || v.includes("..")) return setError("Please enter a valid email address, like name@example.com.");
    setError("");
    setBusy(true);
    try {
      const r = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" },
        body: JSON.stringify({ email: v, resource: res?.id || "", title: res?.title || "", website: trap }),
      });
      if (r.ok) return onUnlocked(res);
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      setError(j.error === "invalid_email" ? "That email does not look right. Please check it." : j.error === "rate" ? "Too many tries. Please wait a minute and try again." : "Something went wrong. Please try again.");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kg-overlay" onClick={onClose}>
      <div className="kg-modal" role="dialog" aria-modal="true" aria-labelledby="kg-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="kg-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {step === "subscribe" && (
          <>
            <div className="kg-hero">
              <img src="/assets/gate/portrait.jpg" alt="Talha, host of Talha Speaks AI" width={460} height={180} />
              <span className="kg-hero__tag">100% free</span>
            </div>
            <h2 id="kg-title">Everything here is free</h2>
            <p className="kg-lead">
              All my resources are free. You only need to subscribe to the channel to unlock them. No payment, no account and nothing to buy.
              {res ? <> You are unlocking <strong>{res.title}</strong>.</> : null}
            </p>
            {notice ? <p className="kg-notice">{notice}</p> : null}
            <div className="kg-channel">
              <span className="kg-yt">{YT_ICON}</span>
              <div>
                <strong>Talha Speaks AI</strong>
                <span>@Talhaspeaksai on YouTube</span>
              </div>
            </div>
            <div className="kg-steps">
              <a className="kg-btn kg-btn--red" href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
                1. Subscribe on YouTube
              </a>
              <button type="button" className="kg-btn kg-btn--dark" onClick={() => setStep("email")}>
                2. I subscribed, verify
              </button>
            </div>
            <p className="kg-fine">Free forever. No payment and no account. You will only be asked for your email next.</p>
          </>
        )}

        {step === "email" && (
          <>
            <span className="kg-badge">Last step</span>
            <h2 id="kg-title">Enter your email to unlock</h2>
            <p className="kg-lead">
              We will send your welcome email and the free resources there.
              {res ? <> You are unlocking <strong>{res.title}</strong>.</> : null}
            </p>
            <form className="kg-form" onSubmit={submit} noValidate>
              <label>
                Email address
                <input type="email" inputMode="email" autoComplete="email" autoFocus required maxLength={254} placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error} />
              </label>
              <input className="kg-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
              {error ? <p className="kg-notice" role="alert">{error}</p> : null}
              <button type="submit" className="kg-btn kg-btn--dark" disabled={busy}>
                {busy ? "Unlocking…" : "Unlock for free"}
              </button>
              <button type="button" className="kg-btn kg-btn--ghost" onClick={() => setStep("subscribe")}>
                Back
              </button>
            </form>
            <p className="kg-fine">
              By continuing you agree to the <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>. You can unsubscribe from emails at any time.
            </p>
          </>
        )}

        {step === "done" && (
          <>
            <span className="kg-badge kg-badge--ok">Unlocked</span>
            <h2 id="kg-title">{res ? "You are in. It is all yours." : "Thanks for subscribing"}</h2>
            <p className="kg-lead">{res ? <>Click <strong>{res.title}</strong> again to use it.</> : "Go back to any resource and use it."}</p>
            <button type="button" className="kg-btn kg-btn--dark" onClick={onClose}>
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** An external link that only opens for verified subscribers (everyone else sees the subscribe popup). */
export function GatedLink({ href, gate, children, ...rest }: { href: string; gate: GateResource; children: ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { guard, notify } = useGate();
  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        guard(gate, () => {
          // No "noopener" feature string here: with it window.open always returns null, so success could not be detected.
          const tab = window.open(href, "_blank");
          if (tab) tab.opener = null;
          else notify("Your browser blocked the new tab. Click again to open it.");
        });
      }}
    >
      {children}
    </a>
  );
}

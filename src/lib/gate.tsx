// Subscriber gate for the resources pages: view freely, but copying / opening links needs a verified YouTube subscription.
// Verification happens on the server (Google OAuth: youtube.readonly + basic name/email). The browser only holds a signed 30-day cookie.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./gate.css";

export const CHANNEL_HANDLE_URL = "https://www.youtube.com/@Talhaspeaksai";
const SUBSCRIBE_URL = `${CHANNEL_HANDLE_URL}?sub_confirmation=1`;

export type GateResource = { id: string; title: string };
type Step = "subscribe" | "done";

type Ctx = { guard: (r: GateResource, action: () => void) => void };
const GateContext = createContext<Ctx>({ guard: (_r, action) => action() });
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

  const ctx = useMemo(() => ({ guard }), [guard]);

  return (
    <GateContext.Provider value={ctx}>
      {children}
      {open && typeof document !== "undefined" ? createPortal(<GateModal state={open} onClose={() => setOpen(null)} />, document.body) : null}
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

function GateModal({ state, onClose }: { state: { step: Step; res: GateResource | null; notice?: string }; onClose: () => void }) {
  const { step, res, notice } = state;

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

  const verify = () => {
    if (res) sessionStorage.setItem("kl_pending", JSON.stringify(res));
    const q = new URLSearchParams({ return: window.location.pathname });
    if (res) {
      q.set("resource", res.id);
      q.set("title", res.title);
    }
    window.location.href = `/api/auth/google/start?${q}`;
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
              <button type="button" className="kg-btn kg-btn--dark" onClick={verify}>
                2. I subscribed, verify
              </button>
            </div>
            <p className="kg-fine">
              Verification uses Google sign-in. We read your subscription list (read-only) plus your name and email so we can send you updates and run giveaways. We never see your password, never post anything, and do not keep Google access.
            </p>
          </>
        )}

        {step === "done" && (
          <>
            <span className="kg-badge kg-badge--ok">Subscription verified</span>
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
  const { guard } = useGate();
  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        guard(gate, () => {
          if (!window.open(href, "_blank", "noopener,noreferrer")) window.location.href = href;
        });
      }}
    >
      {children}
    </a>
  );
}

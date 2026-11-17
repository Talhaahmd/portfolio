// Subscriber gate for the resources pages: view freely, but copying / opening links needs a verified YouTube subscription.
// Verification happens on the server (Google OAuth, youtube.readonly). The browser only ever holds a signed 30-day cookie.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./gate.css";

export const CHANNEL_HANDLE_URL = "https://www.youtube.com/@Talhaspeaksai";
const SUBSCRIBE_URL = `${CHANNEL_HANDLE_URL}?sub_confirmation=1`;

export type GateResource = { id: string; title: string };
type Step = "subscribe" | "form" | "done";
type Identity = { name: string; email: string };

type Ctx = { guard: (r: GateResource, action: () => void) => void };
const GateContext = createContext<Ctx>({ guard: (_r, action) => action() });
export const useGate = () => useContext(GateContext);

const readJson = <T,>(k: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const writeJson = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* private mode */
  }
};

const MESSAGES: Record<string, string> = {
  notsub: "We could not find a subscription to Talha Speaks AI on that Google account. Subscribe below, then verify again.",
  private: "Your YouTube subscriptions are private, so we cannot see them. Make them public in YouTube settings (Privacy), then verify again.",
  denied: "Permission was not granted. Verification needs read-only access to your subscription list. You can try again any time.",
  error: "Something went wrong while checking. Please try again in a moment.",
};

const YT_ICON = (
  <svg width="22" height="16" viewBox="0 0 24 17" aria-hidden="true">
    <path fill="currentColor" d="M23.5 2.7a3 3 0 0 0-2.1-2.1C19.5 0 12 0 12 0S4.5 0 2.6.6A3 3 0 0 0 .5 2.7C0 4.6 0 8.5 0 8.5s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 12.1V4.9l6.2 3.6-6.2 3.6Z" />
  </svg>
);

export function GateProvider({ children }: { children: ReactNode }) {
  const [verified, setVerified] = useState(false);
  const [open, setOpen] = useState<{ step: Step; res: GateResource | null; notice?: string; action?: () => void } | null>(null);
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

  const claim = useCallback(async (r: GateResource, who: Identity): Promise<{ ok: boolean; entryId?: string; status?: number }> => {
    try {
      const resp = await fetch("/api/entry", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" },
        body: JSON.stringify({ name: who.name, email: who.email, resource: r.id, title: r.title }),
      });
      if (!resp.ok) return { ok: false, status: resp.status };
      const data = (await resp.json()) as { entryId?: string };
      claimed.current.add(r.id);
      writeJson("kl_claimed", [...claimed.current]);
      return { ok: true, entryId: data.entryId };
    } catch {
      return { ok: false };
    }
  }, []);

  // On load: restore claimed list, check the cookie, and handle the return from Google (?yt=...)
  useEffect(() => {
    claimed.current = new Set(readJson<string[]>("kl_claimed", []));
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
      const who = readJson<Identity | null>("kl_identity", null);
      if (pending && who) {
        claim(pending, who).then((r) => showToast(r.ok ? `Verified! "${pending!.title}" unlocked. Click it again to use it.` : "Verified! Click again to continue."));
      } else {
        setOpen(pending ? { step: "form", res: pending } : { step: "done", res: null });
      }
    } else if (MESSAGES[yt]) {
      setOpen({ step: "subscribe", res: pending, notice: MESSAGES[yt] });
    }
  }, [claim, showToast]);

  const guard = useCallback(
    (r: GateResource, action: () => void) => {
      if (!verifiedRef.current) return setOpen({ step: "subscribe", res: r });
      if (claimed.current.has(r.id)) return action();
      const who = readJson<Identity | null>("kl_identity", null);
      if (who) {
        claim(r, who).then((res) => {
          if (res.ok) action();
          else if (res.status === 401) {
            setVerified(false);
            setOpen({ step: "subscribe", res: r, notice: "Your verification expired. Please verify again." });
          } else showToast("Could not unlock this right now. Please try again.");
        });
        return;
      }
      setOpen({ step: "form", res: r, action });
    },
    [claim, showToast],
  );

  const ctx = useMemo(() => ({ guard }), [guard]);

  return (
    <GateContext.Provider value={ctx}>
      {children}
      {open && typeof document !== "undefined"
        ? createPortal(
            <GateModal
              state={open}
              onClose={() => setOpen(null)}
              onClaimed={(entryId, who) => {
                writeJson("kl_identity", who);
                const a = open.action;
                setOpen({ step: "done", res: open.res, notice: entryId });
                if (a) a();
              }}
              claim={claim}
              onExpired={() => {
                setVerified(false);
                setOpen({ step: "subscribe", res: open.res, notice: "Your verification expired. Please verify again." });
              }}
            />,
            document.body,
          )
        : null}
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

function GateModal({
  state, onClose, onClaimed, claim, onExpired,
}: {
  state: { step: Step; res: GateResource | null; notice?: string };
  onClose: () => void;
  onClaimed: (entryId: string, who: Identity) => void;
  claim: (r: GateResource, who: Identity) => Promise<{ ok: boolean; entryId?: string; status?: number }>;
  onExpired: () => void;
}) {
  const { step, res, notice } = state;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [trap, setTrap] = useState("");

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
    const ret = window.location.pathname;
    window.location.href = `/api/auth/google/start?return=${encodeURIComponent(ret)}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!res || busy) return;
    if (trap) return onClose();
    setBusy(true);
    setErr("");
    const r = await claim(res, { name: name.trim(), email: email.trim() });
    setBusy(false);
    if (r.ok && r.entryId) return onClaimed(r.entryId, { name: name.trim(), email: email.trim() });
    if (r.status === 401) return onExpired();
    setErr(r.status === 400 ? "Please enter your name and a valid email." : "Could not save your entry. Please try again.");
  };

  return (
    <div className="kg-overlay" onClick={onClose}>
      <div className="kg-modal" role="dialog" aria-modal="true" aria-labelledby="kg-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="kg-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {step === "subscribe" && (
          <>
            <span className="kg-badge">Subscribers only</span>
            <h2 id="kg-title">This is exclusive for subscribers</h2>
            <p className="kg-lead">
              {res ? <>To unlock <strong>{res.title}</strong>, subscribe to the channel, then verify.</> : "Subscribe to the channel, then verify to unlock every resource."} It is free and takes a minute.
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
              Verification uses Google sign-in with read-only access to your subscription list. We never see your password or post anything, and we do not keep Google access.
            </p>
          </>
        )}

        {step === "form" && (
          <>
            <span className="kg-badge kg-badge--ok">Subscription verified</span>
            <h2 id="kg-title">One last step</h2>
            <p className="kg-lead">{res ? <>Enter your details to unlock <strong>{res.title}</strong>.</> : "Enter your details to continue."}</p>
            <form onSubmit={submit} className="kg-form">
              <label>
                Name
                <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} autoComplete="name" />
              </label>
              <label>
                Email
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={160} autoComplete="email" />
              </label>
              <input className="kg-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name="website" />
              {err ? <p className="kg-notice">{err}</p> : null}
              <button type="submit" className="kg-btn kg-btn--dark" disabled={busy}>
                {busy ? "Saving..." : "Unlock"}
              </button>
              <p className="kg-fine">We store your name, email and the resource you unlocked so we can send you updates and run giveaways. No account or password.</p>
            </form>
          </>
        )}

        {step === "done" && (
          <>
            <span className="kg-badge kg-badge--ok">Unlocked</span>
            <h2 id="kg-title">{res ? "You are in" : "Subscription verified"}</h2>
            <p className="kg-lead">
              {res ? <>Click <strong>{res.title}</strong> again to use it.</> : "Go back to any resource and use it."}
              {notice && notice.startsWith("KL-") ? <> Your entry ID is <code>{notice}</code>.</> : null}
            </p>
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

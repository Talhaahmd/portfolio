import { useEffect, useMemo, useState } from "react";

type Entry = { entry_id: string; name: string; email: string; resource: string; resource_title: string | null; created_at: string };

// Admin dashboard: sign in with the admin Google account, view, filter, export and delete entries.
type PageOpt = { slug: string; name: string; path: string; videoId: string; title: string; autoAnnounced: boolean };
type Campaign = { id: string; page_name: string; title: string; wave_done: number; next_wave_at: string | null; status: string; created_at: string };
type MailInfo = { configured: boolean; connected: boolean; account: string | null; subscribers: { active: number; unsubscribed: number }; pages?: PageOpt[]; campaigns?: Campaign[] };
const MAIL_MESSAGES: Record<string, string> = {
    connected: "Mailbox connected. You can now send a test email.",
    notconfigured: "Add MS_CLIENT_ID, MS_TENANT_ID and MS_CLIENT_SECRET in Vercel first, then redeploy.",
    wrongaccount: "You signed in with a different Microsoft account. Sign in as the sender mailbox.",
    denied: "Microsoft sign-in was cancelled or refused.",
    state: "Security check failed. Please try again.",
    tokenfail: "Microsoft did not return a refresh token. Check the app permissions (offline_access, Mail.Send) and try again.",
    error: "Something went wrong connecting the mailbox.",
};

function MailPanel() {
    const [info, setInfo] = useState<MailInfo | null>(null);
    const [msg, setMsg] = useState(MAIL_MESSAGES[new URLSearchParams(typeof window !== "undefined" ? window.location.search : "").get("mail") || ""] || "");
    const [busy, setBusy] = useState(false);
    useEffect(() => {
        fetch("/api/admin/mail").then((r) => r.json()).then(setInfo).catch(() => {});
    }, []);
    const [pick, setPick] = useState(false);
    const [slug, setSlug] = useState("");
    const reload = () => fetch("/api/admin/mail").then((r) => r.json()).then(setInfo).catch(() => {});
    const post = (body: Record<string, unknown>) => fetch("/api/admin/mail", { method: "POST", headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" }, body: JSON.stringify(body) });
    const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString() : "");
    const sendNewVideo = async () => {
        const page = info?.pages?.find((p) => p.slug === slug);
        if (!page || !info) return;
        const n = info.subscribers.active;
        const warn = page.autoAnnounced ? "\n\nNote: this video was already announced to subscribers by the automatic check." : "";
        if (!window.confirm(`Send "${page.title}" to ${n} subscriber${n === 1 ? "" : "s"} now?\n\nThe same email goes out again after 24 hours, and once more 3 days after that.${warn}`)) return;
        setBusy(true);
        setMsg("Sending...");
        try {
            let r = await post({ action: "campaign-start", slug });
            let j = await r.json();
            if (!r.ok) throw new Error(j.error === "already_running" ? "This page already has a campaign running. Cancel it below first." : j.error || String(r.status));
            let sent = j.sent || 0;
            let guard = 0;
            while (j.pending && guard++ < 40) {
                setMsg(`Sending... ${sent} sent so far`);
                r = await post({ action: "campaign-run" });
                j = await r.json();
                if (!r.ok) break;
                sent += j.sent || 0;
            }
            setMsg(`Done. Round 1 sent to ${sent} subscriber${sent === 1 ? "" : "s"}. Round 2 follows in 24 hours, round 3 three days after that.`);
            setPick(false);
            reload();
        } catch (e) {
            setMsg(`Failed: ${(e as Error).message}`);
        }
        setBusy(false);
    };
    const testNewVideo = async () => {
        setBusy(true);
        setMsg("");
        const r = await post({ action: "campaign-test", slug });
        const j = await r.json().catch(() => ({}));
        setMsg(r.ok ? `Test email sent to ${j.to}.` : `Failed: ${j.error || r.status}`);
        setBusy(false);
    };
    const cancel = async (id: string) => {
        if (!window.confirm("Cancel the remaining rounds of this campaign?")) return;
        await post({ action: "campaign-cancel", id });
        reload();
    };
    const act = async (action: "test" | "test-video" | "announce") => {
        setBusy(true);
        setMsg("");
        try {
            const r = await fetch("/api/admin/mail", { method: "POST", headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" }, body: JSON.stringify({ action }) });
            const j = await r.json();
            setMsg(r.ok ? (action === "test" || action === "test-video" ? `Test email sent to ${j.to}.` : `Announcements: ${j.note || (j.sent || j.failed ? `${j.sent} sent, ${j.failed} failed${j.pending ? ", more pending" : ""}` : "no new videos found")}.`) : `Failed: ${j.error || r.status}${j.detail ? ` (${j.detail})` : ""}`);
        } catch {
            setMsg("Request failed.");
        }
        setBusy(false);
    };
    const btn = { padding: "10px 16px", background: "#111", color: "#fff", borderRadius: 10, border: 0, cursor: "pointer" } as const;
    return (
        <section style={{ border: "1px solid #ddd", borderRadius: 14, padding: 18, marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, margin: "0 0 8px" }}>Email (Microsoft 365)</h2>
            <p style={{ margin: "0 0 12px", opacity: 0.8 }}>
                {!info ? "Loading..." : !info.configured ? "Not configured: add the MS_* variables in Vercel." : info.connected ? `Connected as ${info.account}.` : "Configured, but the mailbox is not connected yet."}
                {info ? ` Subscribers: ${info.subscribers.active} active, ${info.subscribers.unsubscribed} unsubscribed.` : ""}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a href="/api/mail/connect" style={{ ...btn, textDecoration: "none" }}>{info?.connected ? "Reconnect mailbox" : "Connect mailbox"}</a>
                <button type="button" style={btn} disabled={busy || !info?.connected} onClick={() => act("test")}>Send welcome test to me</button>
                <button type="button" style={{ ...btn, background: "#FF5A1F" }} disabled={busy || !info?.connected} onClick={() => setPick((v) => !v)}>Send New Video email</button>
                <button type="button" style={btn} disabled={busy || !info?.connected} onClick={() => act("announce")}>Check for new videos now</button>
            </div>
            {pick ? (
                <div style={{ marginTop: 16, padding: 16, background: "#fafafa", border: "1px solid #eee", borderRadius: 12 }}>
                    <strong>Which page's video do you want to send?</strong>
                    <div style={{ display: "grid", gap: 8, margin: "12px 0" }}>
                        {(info?.pages || []).map((p) => (
                            <label key={p.slug} style={{ display: "flex", alignItems: "center", gap: 12, padding: 10, border: `2px solid ${slug === p.slug ? "#FF5A1F" : "#e5e5e5"}`, borderRadius: 10, background: "#fff", cursor: "pointer" }}>
                                <input type="radio" name="nv-page" checked={slug === p.slug} onChange={() => setSlug(p.slug)} />
                                <img src={`https://i.ytimg.com/vi/${p.videoId}/mqdefault.jpg`} alt="" width={96} height={54} style={{ borderRadius: 6, objectFit: "cover" }} />
                                <span>
                                    <strong>{p.name}</strong>
                                    <br />
                                    <span style={{ fontSize: 13, opacity: 0.75 }}>{p.title}</span>
                                    {p.autoAnnounced ? <span style={{ fontSize: 12, color: "#b45309" }}> (already announced automatically)</span> : null}
                                </span>
                            </label>
                        ))}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        <button type="button" style={btn} disabled={busy || !slug} onClick={testNewVideo}>Send me a test</button>
                        <button type="button" style={{ ...btn, background: "#FF5A1F" }} disabled={busy || !slug} onClick={sendNewVideo}>
                            Send to {info?.subscribers.active ?? 0} subscribers
                        </button>
                    </div>
                    <p style={{ fontSize: 13, opacity: 0.7, margin: "10px 0 0" }}>Each send repeats automatically: right now, again after 24 hours, then again 3 days later. People who unsubscribe are skipped.</p>
                </div>
            ) : null}
            {info?.campaigns?.length ? (
                <div style={{ marginTop: 16, overflowX: "auto" }}>
                    <strong>New video emails</strong>
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8, fontSize: 14 }}>
                        <thead>
                            <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                                <th style={{ padding: 6 }}>Page</th>
                                <th style={{ padding: 6 }}>Started</th>
                                <th style={{ padding: 6 }}>Progress</th>
                                <th style={{ padding: 6 }}>Next send</th>
                                <th />
                            </tr>
                        </thead>
                        <tbody>
                            {info.campaigns.map((c) => (
                                <tr key={c.id} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: 6 }}>{c.page_name}</td>
                                    <td style={{ padding: 6 }}>{when(c.created_at)}</td>
                                    <td style={{ padding: 6 }}>{c.status === "cancelled" ? "Cancelled" : c.status === "done" ? "Done (3 of 3)" : `Round ${c.wave_done} of 3`}</td>
                                    <td style={{ padding: 6 }}>{c.status === "active" ? (c.wave_done === 0 ? "Now" : when(c.next_wave_at)) : ""}</td>
                                    <td style={{ padding: 6 }}>{c.status === "active" ? <button type="button" onClick={() => cancel(c.id)} style={{ border: 0, background: "none", color: "#b91c1c", cursor: "pointer" }}>Cancel</button> : null}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : null}
            {msg ? <p style={{ margin: "12px 0 0" }}>{msg}</p> : null}
        </section>
    );
}

export default function AdminEntriesPage() {
    const [state, setState] = useState<"loading" | "signin" | "ready" | "error">("loading");
    const [rows, setRows] = useState<Entry[]>([]);
    const [q, setQ] = useState("");
    const [res, setRes] = useState("all");
    const forbidden = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("yt") === "forbidden";

    useEffect(() => {
        const m = document.createElement("meta");
        m.name = "robots";
        m.content = "noindex,nofollow";
        document.head.appendChild(m);
        document.title = "Entries | Admin";
        return () => m.remove();
    }, []);

    const load = () =>
        fetch("/api/admin/entries")
            .then(async (r) => {
                if (r.status === 401) return setState("signin");
                if (!r.ok) return setState("error");
                setRows(((await r.json()) as { entries: Entry[] }).entries);
                setState("ready");
            })
            .catch(() => setState("error"));
    useEffect(() => {
        load();
    }, []);

    const resources = useMemo(() => [...new Set(rows.map((r) => r.resource_title || r.resource))].sort(), [rows]);
    const shown = rows.filter(
        (r) =>
            (res === "all" || (r.resource_title || r.resource) === res) &&
            (!q || `${r.name} ${r.email} ${r.entry_id}`.toLowerCase().includes(q.toLowerCase())),
    );
    const del = async (id: string) => {
        if (!window.confirm(`Delete entry ${id}?`)) return;
        await fetch(`/api/admin/entries?id=${id}`, { method: "DELETE", headers: { "X-Requested-With": "klarus" } });
        setRows((x) => x.filter((r) => r.entry_id !== id));
    };

    return (
        <main className="container" style={{ padding: "140px 16px 80px", maxWidth: 1100 }}>
            <h1 style={{ fontSize: 36, fontWeight: 600, marginBottom: 20 }}>Subscriber entries</h1>
            {state === "loading" && <p>Loading...</p>}
            {state === "error" && <p>Could not load entries. Check the Supabase table and environment variables.</p>}
            {state === "signin" && (
                <div>
                    {forbidden ? <p style={{ color: "#b00020" }}>That Google account is not the admin account.</p> : null}
                    <a className="at-btn" href="/api/auth/google/start?mode=admin&return=/admin/entries">Sign in with Google</a>
                </div>
            )}
            {state === "ready" && (
                <>
                    <MailPanel />
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16, alignItems: "center" }}>
                        <input placeholder="Search name, email or ID" value={q} onChange={(e) => setQ(e.target.value)} style={{ padding: "10px 14px", border: "1px solid #ccc", borderRadius: 10, minWidth: 240 }} />
                        <select value={res} onChange={(e) => setRes(e.target.value)} style={{ padding: "10px 14px", border: "1px solid #ccc", borderRadius: 10 }}>
                            <option value="all">All resources</option>
                            {resources.map((r) => (
                                <option key={r}>{r}</option>
                            ))}
                        </select>
                        <a href="/api/admin/entries?format=csv" style={{ padding: "10px 16px", background: "#111", color: "#fff", borderRadius: 10 }}>Export CSV</a>
                        <span style={{ opacity: 0.7 }}>{shown.length} of {rows.length} entries · {new Set(rows.map((r) => r.email)).size} people</span>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                            <thead>
                                <tr style={{ textAlign: "left", borderBottom: "2px solid #111" }}>
                                    {["Entry ID", "Name", "Email", "Resource", "Date", ""].map((h) => (
                                        <th key={h} style={{ padding: "8px 10px" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {shown.map((r) => (
                                    <tr key={r.entry_id} style={{ borderBottom: "1px solid #e5e5e5" }}>
                                        <td style={{ padding: "8px 10px", fontFamily: "monospace" }}>{r.entry_id}</td>
                                        <td style={{ padding: "8px 10px" }}>{r.name}</td>
                                        <td style={{ padding: "8px 10px" }}>{r.email}</td>
                                        <td style={{ padding: "8px 10px" }}>{r.resource_title || r.resource}</td>
                                        <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>{new Date(r.created_at).toLocaleString()}</td>
                                        <td style={{ padding: "8px 10px" }}><button type="button" onClick={() => del(r.entry_id)} style={{ border: 0, background: "none", color: "#b00020", cursor: "pointer" }}>Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </main>
    );
}

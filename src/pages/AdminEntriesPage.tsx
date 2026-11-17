import { useEffect, useMemo, useState } from "react";

type Entry = { entry_id: string; name: string; email: string; resource: string; resource_title: string | null; created_at: string };

// Admin dashboard: sign in with the admin Google account, view, filter, export and delete entries.
type MailInfo = { configured: boolean; connected: boolean; account: string | null; subscribers: { active: number; unsubscribed: number } };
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
    const act = async (action: "test" | "announce") => {
        setBusy(true);
        setMsg("");
        try {
            const r = await fetch("/api/admin/mail", { method: "POST", headers: { "Content-Type": "application/json", "X-Requested-With": "klarus" }, body: JSON.stringify({ action }) });
            const j = await r.json();
            setMsg(r.ok ? (action === "test" ? `Test email sent to ${j.to}.` : `Announcements: ${j.note || `${j.sent} sent, ${j.failed} failed${j.pending ? " (more pending)" : ""}`}.`) : `Failed: ${j.error || r.status}${j.detail ? ` (${j.detail})` : ""}`);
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
                <button type="button" style={btn} disabled={busy || !info?.connected} onClick={() => act("test")}>Send test email to me</button>
                <button type="button" style={btn} disabled={busy || !info?.connected} onClick={() => act("announce")}>Check for new videos now</button>
            </div>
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

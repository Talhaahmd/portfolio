import { useEffect, useMemo, useState } from "react";

type Entry = { entry_id: string; name: string; email: string; resource: string; resource_title: string | null; created_at: string };

// Admin dashboard: sign in with the admin Google account, view, filter, export and delete entries.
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

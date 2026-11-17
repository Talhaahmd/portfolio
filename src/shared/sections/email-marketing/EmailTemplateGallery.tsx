import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CATEGORIES, TEMPLATES, type EmailTemplate } from "./templates";
import "./email-marketing.css";

// Hero images are hosted with the site. Previews load them from the current origin; copied HTML points at the live site so it works anywhere.
const PUBLIC_BASE = "https://www.klarus.io/assets/email-templates/";
const previewBase = () => `${window.location.origin}/assets/email-templates/`;

/** Copies synchronously inside the click first (works in every browser), then falls back to the async Clipboard API. */
function copyText(text: string): Promise<boolean> {
    try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) return Promise.resolve(true);
    } catch {
        /* try the async API */
    }
    return navigator.clipboard ? navigator.clipboard.writeText(text).then(() => true, () => false) : Promise.resolve(false);
}

/** Renders the template inside a scaled, script-free iframe once the card scrolls near the viewport. */
function LivePreview({ template }: { template: EmailTemplate }) {
    const wrap = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [scale, setScale] = useState(0.5);

    useEffect(() => {
        const el = wrap.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setScale(el.clientWidth / 600));
        ro.observe(el);
        // Mount the iframe near the viewport and unmount it again when far away, so only a handful of previews are alive at once
        const io = new IntersectionObserver((entries) => setVisible(entries[0].isIntersecting), { rootMargin: "500px" });
        io.observe(el);
        return () => {
            ro.disconnect();
            io.disconnect();
        };
    }, []);

    // Thumbnails skip the web-font stylesheet so they paint instantly; the copied HTML and the full preview keep it
    const html = useMemo(() => (visible ? template.build(previewBase()).replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/, "") : ""), [visible, template]);
    return (
        <div className="em-preview" ref={wrap}>
            {visible ? (
                <iframe
                    title={`${template.name} email preview`}
                    srcDoc={html}
                    sandbox="allow-same-origin"
                    tabIndex={-1}
                    scrolling="no"
                    style={{ transform: `scale(${scale})` }}
                />
            ) : (
                <span className="em-preview__ph" aria-hidden="true" />
            )}
        </div>
    );
}

type View = "desktop" | "mobile" | "code";

function PreviewModal({ template, onClose, onCopy, copied, startView = "desktop" }: { template: EmailTemplate; onClose: () => void; onCopy: () => void; copied: boolean; startView?: View }) {
    const [view, setView] = useState<View>(startView);
    const codeRef = useRef<HTMLTextAreaElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const html = useMemo(() => template.build(previewBase()), [template]);
    const code = useMemo(() => template.build(PUBLIC_BASE), [template]);

    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        if (startView === "code") window.setTimeout(() => codeRef.current?.focus(), 50);
        else closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose, startView]);

    return createPortal(
        <div className="em-modal" role="dialog" aria-modal="true" aria-label={`${template.name} preview`} onClick={onClose}>
            <div className="em-modal__box" onClick={(e) => e.stopPropagation()}>
                <div className="em-modal__bar">
                    <div className="em-modal__title">
                        <strong>{template.name}</strong>
                        <span>{template.category}</span>
                    </div>
                    <div className="em-modal__tools">
                        <div className="em-seg" role="group" aria-label="Preview mode">
                            {(["desktop", "mobile", "code"] as View[]).map((v) => (
                                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                                    {v === "code" ? "Code" : v === "mobile" ? "Mobile" : "Desktop"}
                                </button>
                            ))}
                        </div>
                        <button type="button" className="em-btn em-btn--primary" onClick={onCopy}>
                            {copied ? "Copied!" : "Copy HTML"}
                        </button>
                        <button type="button" className="em-btn em-btn--ghost" onClick={onClose} ref={closeRef} aria-label="Close preview">
                            Close
                        </button>
                    </div>
                </div>
                <div className="em-modal__meta">
                    <span><b>Subject</b> {template.subject}</span>
                    <span><b>Preheader</b> {template.preheader}</span>
                    <span><b>Tip</b> {template.tip}</span>
                </div>
                <div className="em-modal__stage">
                    {view === "code" ? (
                        <textarea
                            ref={codeRef}
                            className="em-code"
                            readOnly
                            value={code}
                            aria-label={`${template.name} HTML source`}
                            onFocus={(e) => e.currentTarget.select()}
                        />
                    ) : (
                        <iframe title={`${template.name} full preview`} srcDoc={html} sandbox="allow-same-origin" style={{ width: view === "mobile" ? 375 : 640 }} />
                    )}
                </div>
            </div>
        </div>,
        document.body,
    );
}

export default function EmailTemplateGallery() {
    const [filter, setFilter] = useState("All");
    const [open, setOpen] = useState<{ t: EmailTemplate; view: View } | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const timer = useRef<number>(0);

    const list = filter === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.category === filter);

    const copy = async (t: EmailTemplate) => {
        if (await copyText(t.build(PUBLIC_BASE))) {
            setCopiedId(t.id);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopiedId(null), 2200);
        } else {
            // Clipboard blocked: show the code, pre-selected, so it can be copied manually
            setOpen({ t, view: "code" });
        }
    };

    return (
        <section className="em-gallery pt-80 pb-120" aria-labelledby="em-gallery-title">
            <div className="container">
                <div className="em-head">
                    <p className="em-eyebrow">Free templates</p>
                    <h2 id="em-gallery-title">{TEMPLATES.length} email templates, ready to copy</h2>
                    <p className="em-lead">
                        Every template is mobile-optimized HTML built with tables and inline styles, so it renders in Gmail, Outlook and Apple Mail. Click <strong>Copy HTML</strong>, paste it into your email tool, then swap in your own text, links and images.
                    </p>
                    <ul className="em-notes">
                        <li>
                            Placeholders: company <code>Your Company</code>, email <code>yourcompany@company.com</code>, domain <code>company.com</code>.
                        </li>
                        <li>
                            Merge tags like <code>{"{{unsubscribe_url}}"}</code> and <code>{"{{first_name}}"}</code> work in most tools. Rename them to match yours.
                        </li>
                        <li>
                            Hero images are custom-made for these templates and hosted on this site, so the HTML works as soon as you paste it. Product photos come from <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">Pexels</a> (free to use). Swap both for your own before sending.
                        </li>
                    </ul>
                </div>

                <div className="em-filters" role="group" aria-label="Filter templates by category">
                    {CATEGORIES.map((c) => (
                        <button key={c} type="button" className="em-chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                            {c}
                            <span>{c === "All" ? TEMPLATES.length : TEMPLATES.filter((t) => t.category === c).length}</span>
                        </button>
                    ))}
                </div>

                <div className="em-grid">
                    {list.map((t) => (
                        <article className="em-card" key={t.id}>
                            <button type="button" className="em-card__thumb" onClick={() => setOpen({ t, view: "desktop" })} aria-label={`Preview ${t.name}`}>
                                <LivePreview template={t} />
                                <span className="em-card__hint">Preview</span>
                            </button>
                            <div className="em-card__body">
                                <span className="em-tag">{t.category}</span>
                                <h3>{t.name}</h3>
                                <p>{t.description}</p>
                                <p className="em-card__meta"><b>Subject</b> {t.subject}</p>
                                <p className="em-card__meta"><b>Best for</b> {t.bestFor}</p>
                                <div className="em-card__actions">
                                    <button type="button" className="em-btn em-btn--primary" onClick={() => copy(t)}>
                                        {copiedId === t.id ? "Copied!" : "Copy HTML"}
                                    </button>
                                    <button type="button" className="em-btn em-btn--ghost" onClick={() => setOpen({ t, view: "desktop" })}>
                                        Preview
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <p className="visually-hidden" aria-live="polite">
                    {copiedId ? `${TEMPLATES.find((t) => t.id === copiedId)?.name} HTML copied to clipboard` : ""}
                </p>
            </div>
            {open ? <PreviewModal key={open.t.id + open.view} template={open.t} startView={open.view} onClose={() => setOpen(null)} onCopy={() => copy(open.t)} copied={copiedId === open.t.id} /> : null}
        </section>
    );
}

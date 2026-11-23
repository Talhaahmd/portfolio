import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS, SERVICES, type Project } from "@/data/projects";
import Mockup from "./Mockup";
import "./Work.css";

const ARROW = (
  <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
    <path d="M1 6h15m0 0L11.5 1.5M16 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Row({ p, open, onToggle }: { p: Project; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li
      className={`wk-row ${open ? "is-open" : ""}`}
      style={{ "--accent": p.accent, "--on": p.onAccent } as React.CSSProperties}
    >
      <button type="button" className="wk-head" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="wk-name">{p.name}</span>
        <span className="wk-desc">{p.description}</span>
        <span className="wk-meta">
          <span className="wk-tags">
            {p.tags.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </span>
          <span className="wk-loc">Client: {p.client}</span>
        </span>
        <span className="wk-toggle" aria-hidden="true" />
      </button>

      <div id={id} className="wk-panel" role="region" aria-label={`${p.name} preview`}>
        <div className="wk-panel__inner">
          <div className="wk-strip">
            {([0, 1, 2] as const).map((v) =>
              p.images?.[v] ? (
                <img key={v} className="wk-shot" src={p.images[v]} alt={p.imageAlts?.[v] ?? `${p.name} screen ${v + 1}`} width={1600} height={806} loading="lazy" decoding="async" />
              ) : (
                <Mockup key={v} accent={p.accent} variant={v} label={`${p.name} screen ${v + 1}`} />
              ),
            )}
          </div>
          <p className="wk-case">
            <Link to={`/portfolio/${p.slug}`}>
              View case study {ARROW}
            </Link>
            <Link to="/contact">
              Start a similar project {ARROW}
            </Link>
          </p>
        </div>
      </div>
    </li>
  );
}

type WorkListProps = {
  /** Only show these project slugs, in this order (used on the home page) */
  slugs?: string[];
  /** Show the Filters bar (the portfolio page does, the home page does not) */
  filters?: boolean;
};

export default function WorkList({ slugs, filters = true }: WorkListProps) {
  const base = slugs ? slugs.map((sl) => PROJECTS.find((p) => p.slug === sl)).filter((p): p is Project => !!p) : PROJECTS;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [active, setActive] = useState<string[]>([]);
  const [openSlug, setOpenSlug] = useState<string | null>(base[0]?.slug ?? null);

  const shown = active.length === 0 ? base : base.filter((p) => p.tags.some((s) => active.includes(s)));
  const toggleFilter = (s: string) => setActive((a) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]));

  return (
    <section className="wk-section" aria-label="Selected projects">
      <div className="container-fluid px-3 px-lg-5">
        {filters && (
        <div className="wk-filters">
          <button type="button" className="wk-filters__btn" aria-expanded={filtersOpen} aria-controls="wk-filter-panel" onClick={() => setFiltersOpen((v) => !v)}>
            <span>
              Filters{active.length > 0 ? ` (${active.length})` : ""}
            </span>
            <span className={`wk-plus ${filtersOpen ? "is-x" : ""}`} aria-hidden="true" />
          </button>
          <div id="wk-filter-panel" className={`wk-filters__panel ${filtersOpen ? "is-open" : ""}`}>
            <div className="wk-filters__inner">
              <ul>
                {SERVICES.map((s) => (
                  <li key={s}>
                    <label className="wk-check">
                      <input type="checkbox" checked={active.includes(s)} onChange={() => toggleFilter(s)} />
                      <span aria-hidden="true" />
                      {s}
                    </label>
                  </li>
                ))}
              </ul>
              {active.length > 0 && (
                <button type="button" className="wk-clear" onClick={() => setActive([])}>
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
        )}

        {shown.length === 0 ? (
          <p className="wk-empty">No projects match those filters yet.</p>
        ) : (
          <ul className="wk-list">
            {shown.map((p) => (
              <Row key={p.slug} p={p} open={openSlug === p.slug} onToggle={() => setOpenSlug(openSlug === p.slug ? null : p.slug)} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

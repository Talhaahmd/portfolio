import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { SITE_URL, absUrl } from "@/seo/site";
import { PROJECTS, paragraphs } from "@/data/projects";
import BlogHero from "@/shared/sections/blog/BlogHero";
import Mockup from "@/shared/sections/work/Mockup";
import WorkCta from "@/shared/sections/work/WorkCta";
import NotFoundPage from "@/pages/NotFoundPage";
import "@/shared/sections/work/Work.css";

export default function ProjectPage() {
  const { slug } = useParams();
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFoundPage />;
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const url = absUrl(`/portfolio/${p.slug}`);
  const style = { "--accent": p.accent, "--on": p.onAccent } as React.CSSProperties;

  return (
    <div style={style}>
      <PageMeta
        title={p.seoTitle}
        description={p.metaDescription}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            name: p.title,
            description: p.description,
            url,
            genre: p.category,
            creator: { "@id": `${SITE_URL}/#person` },
            about: p.client,
          },
        ]}
      />
      <BlogHero
        small
        title={p.title}
        description={p.challengeSummary}
        tag={p.category}
        trail={[{ label: "Portfolio", to: "/portfolio" }, { label: p.name }]}
        showSocials={false}
      />

      <div className="container-fluid px-3 px-lg-5" style={{ paddingTop: 40 }}>
        <dl className="cs-facts">
          <div>
            <dt>Client</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>{p.tags.join(", ")}</dd>
          </div>
          <div>
            <dt>Studio</dt>
            <dd>{p.studio}</dd>
          </div>
        </dl>

        <div className="cs-shots">
          {p.images?.[0] ? (
            <img className="cs-shot" src={p.images[0]} alt={p.imageAlts?.[0] ?? `${p.name} screenshot`} width={1600} height={806} decoding="async" fetchPriority="high" />
          ) : (
            <div className="cs-shot">
              <Mockup accent={p.accent} variant={0} label={`${p.name} main screen`} />
            </div>
          )}
        </div>

        {p.imageNote && <p className="cs-note">{p.imageNote}</p>}

        <div className="cs-body">
          {p.stats && (
            <ul className="cs-stats" aria-label="Key numbers">
              {p.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          )}
          <section className="cs-block">
            <span className="cs-kicker">01 · The challenge</span>
            <h2>{p.challengeSummary}</h2>
            {paragraphs(p.challenge).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
          <section className="cs-block">
            <span className="cs-kicker">02 · The solution</span>
            <h2>What we built</h2>
            {paragraphs(p.solution).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        </div>

        <nav className="cs-pn" aria-label="More projects">
          <div className="cs-pn-grid">
            <Link to={`/portfolio/${prev.slug}`} rel="prev">
              <small>← Previous project</small>
              <strong>{prev.name}</strong>
            </Link>
            <Link to={`/portfolio/${next.slug}`} rel="next" className="is-next">
              <small>Next project →</small>
              <strong>{next.name}</strong>
            </Link>
          </div>
        </nav>
      </div>
      <WorkCta />
    </div>
  );
}

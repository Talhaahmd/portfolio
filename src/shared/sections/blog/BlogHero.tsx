// Blog hero: same look as the Resources hero (grid backdrop, tag, big H1, byline links)
import SocialLinks from "@/shared/elements/SocialLinks";
import "@/shared/elements/Breadcrumbs.css";
import { Link } from "react-router-dom";

type Crumb = { label: string; to?: string };

export function BlogCrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="tbc">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        {trail.map((c, i) =>
          c.to ? (
            <li key={c.label}>
              <Link to={c.to}>{c.label}</Link>
            </li>
          ) : (
            <li key={c.label} aria-current={i === trail.length - 1 ? "page" : undefined}>
              {c.label}
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

type Props = {
  title: string;
  description: string;
  trail: Crumb[];
  tag?: string;
  byline?: React.ReactNode;
  small?: boolean;
  showSocials?: boolean;
  children?: React.ReactNode;
};

export default function BlogHero({ title, description, trail, tag = "Talha Speaks AI", byline, small, showSocials = true, children }: Props) {
  return (
    <div className="bg-neutral-50">
      <div className="container-2200 pt-140 p-relative z-0">
        <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-n1 opacity-10">
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              className={i === 3 ? "position-relative h-100 border-r border-dark/01 md:border-none" : "position-relative h-100 overflow-hidden d-md-block border-dark/01"}
            />
          ))}
        </div>
        <div className="pb-60">
          <div className="container-fluid px-3 px-lg-5">
            <div className="text-center mx-auto z-index-2 p-relative" style={{ maxWidth: small ? 1100 : "100%" }}>
              <BlogCrumbs trail={trail} />
              <span className="category-tag mb-30">
                <span className="dot" />
                {tag}
              </span>
              <h1
                className="fw-600 lh-1 mb-30"
                style={{ fontSize: small ? "clamp(2rem, 5vw, 4.25rem)" : "clamp(2.75rem, 8vw, 9rem)", letterSpacing: "-0.04em", lineHeight: small ? 1.08 : 1 }}
              >
                {title}
              </h1>
              <p className="fz-lg neutral-900 mx-auto mb-30" style={{ maxWidth: 760, opacity: 0.8 }}>
                {description}
              </p>
              {byline}
              {showSocials && (
                <div className="d-flex justify-content-center">
                  <SocialLinks variant="labeled" />
                </div>
              )}
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

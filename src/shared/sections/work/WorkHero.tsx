import { BlogCrumbs } from "@/shared/sections/blog/BlogHero";
import "@/shared/elements/Breadcrumbs.css";
import "./Work.css";

export default function WorkHero() {
  return (
    <div className="wk-hero">
      <div className="wk-hero__grid" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} />
        ))}
      </div>
      <div className="container-fluid px-3 px-lg-5">
        <div className="wk-hero__inner">
          <BlogCrumbs trail={[{ label: "Portfolio" }]} />
          <span className="category-tag mb-30">
            <span className="dot" />
            Selected work
          </span>
          <h1>Work for businesses ready for what&apos;s next.</h1>
          <p className="wk-sub">
            A selection of AI automations, websites and content workflows built for clinics, agencies and creators at moments of change.
          </p>
        </div>
      </div>
    </div>
  );
}

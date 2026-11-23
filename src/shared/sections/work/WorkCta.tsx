import { Link } from "react-router-dom";
import "./Work.css";

const ARROW = (
  <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
    <path d="M1 6h15m0 0L11.5 1.5M16 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function WorkCta() {
  return (
    <section className="wk-cta" aria-labelledby="wk-cta-title">
      <div className="container-fluid px-3 px-lg-5">
        <div className="wk-cta__grid">
          <Link to="/ai-websites" className="wk-card wk-card--photo">
            <img src="/assets/imgs/pages/webp-images/hero-orange.webp" alt="Talha, founder of Talha Speaks AI, in profile against an orange background" width={1200} height={940} loading="lazy" decoding="async" />
            <small>
              <span>Services</span>
              <span aria-hidden="true">{ARROW}</span>
            </small>
            <div className="wk-photo-copy">
              <h2>AI automations and Sales engineering for growing businesses</h2>
            </div>
          </Link>
          <Link to="/contact" className="wk-card wk-card--light">
            <small>
              <span>It&apos;s time to build</span>
              <span aria-hidden="true">{ARROW}</span>
            </small>
            <div className="wk-card-foot">
              <strong id="wk-cta-title">Start a Project</strong>
              <span className="wk-contact">Contact me {ARROW}</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

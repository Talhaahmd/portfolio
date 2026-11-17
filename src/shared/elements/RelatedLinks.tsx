import { Link, useLocation } from "react-router-dom";
import { canonicalPath } from "@/seo/site";
import "./Breadcrumbs.css";

const ALL = [
  { to: "/about", img: "about", title: "About Talha" },
  { to: "/90-days-roadmap", img: "roadmap", title: "90 Days Roadmap" },
  { to: "/claude-skills", img: "skills", title: "Claude Skills for Freelancers" },
  { to: "/ai-websites", img: "websites", title: "AI Websites" },
  { to: "/lead-generation", img: "leads", title: "Lead Generation" },
  { to: "/email-marketing", img: "email", title: "Email Marketing" },
  { to: "/resources", img: "motion", title: "Claude Motion Graphics" },
];

// "Keep exploring" cards: internal links to the other pages (current page excluded).
export default function RelatedLinks() {
  const here = canonicalPath(useLocation().pathname);
  return (
    <section className="tbc-related" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title">Keep exploring</h2>
        <div className="tbc-related__grid">
          {ALL.filter((l) => l.to !== here).map((l) => (
            <Link key={l.to} to={l.to} className="tbc-related__card">
              <img src={`/assets/related/${l.img}.jpg`} alt="" width={1000} height={600} loading="lazy" decoding="async" />
              <strong>{l.title}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

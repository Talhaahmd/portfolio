import { Link, useLocation } from "react-router-dom";
import { canonicalPath } from "@/seo/site";
import "./Breadcrumbs.css";

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

// Resource pages only. Thumbnails are the YouTube videos used on each page (same style as the home page resource cards).
const ALL = [
  { to: "/90-days-roadmap", img: thumb("z9LbYi_YeOU"), title: "Your 90 Days Roadmap" },
  { to: "/ai-engineer-roadmap", img: thumb("oRgTRvOpwy4"), title: "AI Engineer Roadmap" },
  { to: "/resources", img: thumb("I1t-e21brR8"), title: "Claude Motion Graphics" },
  { to: "/claude-skills", img: thumb("V9xPG7KTbbI"), title: "Claude Skills for Freelancers" },
  { to: "/ai-websites", img: thumb("z9LbYi_YeOU"), title: "AI Websites" },
  { to: "/lead-generation", img: thumb("hSNBZ6rMn6o"), title: "LinkedIn Lead Generation" },
  { to: "/email-marketing", img: thumb("5BzJjlostn8"), title: "Email Marketing" },
  { to: "/get-clients-with-instagram", img: thumb("o_47sa6OiGc"), title: "Get Clients with Instagram" },
];

// "Keep exploring" cards: the other resource pages (current page excluded).
export default function RelatedLinks() {
  const here = canonicalPath(useLocation().pathname);
  return (
    <section className="tbc-related" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title">Keep exploring</h2>
        <div className="tbc-related__grid">
          {ALL.filter((l) => l.to !== here).map((l) => (
            <Link key={l.to} to={l.to} className="tbc-related__card">
              <img src={l.img} alt={l.title} width={600} height={338} loading="lazy" decoding="async" />
              <strong>{l.title}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

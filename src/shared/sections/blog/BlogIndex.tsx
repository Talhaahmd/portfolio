import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { postUrl, type BlogPost } from "@/lib/blog";
import { formatDate } from "@/seo/site";
import "./Blog.css";

const day = (iso: string) => iso.slice(0, 10);

function Meta({ p }: { p: BlogPost }) {
  return (
    <div className="bl-meta">
      <time dateTime={day(p.published_at)}>{formatDate(day(p.published_at))}</time>
      <span>{p.reading_minutes} min read</span>
    </div>
  );
}

export default function BlogIndex({ posts }: { posts: BlogPost[] }) {
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [first, ...rest] = shown;

  return (
    <section className="bl-list" aria-label="Blog posts">
      <div className="container">
        <ul className="bl-filters" aria-label="Filter by category">
          {cats.map((c) => (
            <li key={c}>
              <button type="button" className={`bl-chip ${c === cat ? "is-on" : ""}`} aria-pressed={c === cat} onClick={() => setCat(c)}>
                {c}
              </button>
            </li>
          ))}
        </ul>

        {!first ? (
          <p className="bl-empty">No posts in this category yet.</p>
        ) : (
          <>
            <Link to={postUrl(first.slug)} className="bl-feature">
              <img src={first.cover_image} alt={first.title} width={1080} height={1350} decoding="async" />
              <div>
                <span className="bl-badge">Latest · {first.category}</span>
                <h2>{first.title}</h2>
                <p>{first.excerpt}</p>
                <Meta p={first} />
              </div>
            </Link>
            <div className="bl-grid">
              {rest.map((p) => (
                <Link key={p.slug} to={postUrl(p.slug)} className="bl-card">
                  <img src={p.cover_image} alt={p.title} width={1080} height={1350} loading="lazy" decoding="async" />
                  <div className="bl-card-body">
                    <span className="bl-badge">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <Meta p={p} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

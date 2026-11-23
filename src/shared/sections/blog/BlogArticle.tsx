import { Link } from "react-router-dom";
import { postUrl, type BlogPost } from "@/lib/blog";
import { formatDate, SOCIALS } from "@/seo/site";
import SocialLinks from "@/shared/elements/SocialLinks";
import VideoSection from "@/shared/sections/resources/VideoSection";
import "./Blog.css";

const day = (iso: string) => iso.slice(0, 10);
const INSTAGRAM_COMMUNITY = "https://www.instagram.com/channel/F9Qy78l22J3o8yXw/";

export function Byline({ p }: { p: BlogPost }) {
  return (
    <p className="tbc-byline">
      By <Link to="/about">Talha</Link> · Published <time dateTime={day(p.published_at)}>{formatDate(day(p.published_at))}</time> · Updated{" "}
      <time dateTime={day(p.updated_at)}>{formatDate(day(p.updated_at))}</time> · {p.reading_minutes} min read
    </p>
  );
}

export function Cover({ p }: { p: BlogPost }) {
  return (
    <div className="container-fluid px-3 px-lg-5 pb-30 pt-30">
      <figure className="ba-cover">
        <img src={p.cover_image} alt={p.title} width={1080} height={1350} fetchPriority="high" decoding="async" />
      </figure>
    </div>
  );
}

export default function BlogArticle({ p, prev, next }: { p: BlogPost; prev?: BlogPost; next?: BlogPost }) {
  return (
    <>
      <article className="container">
        <div className="ba-wrap">
          <p className="ba-lead">{p.excerpt}</p>
          {p.body.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((t) => {
                // FAQ entries are stored as "Question? Answer." in one paragraph
                const q = s.heading === "Frequently asked questions" ? t.indexOf("? ") : -1;
                return q > 0 ? (
                  <p key={t}>
                    <strong>{t.slice(0, q + 1)}</strong> {t.slice(q + 2)}
                  </p>
                ) : (
                  <p key={t}>{t}</p>
                );
              })}
              {s.bullets.length > 0 && (
                <ul className="ba-list">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {s.image && (
                <figure className="ba-fig">
                  <img src={s.image.src} alt={s.image.alt} width={1080} height={1350} loading="lazy" decoding="async" />
                </figure>
              )}
            </section>
          ))}

          <ul className="ba-tags" aria-label="Topics">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          {p.sources.length > 0 && (
            <aside className="ba-sources" aria-labelledby="sources-title">
              <h2 id="sources-title">Sources and further reading</h2>
              <ul>
                {p.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>

      {/* "Know more": same video block as the Resources pages */}
      <div className="ba-more container">
        <h2 style={{ fontSize: "clamp(1.6rem,2.6vw,2.2rem)", fontWeight: 600, letterSpacing: "-0.025em", margin: "30px 0 8px" }}>Want every detail? Watch the full video</h2>
        <p style={{ opacity: 0.75, maxWidth: 640, margin: "0 auto 26px" }}>
          This post is a short written version of one of my YouTube videos. The video has the full walkthrough, live demos and the details that did not fit here.
        </p>
      </div>
      <VideoSection
        videoId={p.video_id}
        tag="Watch in detail"
        title={p.video_title}
        text="Everything in this post comes from this video. Watch it to see the full process step by step, with real examples and the exact tools used."
        bullets={["The complete walkthrough, start to finish", "Real numbers and live examples", "New videos every week on the channel"]}
      />

      <section className="ba-connect container" aria-labelledby="connect-title">
        <h2 id="connect-title">Connect with Talha</h2>
        <p>Follow along for new posts, videos and free resources on Claude, AI services and landing international clients.</p>
        <div className="d-flex justify-content-center">
          <SocialLinks variant="labeled" />
        </div>
        <div className="ba-extra">
          <a href={`${SOCIALS.youtube}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
            Subscribe on YouTube
          </a>
          <a href={INSTAGRAM_COMMUNITY} target="_blank" rel="noopener noreferrer">
            Join the Instagram community
          </a>
          <Link to="/portfolio">See my projects</Link>
          <Link to="/resources">Free resources</Link>
        </div>
      </section>

      <nav className="ba-pn container" aria-label="More posts">
        <div className="ba-pn-grid">
          {prev ? (
            <Link to={postUrl(prev.slug)} rel="prev">
              <img src={prev.cover_image} alt="" width={84} height={105} loading="lazy" />
              <span>
                <small>← Read previous</small>
                <strong>{prev.title}</strong>
              </span>
            </Link>
          ) : (
            <span className="ba-pn-spacer" />
          )}
          {next ? (
            <Link to={postUrl(next.slug)} rel="next" className="is-next">
              <span>
                <small>Read next →</small>
                <strong>{next.title}</strong>
              </span>
              <img src={next.cover_image} alt="" width={84} height={105} loading="lazy" />
            </Link>
          ) : (
            <span className="ba-pn-spacer" />
          )}
        </div>
        <p className="ba-all">
          <Link to="/blog">← All posts</Link>
        </p>
      </nav>
    </>
  );
}

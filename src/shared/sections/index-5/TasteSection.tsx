import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./TasteSection.css";

const ARROW = (
    <svg width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden="true">
        <path d="M1 6h15m0 0L11.5 1.5M16 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/** Ribbed wave of vertical bars in the site's orange, fading upwards. Animates only while visible, and is static for reduced motion. */
function Wave() {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const el = wrap.current;
        const cv = canvas.current;
        if (!el || !cv) return;
        const ctx = cv.getContext("2d");
        if (!ctx) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let w = 0;
        let h = 0;
        let raf = 0;
        let visible = false;

        const size = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = el.clientWidth;
            h = el.clientHeight;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const draw = (t: number) => {
            ctx.clearRect(0, 0, w, h);
            const pitch = w < 600 ? 14 : 22;
            const barW = w < 600 ? 5 : 8;
            const n = Math.ceil(w / pitch) + 1;
            for (let i = 0; i < n; i++) {
                const x = i * pitch + 6;
                const u = i / n;
                // two slow travelling sines give a soft ribbed wave
                const wave = 0.5 + 0.28 * Math.sin(u * 5.2 + t * 0.00032) + 0.16 * Math.sin(u * 11 - t * 0.0005);
                const top = h * (1 - wave) * 0.78;
                const g = ctx.createLinearGradient(0, top, 0, h);
                g.addColorStop(0, "rgba(255,90,31,0)");
                g.addColorStop(0.55, "rgba(255,90,31,0.55)");
                g.addColorStop(1, "rgba(214,60,10,0.95)");
                ctx.fillStyle = g;
                ctx.fillRect(x, top, barW, h - top);
            }
        };

        const loop = (t: number) => {
            if (!visible) return;
            draw(t);
            raf = requestAnimationFrame(loop);
        };

        size();
        draw(0);
        const io = new IntersectionObserver(
            ([e]) => {
                visible = e.isIntersecting;
                cancelAnimationFrame(raf);
                if (visible && !reduce) raf = requestAnimationFrame(loop);
            },
            { threshold: 0 },
        );
        io.observe(el);
        const ro = new ResizeObserver(() => {
            size();
            draw(performance.now());
        });
        ro.observe(el);
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            ro.disconnect();
        };
    }, []);

    return (
        <div className="tz__wave" ref={wrap} aria-hidden="true">
            <canvas ref={canvas} />
        </div>
    );
}

export default function TasteSection() {
    return (
        <section className="tz" aria-labelledby="tz-title">
            <div className="tz__inner">
                <div className="tz__label at_fade_anim" data-delay="0.05">
                    <i />
                    <span>Projects &amp; results</span>
                    <span>/</span>
                </div>
                <h2 id="tz-title" className="tz__title at_fade_anim" data-delay="0.1">
                    Good is easier to make, taste is harder to fake.
                </h2>

                <div className="tz__line" />

                <div className="tz__stats">
                    <div className="at_fade_anim" data-delay="0.15">
                        <strong className="tz__num">
                            10<em>+</em>
                        </strong>
                        <p className="tz__desc">
                            <b>Independent projects delivered</b> across AI automation, sales engineering, marketplaces and enterprise software.
                        </p>
                        <Link className="tz__link" to="/portfolio">
                            View the projects {ARROW}
                        </Link>
                    </div>
                    <div className="at_fade_anim" data-delay="0.25">
                        <strong className="tz__num">
                            18,000<em>+</em>
                        </strong>
                        <p className="tz__desc">
                            <b>Community members</b> learning Claude, AI automation and how to land international clients.
                        </p>
                        <a className="tz__link" href="https://www.instagram.com/channel/F9Qy78l22J3o8yXw/" target="_blank" rel="noopener noreferrer">
                            Join the community {ARROW}
                        </a>
                    </div>
                </div>

                <div className="tz__all at_fade_anim" data-delay="0.3">
                    <Link className="tz__link" to="/contact">
                        Let&apos;s work together {ARROW}
                    </Link>
                </div>
            </div>
            <Wave />
        </section>
    );
}

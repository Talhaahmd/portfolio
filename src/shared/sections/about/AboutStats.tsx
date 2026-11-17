import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import "./about.css";

const STATS = [
    { count: 3, suffix: "", label: "AI mobile apps as CTO", desc: "Each one scaled past 10,000 users." },
    { count: 2, suffix: "", label: "Global tech stages", desc: "Global AI Show in Abu Dhabi (2025) and GITEX in Dubai (2026)." },
    { count: 3, suffix: "", label: "Certifications", desc: "One IEEE, one PMI and one Global AI certification." },
];

export default function AboutStats() {
    return (
        <section className="sec-4-about bg-neutral-50 pt-120 pb-120 mt-120" aria-labelledby="ab-stats-title">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4">
                        <p className="ab-eyebrow">In numbers</p>
                        <h2 id="ab-stats-title" className="reveal-text mb-0">
                            <RevealText>Figures that tell a story</RevealText>
                        </h2>
                    </div>
                    <div className="col-lg-7 ms-lg-auto pt-lg-0 pt-60">
                        <div className="cart-stats">
                            {STATS.map((s) => (
                                <div key={s.label} className="cart-stats__item">
                                    <div className="cart-stats__item-title">
                                        <p className="fz-ds-1 fw-500 cart-stats__item-number text-nowrap mb-0">
                                            <OdometerCounter count={s.count} suffix={s.suffix} />
                                        </p>
                                        <p className="fw-500 mb-0 h6">{s.label}</p>
                                    </div>
                                    <div className="cart-stats__item-content">
                                        <p className="mb-0 fz-font-lg fw-500 neutral-900">{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

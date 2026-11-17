import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import "./about.css";

const LINKEDIN = "https://www.linkedin.com/in/muhammad-talha50/";

// Finished roles and events first (by end date), roles that are still going ("Present") last.
const MILESTONES = [
    {
        year: "Jun – Sep 2024",
        title: "Software Engineer, UX Huts",
        desc: "Designed intuitive user interfaces and conducted code updates for Python-based applications.",
    },
    {
        year: "2025",
        title: "Global AI Representation, Abu Dhabi",
        desc: "Represented at the Global AI Show in Abu Dhabi.",
    },
    {
        year: "2026",
        title: "GITEX Exhibitor, Dubai",
        desc: "Exhibited at GITEX in Dubai.",
    },
    {
        year: "Jan 2025 – Nov 2026",
        title: "Customer Success Manager, Integriti Pvt Ltd",
        desc: "Drove client retention strategies and oversaw onboarding to ensure seamless product adoption.",
    },
    {
        year: "Nov 2024 – Present",
        title: "Accounts Associate, Klarus AI",
        desc: "Managing client accounts, invoicing and financial records, and supporting day-to-day operations for AI-powered solutions.",
    },
    {
        year: "Aug 2025 – Present",
        title: "Founder, Talhaspeaksai",
        desc: "Building and scaling an AI-focused venture, overseeing product strategy, partnerships and growth.",
    },
];

export default function AboutJourney() {
    return (
        <section className="sec-3-about pt-60" aria-labelledby="ab-journey-title">
            <div className="container">
                <div className="row align-items-end g-4">
                    <div className="col-lg-6 col-md-8">
                        <p className="ab-eyebrow">Career</p>
                        <h2 id="ab-journey-title" className="reveal-text mb-0">
                            <RevealText>My journey</RevealText>
                        </h2>
                    </div>
                    <div className="col-lg-3 col-md-4 ms-auto d-flex justify-content-lg-end">
                        <Link className="at-btn z-index-1" to="/contact">
                            Get in touch
                        </Link>
                    </div>
                </div>
            </div>
            <div className="container pt-60">
                <div className="row">
                    <div className="col-12">
                        <div className="card-award-2-list ab-journey">
                            {MILESTONES.map((m) => (
                                <div key={m.title} className="card-award-2 scroll-move-up">
                                    <a className="card-award-2-link ab-journey__link" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label={`${m.title}: view on LinkedIn`}>
                                        <span className="card-award-2-year">{m.year}</span>
                                        <div className="card-award-2-content">
                                            <h3 className="card-award-2-title h6">{m.title}</h3>
                                            <p className="card-award-2-desc mb-0">{m.desc}</p>
                                        </div>
                                        <span className="ab-journey__arrow" aria-hidden="true">
                                            ↗
                                        </span>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

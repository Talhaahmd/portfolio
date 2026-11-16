import Marquee from "@/shared/elements/SafeMarquee";
import RevealText from "@/shared/effects/RevealText";
import SocialLinks from "@/shared/elements/SocialLinks";
import Breadcrumbs from "@/shared/elements/Breadcrumbs";
import "@/shared/elements/Breadcrumbs.css";
import "./about.css";

const CLIENTS = ["Two Pakistani banks", "Coca-Cola Pakistan", "Puma Petroleums", "Wusuq", "PetSmart", "SaaS companies", "Startups", "Enterprise teams"];

export default function AboutHero() {
    return (
        <section className="sec-1-about pt-150 border-bottom-100 overflow-hidden">
            <div className="container">
                <Breadcrumbs current="About" />
                <div className="row g-4 align-items-end">
                    <div className="col-xxl-9 col-lg-8">
                        <h1 className="section-title d-flex fw-600 lh-1 fz-200 reveal-text mb-0">
                            <RevealText>
                                About Talha<sup>®</sup>
                            </RevealText>
                        </h1>
                    </div>
                    <div className="col-xxl-3 col-lg-4 ms-auto pb-4">
                        <SocialLinks variant="labeled" />
                    </div>
                </div>

                <div className="row pt-60">
                    <div className="col-12">
                        <div className="ab-banner">
                            <div className="ab-banner__text">
                                <div className="ab-banner__eyebrow">AI engineer · Entrepreneur · Lahore, Pakistan</div>
                                <div className="ab-banner__title">Building AI products, intelligent automations and scalable software, and sharing the work on YouTube.</div>
                            </div>
                            <img className="ab-banner__img" src="/assets/imgs/pages/webp-images/Hero image.webp" alt="Talha, AI engineer and founder of Talha Speaks AI" width={550} height={850} />
                        </div>
                    </div>
                    <div className="col-12 pt-80 pb-60" aria-label="Clients and teams Talha has worked with">
                        <Marquee speed={40} gradient={false} pauseOnHover={false}>
                            <div className="ab-clients">
                                {CLIENTS.map((c) => (
                                    <span key={c}>{c}</span>
                                ))}
                                <i />
                            </div>
                        </Marquee>
                    </div>
                </div>
            </div>
        </section>
    );
}

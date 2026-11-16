import { Link } from "react-router-dom";
import SocialLinks from "@/shared/elements/SocialLinks";
import "./about.css";

export default function AboutCta() {
    return (
        <section className="pt-120 pb-120" aria-labelledby="ab-cta-title">
            <div className="container">
                <div className="ab-cta">
                    <h2 id="ab-cta-title">Let&apos;s build something intelligent.</h2>
                    <p>
                        I&apos;m open to collaborating with SaaS companies, startups and businesses looking to build AI-powered products, develop custom software, implement intelligent automation, or improve their operations with AI.
                    </p>
                    <div className="ab-cta__row">
                        <Link className="ab-cta__btn" to="/contact">
                            Contact me
                        </Link>
                        <a className="ab-link" href="mailto:muhammad.talha@klarus.io">
                            muhammad.talha@klarus.io
                        </a>
                    </div>
                    <div className="pt-40">
                        <SocialLinks light />
                    </div>
                </div>
            </div>
        </section>
    );
}

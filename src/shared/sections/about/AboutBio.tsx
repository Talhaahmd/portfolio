import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import "./about.css";

export default function AboutBio() {
    return (
        <section className="ab-bio pt-120 pb-60" aria-labelledby="ab-bio-title">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-5">
                        <p className="ab-bio__eyebrow">Who I am</p>
                        <h2 id="ab-bio-title">
                            <RevealText>Software engineer, AI builder, curious about what AI can really do.</RevealText>
                        </h2>
                    </div>
                    <div className="col-lg-6 ms-lg-auto">
                        <p>
                            I&apos;m Talha, an AI engineer and entrepreneur from Lahore, Pakistan. I&apos;m a software engineer, AI builder, and someone who has been obsessed with figuring out what AI can actually do in the real world.
                        </p>
                        <p>
                            Over the last two years I&apos;ve worked with some incredible companies and teams, building software and AI systems that solve real business problems. I&apos;ve also led three AI mobile applications as CTO, each scaling past 10,000 users.
                        </p>
                        <p>
                            My clients span fintech and enterprise, including two Pakistani banks, Coca-Cola Pakistan, Puma Petroleums, Wusuq and PetSmart, where I helped design system architectures and deliver technology that actually gets used. Beyond these, I&apos;ve collaborated with startups, SaaS companies and established businesses across North America, Europe, the Middle East and Pakistan, helping them build digital products, implement AI solutions, automate workflows and drive business growth.
                        </p>
                        <p>
                            I share what I build, along with free resources, on YouTube at{" "}
                            <a href="https://www.youtube.com/@Talhaspeaksai" target="_blank" rel="noopener noreferrer">
                                @Talhaspeaksai
                            </a>
                            . Want to work together? <Link to="/contact">Get in touch</Link>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

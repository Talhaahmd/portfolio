import RevealText from "@/shared/effects/RevealText";
import "./about.css";

const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a className="ab-o" href={href} target="_blank" rel="noopener noreferrer">
        {children}
    </a>
);

export default function AboutBio() {
    return (
        <section className="ab-bio pt-60 pb-60" aria-labelledby="ab-bio-title">
            <div className="container">
                <div className="row g-4 g-lg-5">
                    <div className="col-lg-5">
                        <p className="ab-bio__eyebrow">Who I am</p>
                        <h2 id="ab-bio-title">
                            <RevealText>Software Engineer, AI Founder &amp; Entrepreneur.</RevealText>
                        </h2>
                        <p className="ab-bio__sub">Building AI solutions that help businesses grow, automate, and scale.</p>
                    </div>
                    <div className="col-lg-6 ms-lg-auto">
                        <p>
                            I&apos;m Talha, an AI engineer and entrepreneur from Lahore, Pakistan. I spend most of my time building software, experimenting with AI, exploring new technologies, and figuring out how to turn ideas into products that solve real problems.
                        </p>
                        <p>
                            I&apos;ve led the development of three AI-powered mobile applications as CTO, each growing to over 10,000 users. I&apos;ve also worked on technology and AI initiatives for organizations across fintech, enterprise, e-commerce, and SaaS, including two Pakistani banks, <L href="https://www.coca-cola.com/pk/en">Coca-Cola Pakistan</L>, <L href="https://www.pumapakistan.com/en">Puma Petroleums</L>,{" "}
                            <L href="https://wusuq.com/">Wusuq</L>, <L href="https://www.petsmart.com/">PetSmart</L>, <L href="https://ustahub.net/">Ustahub</L>, and <L href="https://www.housecallpro.com/">Housecall Pro</L>.
                        </p>
                        <p>
                            But building isn&apos;t the only thing I&apos;m interested in. I&apos;m equally fascinated by how technology creates opportunities, how businesses grow, and how individuals can use AI to build products, launch businesses, and create new income streams.
                        </p>
                        <p>
                            That&apos;s also why I started <L href="https://www.youtube.com/@Talhaspeaksai">Talha Speaks AI</L>, where I share what I&apos;m building, the tools I&apos;m experimenting with, practical AI tutorials, and resources that help others put AI to work.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

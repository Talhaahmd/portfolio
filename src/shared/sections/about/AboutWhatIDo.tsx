import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import "./about.css";

const CARDS = [
    {
        n: "01",
        title: "AI engineering",
        text: "AI-powered products, agents and intelligent automation systems, including n8n workflows and Claude and OpenAI integrations.",
    },
    {
        n: "02",
        title: "Software development",
        text: "Scalable software and mobile apps, from system architecture to shipped product, including three AI mobile applications built as CTO.",
    },
    {
        n: "03",
        title: "Customer success and growth",
        text: "Client retention strategy and onboarding for SaaS products, so teams adopt the product smoothly and keep using it.",
    },
];

export default function AboutWhatIDo() {
    return (
        <section className="sec-2-about pt-60 pb-120" aria-labelledby="ab-do-title">
            <div className="container">
                <div className="row pb-60 align-items-end g-4">
                    <div className="col-lg-7">
                        <p className="ab-eyebrow">What I do</p>
                        <h2 id="ab-do-title" className="reveal-text mb-0">
                            <RevealText>Where AI engineering, software and business growth meet</RevealText>
                        </h2>
                    </div>
                    <div className="col-lg-3 ms-auto text-lg-center">
                        <p className="fz-ds-1 fw-500 mb-0 lh-1">
                            <OdometerCounter count={3} />
                        </p>
                        <p className="fw-500 mb-0 mt-2">AI mobile apps as CTO, each past 10,000 users</p>
                    </div>
                </div>
                <div className="ab-cards">
                    {CARDS.map((c) => (
                        <article className="ab-card" key={c.n}>
                            <span className="ab-card__n">{c.n}</span>
                            <h3>{c.title}</h3>
                            <p>{c.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

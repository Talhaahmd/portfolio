import Marquee from "@/shared/elements/SafeMarquee";
import "./about.css";

const P = (file: string, w: number, h: number, alt: string) => ({ src: `/assets/imgs/about/${file}.webp`, w, h, alt });

const PHOTOS = [
    P("klarus-ai-team-boardroom", 675, 900, "Talha and a Klarus AI colleague at a boardroom table with laptops"),
    P("klarus-ai-team-invoices", 900, 900, "Talha and a colleague holding Klarus AI invoices on a street"),
    P("talha-global-ai-show-abu-dhabi-2025", 675, 900, "Talha at the Global AI Show in Abu Dhabi, 2025"),
    P("talha-gitex-dubai-2026", 675, 900, "Talha at GITEX in Dubai, 2026"),
    P("talha-project-showcase-2025", 675, 900, "Talha with a colleague at Project Showcase 2025"),
    P("talha-working-remotely", 675, 900, "Talha working on his laptop by a window with mountain views"),
    P("klarus-ai-fieldwork-1", 605, 800, "Klarus AI fieldwork in Pakistan, photo 1"),
    P("klarus-ai-fieldwork-2", 724, 800, "Klarus AI fieldwork in Pakistan, photo 2"),
    P("klarus-ai-fieldwork-3", 696, 800, "Klarus AI fieldwork in Pakistan, photo 3"),
    P("klarus-ai-fieldwork-4", 800, 785, "Klarus AI fieldwork in Pakistan, photo 4"),
    P("klarus-ai-fieldwork-5", 793, 800, "Klarus AI fieldwork in Pakistan, photo 5"),
    P("talha-7-eleven-wall", 675, 900, "Talha standing in front of a 7-Eleven themed wall"),
];

export default function AboutGallery() {
    return (
        <section className="ab-gallery pt-120" aria-labelledby="ab-gallery-title">
            <div className="container">
                <p className="ab-eyebrow">From the field</p>
                <h2 id="ab-gallery-title" className="ab-gallery__cap h3">
                    Out in the field with Klarus AI
                </h2>
            </div>
            <Marquee speed={40} gradient={false} pauseOnHover={false}>
                {PHOTOS.map((p) => (
                    <img key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
                ))}
            </Marquee>
        </section>
    );
}

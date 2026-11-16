import Marquee from "@/shared/elements/SafeMarquee";
import "./about.css";

const PHOTOS = [1, 2, 3, 4, 5].map((n) => ({ src: `/assets/imgs/about/field-${n}.webp`, alt: `Ustahub fieldwork in Pakistan, photo ${n}` }));

export default function AboutGallery() {
    return (
        <section className="ab-gallery pt-120" aria-labelledby="ab-gallery-title">
            <div className="container">
                <p className="ab-eyebrow">From the field</p>
                <h2 id="ab-gallery-title" className="ab-gallery__cap h3">
                    Out in the field with Ustahub
                </h2>
            </div>
            <Marquee speed={40} gradient={false} pauseOnHover={false}>
                {PHOTOS.map((p) => (
                    <img key={p.src} src={p.src} alt={p.alt} height={300} loading="lazy" decoding="async" />
                ))}
            </Marquee>
        </section>
    );
}

import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import AiWebsitesGallery from "@/shared/sections/resources/AiWebsitesGallery";
import "@/shared/sections/resources/AiWebsitesGallery.css";
import { useGate } from "@/lib/gate";

const PROMPTS_URL = "/api/download?file=ai-websites-prompts";
const PROMPTS_GATE = { id: "ai-websites:prompts", title: "3D Website Prompts" };

export default function AiWebsitesPage() {
    const { guard } = useGate();
    return (
        <>
            <PageMeta
                title="AI Websites: Free Website Prompts"
                description="Browse 239 free AI website and hero designs with live previews, filter by category and open each prompt on MotionSites. Plus free 3D website prompts for ImagineArt and Claude."
            />
            <ResourcesHero
                title="AI Websites"
                description="A browsable library of free AI-designed websites and hero sections. Hover any design to watch it move, filter by category, and open the full prompt on MotionSites to build your own in minutes."
            />
            <VideoSection {...pageVideo("ai-websites")} tag="Full YouTube Guide"
                bullets={[
                    "Generate 3D product shots, scenes and motion with ImagineArt",
                    "Prompt Claude to turn them into a scroll-animated 3D website",
                    "Polish, ship and pitch the site to real brands",
                ]}
            />
            <section className="aw-rm">
                <div className="container-fluid px-3 px-lg-5">
                    <div className="aw-rm-box">
                        <div>
                            <h2>Download the Prompts</h2>
                            <p>Get every prompt from the video in one zip: the full ImagineArt and Claude build prompts for each 3D website, plus the sources and instructions to recreate them yourself.</p>
                        </div>
                        <div className="aw-rm-btns">
                            <a
                                href={PROMPTS_URL}
                                onClick={(e) => {
                                    e.preventDefault();
                                    // Subscribe + email gate first; the API also refuses without the unlock cookie.
                                    guard(PROMPTS_GATE, () => window.location.assign(PROMPTS_URL));
                                }}
                            >
                                Download prompts
                            </a>                        </div>
                    </div>
                </div>
            </section>
            <AiWebsitesGallery />
            <RelatedLinks />
        </>
    );
}

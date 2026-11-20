import RevealText from "@/shared/effects/RevealText";
import { ResourceList, type Resource } from "./RoadmapResources";

const DIAMOND_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="83" height="83" viewBox="0 0 83 83" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
            fill="currentColor"
        />
    </svg>
);

const img = (name: string) => `/assets/imgs/roadmap/${name}.svg`;

// Downloads are subscriber-only (same gate as the 90 Days Roadmap). The tool link and social profiles stay open.
export const INSTAGRAM_RESOURCES: Resource[] = [
    {
        number: "01",
        title: "Zernio",
        description:
            "Schedule your Instagram posts and set up comment-to-DM automations, so every comment can turn into a conversation.",
        href: "https://zernio.link/muhammad-talha",
        label: "Zernio",
        img: img("zernio"),
        imgLg: img("zernio"),
        gated: false,
    },
    {
        number: "02",
        title: "Client Checklist",
        description:
            "A step-by-step checklist to set up your profile, post consistently and move followers into client conversations.",
        href: "https://docs.google.com/spreadsheets/d/1TJfbLUZHQcq5pNUOHNF-LAd2IsU_CS8WV97g0GcOmNk/edit?usp=sharing",
        label: "Google Sheets",
        img: img("checklist"),
        imgLg: img("checklist"),
        gated: true,
        gateId: "instagram-clients:checklist",
    },
    {
        number: "03",
        title: "Complete Roadmap",
        description:
            "The full plan for getting clients with Instagram, from positioning and content to DMs and closing.",
        href: "https://drive.google.com/file/d/1hGvrEkJaUJw5nPv1ZInP0qR_Z41cRYxX/view?usp=sharing",
        label: "Google Drive",
        img: img("complete-roadmap"),
        imgLg: img("complete-roadmap"),
        gated: true,
        gateId: "instagram-clients:roadmap",
    },
    {
        number: "04",
        title: "Business Ideas",
        description:
            "Business ideas you can start and promote on Instagram to find your first paying clients.",
        href: "https://drive.google.com/file/d/1hGvrEkJaUJw5nPv1ZInP0qR_Z41cRYxX/view?usp=sharing",
        label: "Google Drive",
        img: img("business-ideas"),
        imgLg: img("business-ideas"),
        gated: true,
        gateId: "instagram-clients:business-ideas",
    },
    {
        number: "05",
        title: "Master Prompts",
        description:
            "Copy-and-paste Claude prompts for content ideas, captions, DM replies and client outreach.",
        href: "https://docs.google.com/document/d/1ABLlqF81nXuwyLVWtoBbDcLu8IZHWTx8mO-5Fuatn6c/edit?usp=sharing",
        label: "Google Docs",
        img: img("master-prompts"),
        imgLg: img("master-prompts"),
        gated: true,
        gateId: "instagram-clients:master-prompts",
    },
    {
        number: "06",
        title: "Connect with me",
        description: "Follow me on Instagram.",
        href: "https://www.instagram.com/talhaspeaksai/",
        label: "Instagram",
        img: img("instagram"),
        imgLg: img("instagram"),
        gated: false,
    },
    {
        number: "07",
        title: "Connect with me",
        description: "Connect with me on LinkedIn.",
        href: "https://www.linkedin.com/in/muhammad-talha50/",
        label: "LinkedIn",
        img: img("linkedin"),
        imgLg: img("linkedin"),
        gated: false,
    },
];

export default function InstagramResources() {
    return (
        <section className="home-2-section-7 pt-120 pb-120">
            <div className="container">
                <div className="row g-4 align-items-end">
                    <div className="col-12">
                        <h2 className="fw-500 fz-ds-1 mb-0">Resources to download.</h2>
                    </div>
                </div>

                <ResourceList items={INSTAGRAM_RESOURCES} />

                <div className="row">
                    <div className="col-lg-7 col-12 ms-auto pt-80">
                        <div className="award-description d-flex gap-5">
                            <div className="icon">{DIAMOND_SVG}</div>
                            <div className="content">
                                <h3 className="revert-text mb-0 reveal-text h5">
                                    <RevealText>
                                        Everything you need to turn Instagram followers into paying
                                        clients, in one place.
                                    </RevealText>
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

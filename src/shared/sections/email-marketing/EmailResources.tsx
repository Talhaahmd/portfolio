import { DRIVE_URL, ResourceList, type Resource } from "@/shared/sections/resources/RoadmapResources";
import "@/shared/sections/resources/resources-mobile.css";

// Free resources that go with the email marketing video. The GitHub and Drive links need a subscription; the community is open.
const ITEMS: Resource[] = [
    {
        number: "01",
        title: "Claude Skills",
        description: "The Claude skills and repo used in the video to generate B2B leads and write outreach and email campaigns faster.",
        href: "https://github.com/Talhaahmd/Lead-generation-b2b",
        label: "GitHub",
        img: "/assets/imgs/roadmap/claude-skills.svg",
        imgLg: "/assets/imgs/roadmap/claude-skills.svg",
        gateId: "email-marketing:claude-skills",
    },
    {
        number: "02",
        title: "90 Days Roadmap",
        description: "Your complete action plan covering skill development, real-world projects, portfolio building, CV optimization, LinkedIn, and international job applications.",
        href: DRIVE_URL,
        label: "Google Drive",
        img: "/assets/imgs/roadmap/roadmap.svg",
        imgLg: "/assets/imgs/roadmap/roadmap.svg",
        gateId: "roadmap:02",
    },
    {
        number: "03",
        title: "Join the Community",
        description: "Join the Instagram community channel for updates, resources, and conversations with others building remote careers.",
        href: "https://www.instagram.com/channel/F9Qy78l22J3o8yXw/",
        label: "Instagram",
        img: "/assets/imgs/roadmap/community.svg",
        imgLg: "/assets/imgs/roadmap/community.svg",
    },
];

export default function EmailResources() {
    return (
        <section className="home-2-section-7 pt-80 pb-60">
            <div className="container">
                <h2 className="fw-500 fz-ds-1 mb-0">Free resources.</h2>
                <ResourceList items={ITEMS} topPad={false} />
            </div>
        </section>
    );
}

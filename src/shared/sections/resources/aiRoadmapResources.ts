import { DRIVE_URL, RESOURCES, type Resource } from "./RoadmapResources";

const IMG = "/assets/imgs/roadmap";
const img = (name: string) => ({ img: `${IMG}/${name}.svg`, imgLg: `${IMG}/${name}.svg` });

// Community and social cards are the same ones the 90 days roadmap page uses.
const shared = (title: string, label: string): Resource => {
    const r = RESOURCES.find((x) => x.title === title && x.label === label);
    if (!r) throw new Error(`Missing shared resource: ${title} (${label})`);
    return r;
};

// Project repos are subscriber-only, like the downloads on the 90 days page. Everything else is open.
const project = (id: string) => ({ gated: true, gateId: `ai-roadmap:${id}`, label: "GitHub" });

const LIST: Omit<Resource, "number">[] = [
    {
        title: "90 Days Roadmap",
        description:
            "Start here: a 90 day plan to build in-demand skills, create projects, polish your CV and LinkedIn, and apply for international remote jobs.",
        href: DRIVE_URL,
        // Same Drive download and unlock as the roadmap card on the 90 days page.
        gated: true,
        gateId: "roadmap:02",
        label: "Google Drive",
        ...img("roadmap"),
    },
    {
        title: "Prompts",
        description:
            "The prompts used in the video: build instructions and follow-ups for LeadSpark, ClinicFlow and Clone Me, in one Word document.",
        href: "/api/download?file=ai-engineer-prompts",
        gated: true,
        gateId: "ai-roadmap:prompts",
        label: "Download",
        ...img("master-prompts"),
    },
    {
        title: "Lead Gen Project",
        description:
            "Beginner: LeadSpark, a sales and client acquisition workspace in plain HTML, CSS and JavaScript. A frontend demo covering lead discovery, scoring, outreach and pipeline.",
        href: "https://github.com/Talhaahmd/LeadGenSpark",
        ...project("leadgen"),
        ...img("complete-roadmap"),
    },
    {
        title: "Clinic SaaS Project",
        description:
            "Intermediate: ClinicFlow, a clinic management SaaS demo with a marketing site and a full portal for patients, appointments, leads and finances, running on sample data.",
        href: "https://github.com/Talhaahmd/ClinicManagement",
        ...project("clinic"),
        ...img("portfolio-clone"),
    },
    {
        title: "CloneMe Project",
        description:
            "Advanced: Clone Me, your digital twin. A React and Express app that reads your files, builds a source-linked profile of your work and answers questions about it.",
        href: "https://github.com/Talhaahmd/CloneMe_SelfCloneAI",
        ...project("cloneme"),
        ...img("master-prompts"),
    },
    {
        ...shared("Claude Skills You Need", "Claude Skills"),
        internal: false, // every card on this page opens in a new tab
        gated: false,
    },
    { ...shared("Join the Community", "Instagram"), description: "Join the Instagram community channel for updates, resources and conversations with others learning and building with AI.", gated: false },
    { ...shared("Connect with me", "Instagram"), gated: false },
    { ...shared("Connect with me", "LinkedIn"), gated: false },
    { ...shared("Watch on YouTube", "YouTube"), gated: false },
    { ...shared("Follow on X", "X"), gated: false },
    {
        title: "Any Questions?",
        description: "Stuck on a project, or not sure what to learn next? Send me a message.",
        href: "/contact",
        gated: false,
        label: "Contact",
        ...img("outreach"),
    },
];

export const AI_RESOURCES: Resource[] = LIST.map((r, i) => ({ ...r, number: String(i + 1).padStart(2, "0") }));

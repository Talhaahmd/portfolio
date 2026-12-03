// One entry per resource page that has a video. The pages read their video from here, and the admin "Send New Video email" button
// uses the same list. Adding a page? Add an entry here and it shows up in the admin picker automatically.
export type ResourcePage = {
  slug: string;
  /** Name shown in the admin picker */
  name: string;
  path: string;
  videoId: string;
  title: string;
  /** Short description (used under the title on the page and in the email) */
  text: string;
};

export const RESOURCE_PAGES: ResourcePage[] = [
  {
    slug: "ai-engineer-roadmap",
    name: "AI Engineer Roadmap",
    path: "/ai-engineer-roadmap",
    videoId: "oRgTRvOpwy4",
    title: "The Complete AI Engineer Roadmap",
    text: "Watch the complete walkthrough: the AI engineer roadmap, projects from beginner to advanced, how to build a SaaS and how to market it.",
  },
  {
    slug: "90-days-roadmap",
    name: "90 Days Roadmap",
    path: "/90-days-roadmap",
    videoId: "z9LbYi_YeOU",
    title: "Your 90 Day Roadmap to a Remote Job From Pakistan",
    text: "Watch the complete walkthrough of the 90-day plan: what to learn, which projects to build, how to set up your portfolio, CV and LinkedIn, and how to start applying to international remote jobs.",
  },
  {
    slug: "resources",
    name: "Motion Graphics",
    path: "/resources",
    videoId: "I1t-e21brR8",
    title: "Make Money Creating Motion Graphics With Claude Code",
    text: "Watch the complete step-by-step guide to turning Claude motion graphics into income: how to set up your tools, write prompts that work, and deliver videos clients will pay for.",
  },
  {
    slug: "claude-skills",
    name: "Claude Skills",
    path: "/claude-skills",
    videoId: "V9xPG7KTbbI",
    title: "I Tried 100+ Claude Skills And These 6 Will Make You RICH",
    text: "Watch the complete walkthrough of the six Claude skills worth learning, with the full setup and a clear look at how freelancers can use each one to win clients and earn more.",
  },
  {
    slug: "lead-generation",
    name: "LinkedIn Lead Generation",
    path: "/lead-generation",
    videoId: "hSNBZ6rMn6o",
    title: "How to Generate Leads With Claude and LinkedIn",
    text: "Watch the complete walkthrough: how to find the right prospects on LinkedIn, use Claude to research them and write outreach that gets replies, and build a repeatable lead generation routine.",
  },
  {
    slug: "email-marketing",
    name: "Email Marketing",
    path: "/email-marketing",
    videoId: "5BzJjlostn8",
    title: "Get UNLIMITED Leads for Cold Email With This Claude Skill",
    text: "Watch how to use a free Claude skill to find and organize unlimited B2B leads for cold email, then write the emails and send them with ready-made templates.",
  },
  {
    slug: "ai-websites",
    name: "AI Websites",
    path: "/ai-websites",
    videoId: "z9LbYi_YeOU",
    title: "Your 90 Day Roadmap to a Remote Job From Pakistan",
    text: "Watch the complete walkthrough of the 90-day plan: what to learn, which projects to build, how to set up your portfolio, CV and LinkedIn, and how to start applying to international remote jobs.",
  },
  {
    slug: "get-clients-with-instagram",
    name: "Get Clients with Instagram",
    path: "/get-clients-with-instagram",
    videoId: "o_47sa6OiGc",
    title: "How to Get Clients & Generate Leads on Instagram Using Claude AI & Zernio (A to Z Guide)",
    text: "Watch the complete A to Z guide to getting clients on Instagram: how to use Claude AI to plan your content, and Zernio to schedule posts and turn comments into conversations and leads.",
  },
];

/** videoId, title and text for a page's video section */
export const pageVideo = (slug: string) => {
  const p = RESOURCE_PAGES.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown resource page: ${slug}`);
  return { videoId: p.videoId, title: p.title, text: p.text };
};

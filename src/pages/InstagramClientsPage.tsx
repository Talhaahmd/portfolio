import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import { itemListSchema } from "@/seo/site";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import InstagramResources, { INSTAGRAM_RESOURCES } from "@/shared/sections/resources/InstagramResources";

export default function InstagramClientsPage() {
  return (
    <>
      <PageMeta
        title="Get Clients with Instagram"
        description="A step-by-step system to win clients with Instagram: checklist, complete roadmap, business ideas, master Claude prompts and the tool to automate your DMs."
        jsonLd={[itemListSchema("Get clients with Instagram resources", INSTAGRAM_RESOURCES.map((r) => ({ name: r.title, description: r.description })))]}
      />
      <ResourcesHero
        title="Get Clients with Instagram"
        subtitle="Generate leads and win clients on Instagram with Claude AI and Zernio"
        description="A complete A to Z system for getting clients on Instagram: create content with Claude AI, automate comments and DMs with Zernio, and turn conversations into paying clients, with the checklist, roadmap, business ideas and prompts to follow along."
      />
      <VideoSection {...pageVideo("get-clients-with-instagram")} tag="Full YouTube Guide"
        bullets={[
          "The full A to Z process for getting clients on Instagram",
          "Use Claude AI to plan and write content that attracts leads",
          "Automate comments and DMs with Zernio",
        ]}
      />
      <InstagramResources />
      <RelatedLinks />
    </>
  );
}

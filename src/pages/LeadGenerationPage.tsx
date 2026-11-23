import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import { itemListSchema } from "@/seo/site";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import RoadmapResources, { RESOURCES } from "@/shared/sections/resources/RoadmapResources";

export default function LeadGenerationPage() {
  return (
    <>
      <PageMeta
        title="Lead Generation With Claude and LinkedIn"
        description="Generate leads with Claude and LinkedIn: find the right prospects, write outreach that gets replies and turn chats into clients. Video guide included."
        jsonLd={[itemListSchema("Lead generation and roadmap resources", RESOURCES.map((r) => ({ name: r.title, description: r.description })))]}
      />
      <ResourcesHero
        title="LinkedIn Lead Generation"
        subtitle="Generate leads with Claude and LinkedIn"
        description="A practical guide to finding prospects on LinkedIn, using Claude to research them and write personal outreach, and turning those conversations into paying clients, without paying for a lead list."
      />
      <VideoSection {...pageVideo("lead-generation")} tag="Full YouTube Guide"
        bullets={[
          "Find and qualify prospects on LinkedIn",
          "Use Claude to research and personalise outreach",
          "Turn conversations into a steady stream of leads",
        ]}
      />
      <RoadmapResources />
      <RelatedLinks />
    </>
  );
}

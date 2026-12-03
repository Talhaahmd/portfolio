import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import { itemListSchema } from "@/seo/site";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import RoadmapResources from "@/shared/sections/resources/RoadmapResources";
import { AI_RESOURCES } from "@/shared/sections/resources/aiRoadmapResources";

export default function AiEngineerRoadmapPage() {
  return (
    <>
      <PageMeta
        title="AI Engineer Roadmap"
        description="A complete AI engineer roadmap: beginner to advanced projects, how to turn them into a SaaS and how to market it, with free GitHub repos and resources."
        jsonLd={[itemListSchema("AI engineer roadmap resources", AI_RESOURCES.map((r) => ({ name: r.title, description: r.description })))]}
      />
      <ResourcesHero
        title="AI Engineer Roadmap"
        description="A complete roadmap to becoming an AI engineer. Start with a beginner project, move on to harder ones, then learn how to turn what you build into a SaaS product and market it."
      />
      <VideoSection {...pageVideo("ai-engineer-roadmap")} tag="Full YouTube Guide"
        bullets={[
          "The complete AI engineer roadmap, step by step",
          "Projects that go from beginner to advanced",
          "How to build a SaaS and market it",
        ]}
      />
      <RoadmapResources items={AI_RESOURCES} quote="Everything you need to go from your first AI project to a SaaS you can put in front of customers." />
      <RelatedLinks />
    </>
  );
}

import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import { itemListSchema } from "@/seo/site";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import RoadmapResources, { RESOURCES } from "@/shared/sections/resources/RoadmapResources";

export default function RoadmapPage() {
  return (
    <>
      <PageMeta
        title="Your 90 Days Roadmap"
        description="A step-by-step 90 day plan to build in-demand skills, create projects, polish your CV and LinkedIn, and land international remote jobs from Pakistan."
        jsonLd={[itemListSchema("90 day roadmap resources", RESOURCES.map((r) => ({ name: r.title, description: r.description })))]}
      />
      <ResourcesHero
        title="Your 90 Days Roadmap"
        description="A step-by-step action plan to help you build in-demand skills, create real-world projects, develop a professional portfolio, optimize your CV and LinkedIn profile, and start landing international remote job opportunities from Pakistan."
      />
      <VideoSection {...pageVideo("90-days-roadmap")} tag="Full YouTube Guide"
        bullets={[
          "Week-by-week plan from skills to job applications",
          "Build a portfolio, CV and LinkedIn that get noticed",
          "How to find and apply to international remote roles",
        ]}
      />
      <RoadmapResources />
      <RelatedLinks />
    </>
  );
}

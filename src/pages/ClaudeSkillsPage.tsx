import PageMeta from "@/seo/PageMeta";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import { itemListSchema } from "@/seo/site";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import ClaudeSkillsSection, { SKILLS } from "@/shared/sections/resources/ClaudeSkillsSection";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";

export default function ClaudeSkillsPage() {
  return (
    <>
      <PageMeta
        title="Claude Skills Every Freelancer Should Know"
        description="Six Claude skills for freelancers: marketing and SEO, PRD writing, cold outreach, LinkedIn, Instagram and sales. Setup steps and a full video walkthrough."
        jsonLd={[itemListSchema("Claude skills for freelancers", SKILLS.map((s) => ({ name: s.title, url: s.repo, description: s.tagline })))]}
      />
      <ResourcesHero
        title="Claude Skills Every Freelancer Should Know"
        description="Six Claude skills that cover the work freelancers do every day, from finding and pitching clients to marketing, content and closing deals. Learn what each skill does, how to set it up, and how to use it to deliver better work in less time."
      />
      <VideoSection {...pageVideo("claude-skills")} tag="Full YouTube Guide"
        bullets={[
          "The 6 skills that stood out from 100+ tested",
          "Full setup, step by step",
          "How freelancers can use them in marketing and sales",
        ]}
      />
      <ClaudeSkillsSection />
      <RelatedLinks />
    </>
  );
}

import PageMeta from "@/seo/PageMeta";
import { absUrl, itemListSchema } from "@/seo/site";
import { PROJECTS } from "@/data/projects";
import WorkHero from "@/shared/sections/work/WorkHero";
import WorkList from "@/shared/sections/work/WorkList";
import WorkCta from "@/shared/sections/work/WorkCta";

export default function PortfolioWorkPage() {
  return (
    <>
      <PageMeta
        title="Portfolio: AI, Sales & Software Projects"
        description="Selected projects by Talha Speaks AI: AI automation, marketplaces, enterprise software and outsourced sales, with a case study for each."
        jsonLd={[itemListSchema("Portfolio projects", PROJECTS.map((p) => ({ name: p.name, url: absUrl("/portfolio"), description: p.description })))]}
      />
      <WorkHero />
      <WorkList />
      <WorkCta />
    </>
  );
}

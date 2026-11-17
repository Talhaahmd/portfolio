import PageMeta from "@/seo/PageMeta";
import { itemListSchema } from "@/seo/site";
import RelatedLinks from "@/shared/elements/RelatedLinks";
import ResourcesHero from "@/shared/sections/resources/ResourcesHero";
import VideoSection from "@/shared/sections/resources/VideoSection";
import { pageVideo } from "@/data/resourcePages";
import EmailResources from "@/shared/sections/email-marketing/EmailResources";
import EmailTemplateGallery from "@/shared/sections/email-marketing/EmailTemplateGallery";
import { TEMPLATES } from "@/shared/sections/email-marketing/templates";

export default function EmailMarketingPage() {
  return (
    <>
      <PageMeta
        title="The Complete Email Marketing Guide"
        description="A complete email marketing guide: generate leads, write campaigns with Claude skills, and copy 24 free mobile-optimized HTML email templates in one click."
        jsonLd={[itemListSchema("Free HTML email templates", TEMPLATES.map((t) => ({ name: t.name, description: t.description })))]}
      />
      <ResourcesHero
        title="The Complete Email Marketing Guide"
        subtitle="Generate leads, write faster with Claude skills, and send with ready-made email templates."
        description="Everything you need to turn email into a lead engine: build a list with a lead magnet, write and refine every campaign with Claude skills, then launch fast with 24 mobile-optimized HTML email templates you can copy in one click."
      />
      <VideoSection {...pageVideo("email-marketing")} tag="Full YouTube Guide"
        bullets={[
          "Generate unlimited B2B leads with a free Claude skill",
          "Turn the lead list into personalized cold emails with Claude",
          "Copy a ready-made template below and send it in minutes",
        ]}
      />
      <EmailResources />
      <EmailTemplateGallery />
      <RelatedLinks />
    </>
  );
}

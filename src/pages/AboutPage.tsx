import PageMeta from "@/seo/PageMeta";
import { SITE_URL, SOCIALS } from "@/seo/site";
import AboutHero from "@/shared/sections/about/AboutHero";
import AboutBio from "@/shared/sections/about/AboutBio";
import AboutWhatIDo from "@/shared/sections/about/AboutWhatIDo";
import AboutJourney from "@/shared/sections/about/AboutJourney";
import AboutGallery from "@/shared/sections/about/AboutGallery";
import AboutStats from "@/shared/sections/about/AboutStats";
import AboutCta from "@/shared/sections/about/AboutCta";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Talha"
        description="Talha is an AI engineer and entrepreneur from Lahore, Pakistan, building AI products, automations and scalable software for fintech, enterprise and startups."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: "Talha",
              alternateName: ["Talha Speaks AI", "talhaspeaksai", "Muhammad Talha"],
              jobTitle: "AI Engineer and Entrepreneur",
              description:
                "Software engineer, AI builder and entrepreneur from Lahore, Pakistan. Built three AI mobile applications as CTO, each past 10,000 users, and has worked with fintech and enterprise clients.",
              homeLocation: { "@type": "Place", name: "Lahore, Pakistan" },
              award: ["Global AI Representation, Abu Dhabi, 2025", "GITEX Exhibitor, Dubai, 2026"],
              hasCredential: [
                { "@type": "EducationalOccupationalCredential", name: "IEEE Certification" },
                { "@type": "EducationalOccupationalCredential", name: "PMI Certification" },
                { "@type": "EducationalOccupationalCredential", name: "Global AI Certification" },
              ],
              knowsAbout: ["AI engineering", "Software development", "AI automation", "Mobile applications", "Customer success", "Claude", "n8n"],
              sameAs: Object.values(SOCIALS),
            },
          },
        ]}
      />
      <AboutHero />
      <AboutBio />
      <AboutWhatIDo />
      <AboutJourney />
      <AboutGallery />
      <AboutStats />
      <AboutCta />
    </>
  );
}

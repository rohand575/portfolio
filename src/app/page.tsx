import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Timeline } from "@/components/sections/timeline";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { SkillsUniverse } from "@/components/sections/skills-universe";
import { Certifications } from "@/components/sections/certifications";
import { InsightsPreview } from "@/components/sections/insights-preview";
import { Beyond } from "@/components/sections/beyond";
import { AskRohanTeaser } from "@/components/sections/ask-rohan-teaser";
import { ContactCTA } from "@/components/sections/contact-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { personSchema, websiteSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Mission />
      <Timeline />
      <FeaturedProjects />
      <SkillsUniverse />
      <Certifications />
      <InsightsPreview />
      <Beyond />
      <AskRohanTeaser />
      <ContactCTA />
    </>
  );
}

import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection, Faq } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ProjectConsole } from "@/components/sections/project-console";
import { createMetadata, seoConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Разработка и редизайн сайтов",
  description: seoConfig.description,
});
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectConsole />
      <ProcessSection />
      <Faq />
    </>
  );
}

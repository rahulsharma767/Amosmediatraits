import PageHero from "@/components/ui/PageHero";
import { SocialSection, ContentSection, BrandingSection, GrowthSection, PodcastSection } from "@/components/services/ServiceSections";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = {
  title: "Services",
  description: "Social media, content, digital branding, influencer marketing and podcast production: four connected capabilities from one team.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | Amos Media Traits", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="What we do" title="Four connected capabilities." accent="One team.">
        Four connected capabilities instead of a long list of disconnected services. Planning, production, management and promotion, brought together.
      </PageHero>
      <SocialSection />
      <ContentSection />
      <BrandingSection />
      <GrowthSection />
      <PodcastSection />
      <FinalCTA eyebrow="Ready to put the right services behind your brand?" headline="Tell us what your brand needs." sub="One team. One strategy. Multiple digital solutions." />
    </>
  );
}

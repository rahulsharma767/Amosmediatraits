import PageHero from "@/components/ui/PageHero";
import HorizontalGallery from "@/components/animations/HorizontalGallery";
import WorkShowcase from "@/components/portfolio/WorkShowcase";
import ClientsWall from "@/components/home/ClientsWall";
import FinalCTA from "@/components/home/FinalCTA";
import { PROJECTS } from "@/lib/constants";

export const metadata = {
  title: "Our Work",
  description: "A look at real social media, reel and podcast content from the Amos Media Traits portfolio, plus the brands we've worked with.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Our Work | Amos Media Traits", url: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Creative that moves" accent="people.">
        Real feeds, real reels, real brands. Scroll through content from our portfolio.
      </PageHero>
      <HorizontalGallery projects={PROJECTS} endCta={false} />
      <WorkShowcase />
      <ClientsWall />
      <FinalCTA eyebrow="Want a feed like this for your brand?" headline="Your brand could be next." sub="Let's build something people remember." />
    </>
  );
}

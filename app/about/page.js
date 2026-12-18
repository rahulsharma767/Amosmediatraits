import PageHero from "@/components/ui/PageHero";
import { Intro, Pillars, Different, Contact } from "@/components/about/AboutSections";
import Process from "@/components/home/Process";

export const metadata = {
  title: "About & Contact",
  description: "Meet Amos Media Traits: a connected approach to strategy, content and digital execution. Contact us on WhatsApp, email or through the enquiry form.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About & Contact | Amos Media Traits", url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About & contact" title="The people behind" accent="the traits.">
        One team. One strategy. Multiple digital solutions.
      </PageHero>
      <Intro />
      <Pillars />
      <Process heading="How we work with you." compact />
      <Different />
      <Contact />
    </>
  );
}

import Hero from "@/components/home/Hero";
import BrandStory from "@/components/home/BrandStory";
import ServicesPreview from "@/components/home/ServicesPreview";
import FloatingSocialUniverse from "@/components/home/FloatingSocialUniverse";
import SelectedWork from "@/components/home/SelectedWork";
import Industries from "@/components/home/Industries";
import ClientsWall from "@/components/home/ClientsWall";
import Process from "@/components/home/Process";
import WhyChoose from "@/components/home/WhyChoose";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = { title: { absolute: "Amos Media Traits | We Don't Just Create Content. We Create Impact." }, alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStory />
      <ServicesPreview />
      <FloatingSocialUniverse />
      <SelectedWork />
      <Industries />
      <ClientsWall />
      <Process />
      <WhyChoose />
      <FinalCTA />
    </>
  );
}

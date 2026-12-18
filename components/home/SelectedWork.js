import { PROJECTS } from "@/lib/constants";
import HorizontalGallery from "../animations/HorizontalGallery";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";

export default function SelectedWork() {
  return (
    <section data-tone="obsidian" className="relative pt-24 md:pt-40" id="selected-work">
      <div className="container-x mb-10 grid gap-8 md:mb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow mb-5">Selected work</p>
          <KineticText className="display-lg">Content people stop for.</KineticText>
        </div>
        <ScrollReveal className="md:col-span-4"><p className="lead">Real feeds from our portfolio. Hover a project to flick through its reels.</p></ScrollReveal>
      </div>
      <HorizontalGallery projects={PROJECTS} />
    </section>
  );
}

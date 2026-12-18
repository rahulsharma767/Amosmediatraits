import { INDUSTRIES } from "@/lib/constants";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";

export default function Industries() {
  return (
    <section data-tone="midnight" className="section" id="industries">
      <div className="container-x">
        <p className="eyebrow mb-5">Industries we work with</p>
        <KineticText className="display-lg max-w-[22ch]">Different sectors. One standard.</KineticText>
        <ScrollReveal className="mt-8"><p className="lead">We work with brands across diverse industries, creating strategic marketing and communication solutions tailored to each sector.</p></ScrollReveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 grid-cols-1 lg:grid-cols-3">
          {INDUSTRIES.map((g) => (
            <ScrollReveal key={g.n} className="group relative bg-obsidian/60 min-w-0 p-6 backdrop-blur-md transition duration-700 hover:bg-midnight/90 sm:p-8 md:p-12">
              <span className="font-display text-sm font-bold text-brand">{g.n}</span>
              <h3 className="mt-5 font-display text-2xl font-extrabold uppercase md:text-3xl">{g.title}</h3>
              <ul className="mt-8 space-y-1">
                {g.items.map((it) => (
                  <li key={it} className="border-b border-white/10 py-3 text-lg text-white/70 transition-all duration-500 hover:border-brand hover:pl-4 hover:text-white md:text-xl">{it}</li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

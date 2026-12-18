import { WHY, CREATOR_STATS } from "@/lib/constants";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";
import Counter from "../animations/Counter";

export default function WhyChoose() {
  return (
    <section data-tone="obsidian" className="section" id="why">
      <div className="container-x">
        <div className="grid gap-10 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow mb-5">Why Amos Media Traits</p>
              <KineticText className="display-lg">Why brands work with us.</KineticText>
              <p className="lead mt-6">Specific reasons that speak to client concerns, not generic agency claims.</p>
              <dl className="mt-12 grid grid-cols-2 gap-4 sm:gap-6">
                {CREATOR_STATS.map((s) => (
                  <div key={s.label} className="min-w-0 border-l border-brand/60 pl-4 sm:pl-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd><Counter value={s.value} suffix={s.suffix} className="font-display text-[clamp(1.9rem,9vw,3.75rem)] font-extrabold text-grad" /><span className="mt-2 block text-sm text-white/60">{s.label}</span></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ul className="lg:col-span-7">
            {WHY.map((w) => (
              <ScrollReveal as="li" key={w.n} kind="up" className="group relative border-t border-white/15 py-8 transition-colors duration-500 hover:border-brand md:py-10">
                <div className="flex items-start gap-4 md:gap-10">
                  <span className="pt-2 font-display text-sm font-bold text-brand">{w.n}</span>
                  <div className="transition-transform duration-500 group-hover:translate-x-3">
                    <h3 className="font-display text-[clamp(1.15rem,4.6vw,2.2rem)] lg:text-[clamp(1.5rem,2.6vw,3.2rem)] font-extrabold uppercase leading-none">{w.title}</h3>
                    <p className="mt-3 text-lg text-white/65">{w.text}</p>
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand to-electric transition-transform duration-700 group-hover:scale-x-100" />
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useRef } from "react";
import { useGsapMedia } from "@/lib/useGsapMedia";
import { PILLARS } from "@/lib/constants";
import KineticText from "../animations/KineticText";
import Marquee from "../animations/Marquee";

const STORY =
  "We build digital presences that people notice. Not just posts. A connected approach to strategy, content and digital execution. One team. One strategy. Multiple digital solutions.";
const KEYS = ["Creativity", "Strategy", "Consistency", "Connection", "Growth"];

export default function BrandStory() {
  const root = useRef(null);
  useGsapMedia(root, ({ gsap, reduce, desktop }) => {
    const words = gsap.utils.toArray(".scroll-word");
    if (reduce) { gsap.set(words, { opacity: 1 }); return; }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".story-pin",
        start: desktop ? "top top" : "top 70%",
        end: desktop ? "+=110%" : "bottom 55%",
        pin: desktop,
        pinSpacing: true,
        scrub: 0.6,
        anticipatePin: 1,
      },
    });
    tl.to(words, { opacity: 1, stagger: 0.12, ease: "none" }, 0);
    tl.fromTo(".story-tri", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.25, ease: "none" }, 0);
    tl.fromTo(".story-key", { opacity: 0.18, x: 0 }, { opacity: 1, x: 16, stagger: 0.5, ease: "none" }, 0.1);
    tl.to(".story-key", { opacity: 0.35, x: 0, stagger: 0.5, ease: "none" }, 0.6);
    gsap.fromTo(".story-rot", { rotate: -20 }, { rotate: 40, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } });
  }, []);

  return (
    <section ref={root} id="philosophy" data-tone="midnight" className="noscroll-x relative">
      <Marquee className="border-y border-white/10 bg-obsidian/40 py-5 font-display text-2xl font-extrabold uppercase backdrop-blur-sm md:text-4xl" itemClass="px-[0.5em]" items={["Strategy", "Creativity", "Execution", "Digital Marketing", "Content", "Branding", "Influencer Marketing"]} duration={38} />
      <div className="story-pin relative flex min-h-[100svh] items-center py-24">
        <div className="container-x grid items-center gap-14 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">The philosophy</p>
            <KineticText as="h2" className="display-md mb-10 max-w-[24ch] text-white/90">Your brand deserves more than just posts.</KineticText>
            <p className="font-display text-[clamp(1.5rem,3.4vw,3.2rem)] font-bold leading-[1.12] tracking-tight" aria-label={STORY}>
              {STORY.split(" ").map((w, i) => <span key={i} className="scroll-word inline-block pr-[0.28em]" aria-hidden="true">{w}</span>)}
            </p>
          </div>
          <div className="relative lg:col-span-5">
            <svg viewBox="0 0 400 400" className="story-rot mx-auto w-[min(70vw,380px)] origin-center" fill="none" stroke="url(#sg)" strokeWidth="1.4" aria-hidden="true">
              <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#40D0D4" /><stop offset="1" stopColor="#1677FF" /></linearGradient></defs>
              {[1, 0.74, 0.5].map((s, i) => (
                <polygon key={i} className="story-tri" pathLength="1" strokeDasharray="1" points={`200,${200 - 170 * s} ${200 + 160 * s},${200 + 130 * s} ${200 - 160 * s},${200 + 130 * s}`} />
              ))}
            </svg>
            <ul className="absolute inset-0 flex flex-col items-start justify-center gap-1 pl-6 sm:pl-16 lg:pl-8" aria-label="Brand pillars">
              {KEYS.map((k) => <li key={k} className="story-key font-display text-[clamp(1.4rem,3vw,2.4rem)] font-extrabold uppercase tracking-tight text-white opacity-80">{k}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="container-x relative z-10 pb-20">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 grid-cols-1 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.n} className="group relative bg-obsidian/70 min-w-0 p-6 backdrop-blur-md transition duration-500 hover:bg-midnight/80 sm:p-8 md:p-8 lg:p-10">
              <span className="font-display text-sm font-bold text-brand">{p.n}</span>
              <h3 className="mt-6 font-display text-[clamp(1.4rem,6.5vw,2.2rem)] font-extrabold uppercase md:text-[clamp(1.3rem,2.4vw,2.6rem)]">{p.title}</h3>
              <p className="mt-3 max-w-[28ch] text-white/65">{p.text}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-brand to-electric transition-all duration-700 group-hover:w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

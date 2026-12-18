"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { PROCESS } from "@/lib/constants";
import { useGsapMedia } from "@/lib/useGsapMedia";
import KineticText from "../animations/KineticText";

export default function Process({ heading = "From first question to measurable growth.", compact = false }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  useGsapMedia(root, ({ gsap, ScrollTrigger, reduce }) => {
    const steps = gsap.utils.toArray(".pr-step");
    steps.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) }));
    if (reduce) return;
    gsap.fromTo(".pr-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".pr-list", start: "top 55%", end: "bottom 55%", scrub: true } });
    steps.forEach((el) => gsap.from(el.querySelectorAll(".pr-reveal"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } }));
  }, []);
  const cur = PROCESS[active];
  return (
    <section ref={root} data-tone="electric" className="section" id="process">
      <div className="container-x">
        <p className="eyebrow mb-5">Our process</p>
        <KineticText className="display-lg max-w-[22ch]">{heading}</KineticText>
        <p className="lead mt-8">More than content. A complete digital partnership. We bring planning, production, management and promotion together.</p>

        <div className="mt-16 grid gap-10 grid-cols-1 lg:grid-cols-12 lg:gap-16">
          {/* sticky visual */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_0_90px_-30px_rgba(22,119,255,.9)]">
                <AnimatePresence mode="popLayout">
                  <motion.div key={cur.title} initial={{ opacity: 0, scale: 1.12, clipPath: "inset(100% 0 0 0)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                    <Image src={cur.image} alt="" fill sizes="40vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-midnight/30" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-0 p-8">
                  <AnimatePresence mode="wait"><motion.p key={cur.n} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.5 }} className="font-display text-[7rem] font-extrabold leading-none text-outline">{cur.n}</motion.p></AnimatePresence>
                </div>
              </div>
              <div className="mt-6 flex gap-2" aria-hidden="true">{PROCESS.map((p, i) => <span key={p.n} className={`h-1 flex-1 rounded-full transition-all duration-700 ${i <= active ? "bg-gradient-to-r from-brand to-electric" : "bg-white/15"}`} />)}</div>
            </div>
          </div>
          {/* steps */}
          <ol className="pr-list relative lg:col-span-7">
            <span className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-white/15" aria-hidden="true" />
            <span className="pr-line absolute bottom-0 left-[1.15rem] top-0 w-px origin-top bg-gradient-to-b from-brand to-electric shadow-[0_0_14px_rgba(64,208,212,.9)]" aria-hidden="true" />
            {PROCESS.map((p, i) => (
              <li key={p.n} className={`pr-step relative pl-16 transition-opacity duration-700 ${compact ? "py-10" : "py-12 lg:py-24"} ${i === active ? "opacity-100" : "opacity-40"}`}>
                <span className={`absolute left-0 top-12 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition duration-500 lg:top-24 ${i <= active ? "border-brand bg-brand text-obsidian shadow-[0_0_24px_rgba(64,208,212,.8)]" : "border-white/30 bg-obsidian"}`}>{p.n}</span>
                <h3 className="pr-reveal font-display text-[clamp(1.6rem,5.2vw,4.4rem)] font-extrabold uppercase leading-none">{p.title}</h3>
                <p className="pr-reveal mt-4 max-w-md text-lg text-white/70">{p.text}</p>
                <div className="pr-reveal relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 lg:hidden"><Image src={p.image} alt="" fill sizes="90vw" className="object-cover" /></div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-10 border-t border-white/15 pt-8 font-display text-xl font-bold md:text-2xl"><span className="text-brand">The goal:</span> Making your digital presence easier to manage and harder to ignore.</p>
      </div>
    </section>
  );
}

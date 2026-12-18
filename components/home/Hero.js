"use client";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import KineticText from "../animations/KineticText";
import MagneticButton from "../animations/MagneticButton";
import { useGsapMedia } from "@/lib/useGsapMedia";
import { onReady } from "@/lib/ready";
import { tile, PROJECTS } from "@/lib/constants";

const FLOATS = [
  { src: tile(PROJECTS[0], 4), cls: "left-[3%] bottom-[7%] w-[22vw] max-w-[190px] md:bottom-[24%] md:w-[11vw]", d: 0.9, r: -8 },
  { src: tile(PROJECTS[1], 6), cls: "right-[3%] bottom-[9%] w-[24vw] max-w-[210px] md:bottom-[26%] md:w-[12vw]", d: 1.3, r: 7 },
  { src: tile(PROJECTS[2], 7), cls: "hidden md:block left-[16%] bottom-[7%] w-[8vw]", d: 1.7, r: 5 },
  { src: tile(PROJECTS[0], 9), cls: "hidden md:block right-[17%] bottom-[6%] w-[8.5vw]", d: 1.1, r: -6 },
];

export default function Hero() {
  const root = useRef(null);
  useGsapMedia(root, ({ gsap, reduce, desktop }) => {
    const items = gsap.utils.toArray(".hero-float");
    const sub = root.current.querySelectorAll(".hero-in");
    if (reduce) { gsap.set([items, sub], { opacity: 1 }); return; }
    gsap.set(items, { opacity: 0, y: 80, scale: 0.85 });
    gsap.set(sub, { opacity: 0, y: 30 });
    const off = onReady(() => {
      gsap.to(items, { opacity: 1, y: 0, scale: 1, duration: 1.6, ease: "expo.out", stagger: 0.15, delay: 0.3 });
      gsap.to(sub, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, delay: 1.0 });
      items.forEach((el, i) => gsap.to(el.firstChild, { y: i % 2 ? 16 : -16, rotate: `+=${i % 2 ? 2 : -2}`, duration: 3.5 + i * 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    });
    // scroll-linked drift + headline fade
    items.forEach((el, i) => gsap.to(el, { yPercent: -30 - i * 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } }));
    gsap.to(".hero-copy", { yPercent: 14, opacity: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "20% top", end: "bottom top", scrub: true } });
    // pointer-driven light + parallax (desktop)
    let move;
    if (desktop) {
      const lx = gsap.quickTo(".hero-light", "x", { duration: 1.2, ease: "power3" }), ly = gsap.quickTo(".hero-light", "y", { duration: 1.2, ease: "power3" });
      move = (e) => {
        const r = root.current.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        lx(nx * 260); ly(ny * 180);
        items.forEach((el, i) => gsap.to(el.firstChild, { x: -nx * (14 + i * 8), duration: 1.2, ease: "power3.out", overwrite: "auto" }));
      };
      root.current.addEventListener("pointermove", move);
    }
    return () => { off(); if (move) root.current?.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section ref={root} data-tone="obsidian" className="relative flex min-h-[100svh] items-center overflow-hidden pb-36 pt-28">
      {/* cinematic light */}
      <div className="hero-light pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div className="absolute inset-0 rounded-full opacity-80" style={{ background: "radial-gradient(circle, rgba(22,119,255,.30), rgba(64,208,212,.12) 40%, transparent 66%)", filter: "blur(40px)", animation: "liquidB 14s ease-in-out infinite alternate" }} />
      </div>
      <svg className="pointer-events-none absolute left-1/2 top-1/2 w-[120vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" viewBox="0 0 400 400" fill="none" stroke="#62BFFF" strokeWidth="0.5" aria-hidden="true">
        {[1, 0.8, 0.6, 0.4].map((s, i) => <polygon key={i} points="200,40 360,330 40,330" transform={`scale(${s}) translate(${(1 - s) * 200 / s} ${(1 - s) * 240 / s})`} style={{ transformOrigin: "center", animation: `spinSlow ${40 + i * 14}s linear infinite ${i % 2 ? "reverse" : ""}` }} />)}
      </svg>

      {FLOATS.map((f, i) => (
        <div key={i} className={`hero-float pointer-events-none absolute z-0 ${f.cls}`} aria-hidden="true">
          <div className="overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9),0_0_60px_-20px_rgba(64,208,212,.45)]" style={{ transform: `rotate(${f.r}deg)` }}>
            <Image src={f.src} alt="" width={302} height={400} sizes="15vw" className="h-auto w-full" priority={i < 2} />
          </div>
        </div>
      ))}

      <div className="hero-copy container-x relative z-10 text-center">
        <p className="hero-in eyebrow mb-6">Digital marketing · Content · Branding · Influencer marketing</p>
        <h1 className="display-hero mx-auto">
          <KineticText as="span" mode="chars" trigger="load" className="block">We don&apos;t just create content.</KineticText>
          <KineticText as="span" mode="chars" trigger="load" delay={0.45} className="k-grad block">We create impact.</KineticText>
        </h1>
        <p className="hero-in lead mx-auto mt-8">Where strategy meets creativity, and brands become impossible to ignore.</p>
        <div className="hero-in mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href="/work" variant="primary" rollText="Explore our world" icon={<ArrowUpRight className="h-4 w-4" />} />
          <MagneticButton href="/about#contact" variant="ghost" rollText="Let's create something" />
        </div>
      </div>

      <a href="#philosophy" className="hero-in absolute bottom-8 left-1/2 hidden sm:flex -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/60" aria-label="Scroll to the brand story" data-cursor="Scroll">
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-white/20"><span className="absolute inset-x-0 top-0 h-1/2 bg-brand" style={{ animation: "scrollLine 2s ease-in-out infinite" }} /></span>
        <ArrowDown className="h-3 w-3 text-brand" />
      </a>
    </section>
  );
}

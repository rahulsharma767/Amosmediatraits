"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";
import MagneticButton from "../animations/MagneticButton";
import TransitionLink from "../ui/TransitionLink";

/** One unique animated motif per service. */
function Motif({ id, color }) {
  const common = { width: "100%", height: "100%", viewBox: "0 0 120 120", fill: "none", "aria-hidden": true };
  if (id === "social-media")
    return (
      <svg {...common}>
        <circle cx="60" cy="60" r="38" stroke={color} strokeOpacity=".35" strokeDasharray="2 5" />
        <circle cx="60" cy="60" r="14" fill={color} fillOpacity=".9" />
        <g style={{ transformOrigin: "60px 60px", animation: "orbit 9s linear infinite" }}><circle cx="98" cy="60" r="5" fill="#fff" /></g>
        <g style={{ transformOrigin: "60px 60px", animation: "orbit 14s linear infinite reverse" }}><circle cx="60" cy="22" r="4" fill={color} /></g>
        <g style={{ transformOrigin: "60px 60px", animation: "orbit 20s linear infinite" }}><circle cx="30" cy="90" r="3.5" fill="#62BFFF" /></g>
      </svg>
    );
  if (id === "content")
    return (
      <svg {...common}>
        <rect x="14" y="30" width="92" height="60" rx="8" stroke={color} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "drawLine 2.4s ease-out infinite alternate" }} />
        <polygon points="52,46 52,74 78,60" fill={color} style={{ transformOrigin: "60px 60px", animation: "floatY 3s ease-in-out infinite" }} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 18} y="24" width="8" height="4" rx="1" fill="#fff" fillOpacity=".5" />)}
      </svg>
    );
  if (id === "digital-branding")
    return (
      <svg {...common} stroke={color} strokeWidth="1.5">
        {["M16 24h88v72H16z", "M16 40h88", "M34 56h34v26H34z", "M76 56h20M76 66h20M76 76h14"].map((d, i) => <path key={i} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: `drawLine 2.2s ease-out ${i * 0.35}s infinite alternate` }} />)}
        <circle cx="24" cy="32" r="2" fill={color} /><circle cx="32" cy="32" r="2" fill="#fff" />
      </svg>
    );
  return (
    <svg {...common}>
      {[0, 1, 2].map((i) => <circle key={i} cx="60" cy="72" r="34" stroke={color} strokeWidth="1.2" style={{ transformOrigin: "60px 72px", animation: `ripple 3.6s ease-out ${i * 1.2}s infinite` }} />)}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={26 + i * 16} y="30" width="9" height="60" rx="2" fill={color} fillOpacity={0.35 + i * 0.13} style={{ transformOrigin: `${30 + i * 16}px 90px`, animation: `riseBar 2.8s ease-in-out ${i * 0.18}s infinite` }} />)}
    </svg>
  );
}

export default function ServicesPreview() {
  const [active, setActive] = useState(0);
  return (
    <section data-tone="obsidian" className="section" id="services-preview">
      <div className="container-x">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5">What we do</p>
            <KineticText className="display-lg">Four connected capabilities.</KineticText>
          </div>
          <ScrollReveal className="md:col-span-4"><p className="lead">Four connected capabilities instead of a long list of disconnected services. Planning, production, management and promotion, together.</p></ScrollReveal>
        </div>

        <ScrollReveal kind="up" className="flex flex-col gap-3 md:h-[min(72vh,44rem)] md:min-h-[32rem] md:flex-row">
          {SERVICES.map((s, i) => {
            const on = active === i;
            return (
              <article
                key={s.id}
                onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 transition-[flex-grow,height,border-color] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] md:h-auto ${on ? "h-[30rem] md:flex-[5]" : "h-[5.5rem] md:flex-[1]"}`}
                style={{ borderColor: on ? s.accent + "88" : undefined }}
              >
                <Image src={s.image} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className={`object-cover transition duration-[1400ms] ${on ? "scale-100 opacity-60" : "scale-125 opacity-25"} group-hover:opacity-70`} />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/20" />
                <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(circle at 80% 20%, ${s.accent}33, transparent 55%)` }} />
                <button onClick={() => setActive(i)} aria-expanded={on} aria-controls={`svc-${s.id}`} className="absolute inset-0 z-10 flex w-full items-start justify-between p-6 text-left md:p-8" data-cursor={on ? undefined : "Open"}>
                  <span className="font-display text-sm font-bold" style={{ color: s.accent }}>{s.n}</span>
                  <span className={`font-display font-extrabold uppercase tracking-tight transition-all duration-700 ${on ? "pointer-events-none absolute bottom-[calc(100%-3.2rem)] opacity-0 md:opacity-0" : "text-lg md:absolute md:bottom-8 md:left-8 md:text-2xl md:[writing-mode:vertical-rl] md:rotate-180"}`}>{s.title}</span>
                </button>
                <div className={`pointer-events-none absolute right-5 top-5 z-[5] h-24 w-24 transition duration-700 md:right-8 md:top-8 md:h-40 md:w-40 ${on ? "opacity-100 delay-500" : "opacity-0"}`}><Motif id={s.id} color={s.accent} /></div>
                <div id={`svc-${s.id}`} className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 transition duration-700 md:p-10 ${on ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0"}`} aria-hidden={!on}>
                  <h3 className="font-display text-[clamp(1.8rem,4vw,3.6rem)] font-extrabold uppercase leading-none">{s.title}</h3>
                  <p className="mt-4 max-w-md text-white/75">{s.short}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{s.items.map((it) => <li key={it} className="rounded-full border border-white/20 bg-obsidian/50 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">{it}</li>)}</ul>
                  <TransitionLink href="/services" tabIndex={on ? 0 : -1} className="pointer-events-auto mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] transition hover:gap-4" style={{ color: s.accent }}>Full services <ArrowUpRight className="h-4 w-4" /></TransitionLink>
                </div>
              </article>
            );
          })}
        </ScrollReveal>
        <div className="mt-12 flex justify-center"><MagneticButton href="/services" variant="ghost" rollText="Explore all services" icon={<ArrowUpRight className="h-4 w-4" />} /></div>
      </div>
    </section>
  );
}

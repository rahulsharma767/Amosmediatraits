"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { NAV, SERVICES, SITE } from "@/lib/constants";
import { whatsappUrl } from "@/lib/whatsapp";
import TransitionLink from "../ui/TransitionLink";
import LogoMark from "../ui/Logo";
import Marquee from "../animations/Marquee";
import MagneticButton from "../animations/MagneticButton";
import ScrollReveal from "../animations/ScrollReveal";
import { InstagramIcon, WhatsAppIcon } from "../ui/Icons";
import { useSite } from "./Providers";

export default function Footer() {
  const { lenis } = useSite();
  const [year, setYear] = useState(2026);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser state (date / scroll / session / Lenis instance)
  useEffect(() => setYear(new Date().getFullYear()), []);
  const top = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));
  return (
    <footer className="relative z-10 pt-24" data-tone="obsidian">
      <div className="hairline" />
      <Marquee className="py-8 font-display text-[clamp(2.2rem,7vw,6rem)] font-extrabold uppercase text-outline" itemClass="px-[0.4em]" items={["Strategy", "Creativity", "Execution", "Connection", "Growth"]} duration={50} />
      <div className="hairline" />
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 grid-cols-1 lg:grid-cols-12">
        <ScrollReveal className="sm:col-span-2 lg:col-span-5">
          <LogoMark className="h-20 w-auto" />
          <p className="mt-6 max-w-sm font-display text-xl font-bold leading-snug">Making your digital presence easier to manage and harder to ignore.</p>
          <div className="mt-8 flex gap-3">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Amos Media Traits on Instagram" className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-obsidian hover:shadow-[0_10px_30px_-8px_rgba(64,208,212,.8)]"><InstagramIcon className="h-5 w-5 transition group-hover:scale-110" /></a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-obsidian hover:shadow-[0_10px_30px_-8px_rgba(64,208,212,.8)]"><WhatsAppIcon className="h-5 w-5 transition group-hover:scale-110" /></a>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="lg:col-span-2">
          <h2 className="eyebrow mb-5">Explore</h2>
          <ul className="space-y-3">{NAV.map((n) => <li key={n.href}><TransitionLink href={n.href} className="text-white/75 transition hover:pl-2 hover:text-brand">{n.label}</TransitionLink></li>)}</ul>
        </ScrollReveal>
        <ScrollReveal delay={0.2} className="lg:col-span-2">
          <h2 className="eyebrow mb-5">Services</h2>
          <ul className="space-y-3">{SERVICES.map((s) => <li key={s.id}><TransitionLink href="/services" className="text-white/75 transition hover:pl-2 hover:text-brand">{s.title}</TransitionLink></li>)}<li><TransitionLink href="/services" className="text-white/75 transition hover:pl-2 hover:text-brand">Podcast Production</TransitionLink></li></ul>
        </ScrollReveal>
        <ScrollReveal delay={0.3} className="lg:col-span-3">
          <h2 className="eyebrow mb-5">Contact</h2>
          <ul className="space-y-3 text-white/75">
            <li><a className="transition hover:text-brand" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="transition hover:text-brand" href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
            <li><a className="transition hover:text-brand" href={SITE.instagram} target="_blank" rel="noopener noreferrer">{SITE.instagramHandle}</a></li>
          </ul>
          <MagneticButton href="/about#contact" variant="ghost" rollText="Start a project" className="mt-6" />
        </ScrollReveal>
      </div>
      <div className="container-x flex flex-col items-start justify-between gap-6 border-t border-white/10 py-8 text-sm text-white/50 sm:flex-row sm:items-center">
        <p>© {year} Amos Media Traits. All rights reserved.</p>
        <button onClick={top} data-cursor="Top" className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-white/80 transition hover:text-brand">
          Back to top
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition group-hover:-translate-y-1 group-hover:border-brand group-hover:bg-brand group-hover:text-obsidian"><ArrowUp className="h-5 w-5 transition group-hover:-translate-y-0.5" /></span>
        </button>
      </div>
    </footer>
  );
}

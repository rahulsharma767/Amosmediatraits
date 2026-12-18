"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { PILLARS, SITE, WHY, tile, PROJECTS } from "@/lib/constants";
import { whatsappUrl } from "@/lib/whatsapp";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";
import Parallax from "../animations/Parallax";
import MagneticButton from "../animations/MagneticButton";
import ContactForm from "../contact/ContactForm";
import { InstagramIcon, WhatsAppIcon } from "../ui/Icons";

export function Intro() {
  return (
    <section data-tone="obsidian" className="section">
      <div className="container-x grid items-center gap-14 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">Who we are</p>
          <KineticText className="display-lg">We build digital presences that people notice.</KineticText>
          <ScrollReveal className="mt-8 space-y-5"><p className="lead">Not just posts. A connected approach to strategy, content and digital execution.</p><p className="lead">One team. One strategy. Multiple digital solutions, built around making your digital presence easier to manage and harder to ignore.</p></ScrollReveal>
        </div>
        <div className="relative lg:col-span-5">
          <Parallax speed={-7}><div className="relative mx-auto aspect-[3/4] w-[min(80vw,360px)] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_0_100px_-30px_rgba(64,208,212,.6)]"><Image src={tile(PROJECTS[0], 2)} alt="Keyspace Realtors reel cover from the Amos Media Traits portfolio" fill sizes="360px" className="object-cover" /></div></Parallax>
          <Parallax speed={10} className="absolute -bottom-6 right-0 w-[38%] max-w-[170px]"><div className="overflow-hidden rounded-2xl border border-white/20 shadow-2xl"><Image src={tile(PROJECTS[1], 9)} alt="" width={302} height={400} className="h-auto w-full" /></div></Parallax>
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  const [a, setA] = useState(0);
  return (
    <section data-tone="midnight" className="section">
      <div className="container-x">
        <p className="eyebrow mb-5">Creative philosophy</p>
        <KineticText className="display-lg max-w-[20ch]">Strategy. Creativity. Execution.</KineticText>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <button key={p.n} onClick={() => setA(i)} onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setA(i)} aria-pressed={a === i} className={`relative overflow-hidden rounded-3xl border p-8 text-left transition duration-700 md:p-10 ${a === i ? "border-brand/70 bg-gradient-to-br from-electric/25 to-brand/10" : "border-white/10 bg-white/[0.03]"}`} data-cursor={a === i ? undefined : "Explore"}>
              <span className="font-display text-sm font-bold text-brand">{p.n}</span>
              <h3 className="mt-8 font-display text-4xl font-extrabold uppercase md:text-5xl">{p.title}</h3>
              <AnimatePresence initial={false}>
                {a === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mt-4 overflow-hidden text-lg text-white/75">{p.text}</motion.p>}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Different() {
  return (
    <section data-tone="obsidian" className="section">
      <div className="container-x">
        <p className="eyebrow mb-5">What makes us different</p>
        <KineticText className="display-lg max-w-[22ch]">Specific reasons, not generic claims.</KineticText>
        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <ScrollReveal as="li" key={w.n} delay={(i % 3) * 0.08} className="group grad-border relative min-w-0 rounded-3xl bg-white/[0.03] p-6 transition duration-500 sm:p-8 hover:-translate-y-2 hover:bg-electric/10">
              <span className="font-display text-sm font-bold text-brand">{w.n}</span>
              <h3 className="mt-6 font-display text-[clamp(1.2rem,5.4vw,1.6rem)] font-extrabold uppercase">{w.title}</h3>
              <p className="mt-3 text-white/65">{w.text}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section data-tone="electric" id="contact" className="section scroll-mt-20">
      <div className="container-x grid gap-14 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">Contact</p>
          <KineticText className="display-lg">Let&apos;s build something people remember.</KineticText>
          <p className="lead mt-6">Looking for a team to strengthen your brand&apos;s digital presence? Tell us about it.</p>
          <ul className="mt-10 space-y-3">
            {[
              { href: whatsappUrl(), icon: WhatsAppIcon, label: "WhatsApp", value: SITE.phoneDisplay, ext: true },
              { href: `tel:${SITE.phoneTel}`, icon: Phone, label: "Call", value: SITE.phoneDisplay },
              { href: `mailto:${SITE.email}`, icon: Mail, label: "Email", value: SITE.email },
              { href: SITE.instagram, icon: InstagramIcon, label: "Instagram", value: SITE.instagramHandle, ext: true },
            ].map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition duration-500 hover:border-brand hover:bg-brand/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand to-sky text-obsidian transition group-hover:scale-110 group-hover:rotate-6"><c.icon className="h-5 w-5" /></span>
                  <span><span className="block text-[0.65rem] font-bold uppercase tracking-[0.22em] text-white/50">{c.label}</span><span className="break-all font-semibold">{c.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7" data-hide-float>
          <div className="grad-border rounded-[2rem] bg-obsidian/60 p-6 backdrop-blur-xl md:p-10"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}

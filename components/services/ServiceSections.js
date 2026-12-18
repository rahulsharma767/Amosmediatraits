"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { CLIENTS_CREATOR, CLIENTS_SOCIAL, CREATOR_HANDLES, CREATOR_STATS, PODCAST, PROJECTS, SERVICES, SOCIAL_HANDLES, tile } from "@/lib/constants";
import { useGsapMedia } from "@/lib/useGsapMedia";
import KineticText from "../animations/KineticText";
import ScrollReveal from "../animations/ScrollReveal";
import Parallax from "../animations/Parallax";
import Counter from "../animations/Counter";
import { Row } from "../home/ClientsWall";

const [KS, AQ, PD] = PROJECTS;
const svc = (id) => SERVICES.find((s) => s.id === id);

function Head({ n, title, tagline, color }) {
  return (
    <div className="mb-12 md:mb-16">
      <p className="mb-5 flex items-center gap-4 font-display text-sm font-bold" style={{ color }}><span>{n}</span><span className="h-px w-16" style={{ background: color }} /></p>
      <KineticText className="display-lg max-w-[20ch]">{title}</KineticText>
      {tagline && <ScrollReveal className="mt-6"><p className="lead">{tagline}</p></ScrollReveal>}
    </div>
  );
}

/* 01 SOCIAL MEDIA: split layout, numbered handle list, phone */
export function SocialSection() {
  const s = svc("social-media");
  return (
    <section data-tone="obsidian" className="section" id="social-media">
      <div className="container-x grid items-center gap-14 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Head n="01" title="Your brand. Your voice. Your digital presence." tagline="Social media strategies designed around your brand goals, not just trends." color={s.accent} />
          <p className="eyebrow mb-4">What we handle</p>
          <ol>
            {SOCIAL_HANDLES.map((h, i) => (
              <ScrollReveal as="li" key={h} kind="left" delay={i * 0.05} className="group flex items-center gap-5 border-t border-white/15 py-5 transition-all duration-500 hover:border-brand hover:pl-4">
                <span className="font-display text-sm font-bold text-brand">0{i + 1}</span>
                <span className="text-xl font-semibold md:text-2xl">{h}</span>
                <span className="ml-auto h-2 w-2 rounded-full bg-brand opacity-0 shadow-[0_0_14px_#40D0D4] transition group-hover:opacity-100" />
              </ScrollReveal>
            ))}
          </ol>
        </div>
        <div className="relative lg:col-span-5">
          <Parallax speed={-8} className="mx-auto w-[min(62vw,300px)]">
            <div className="phone"><div className="phone-screen"><Image src={tile(KS, 5)} alt="Keyspace Realtors reel cover from the Amos Media Traits portfolio" fill sizes="300px" className="object-cover" /></div></div>
          </Parallax>
          <Parallax speed={12} className="absolute -left-2 bottom-8 hidden w-[34%] sm:block">
            <div className="overflow-hidden rounded-2xl border border-white/20 shadow-2xl"><Image src={tile(KS, 1)} alt="" width={302} height={400} className="h-auto w-full" /></div>
          </Parallax>
        </div>
      </div>
      <div className="mt-20"><Row list={CLIENTS_SOCIAL} dur={44} /></div>
    </section>
  );
}

/* 02 CONTENT: big typographic words with image reveal + filmstrip */
const CONTENT_IMG = [tile(AQ, 7), tile(KS, 9), tile(PD, 8), tile(AQ, 2), tile(KS, 1)];
export function ContentSection() {
  const s = svc("content");
  const [hover, setHover] = useState(0);
  const strip = [...PROJECTS.flatMap((p) => [1, 3, 5, 8, 10].map((i) => tile(p, i)))];
  return (
    <section data-tone="midnight" className="section overflow-hidden" id="content">
      <div className="container-x">
        <Head n="02" title="Content that stops the scroll." color={s.accent} />
        <div className="grid gap-10 grid-cols-1 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {s.items.map((w, i) => (
              <li key={w}>
                <button onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)} aria-pressed={hover === i} className={`group flex w-full items-baseline gap-3 border-t border-white/15 py-3 text-left transition-all duration-500 md:gap-5 md:py-4 ${hover === i ? "text-sky md:pl-6" : "text-white/55"}`} data-cursor="Preview">
                  <span className="font-display text-sm font-bold text-brand">0{i + 1}</span>
                  <span className="display-lg !text-[clamp(1.1rem,4.8vw,5.5rem)]">{w}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-32 aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/15">
              <AnimatePresence mode="popLayout">
                <motion.div key={hover} initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.15 }} animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                  <Image src={CONTENT_IMG[hover]} alt="" fill sizes="35vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 border-y-[10px] border-dashed border-white/20 py-3" aria-hidden="true">
        <div className="marquee gap-3" style={{ "--dur": "70s" }}>
          {[0, 1].map((k) => <div key={k} className="flex shrink-0 gap-3 pr-3">{strip.map((src, i) => <div key={i} className="relative h-56 w-40 shrink-0 overflow-hidden rounded-md md:h-72 md:w-52"><Image src={src} alt="" fill sizes="210px" className="object-cover" /></div>)}</div>)}
        </div>
      </div>
    </section>
  );
}

/* 03 DIGITAL BRANDING: wireframe browser assembling on scroll */
export function BrandingSection() {
  const s = svc("digital-branding");
  const ref = useRef(null);
  useGsapMedia(ref, ({ gsap, reduce }) => {
    if (reduce) return;
    gsap.from(".wf-block", { scaleX: 0, transformOrigin: "left center", opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 65%", once: true } });
    gsap.from(".wf-chip", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 55%", once: true } });
  }, []);
  return (
    <section ref={ref} data-tone="obsidian" className="section" id="digital-branding">
      <div className="container-x grid items-center gap-14 grid-cols-1 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Parallax speed={-5}>
            <div className="grad-border overflow-hidden rounded-3xl bg-obsidian/70 shadow-[0_40px_120px_-40px_rgba(22,119,255,.7)] backdrop-blur">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3"><i className="h-2.5 w-2.5 rounded-full bg-white/30" /><i className="h-2.5 w-2.5 rounded-full bg-white/30" /><i className="h-2.5 w-2.5 rounded-full bg-brand" /><span className="wf-block ml-4 h-5 flex-1 rounded-full bg-white/10" /></div>
              <div className="space-y-4 p-6 md:p-8" aria-hidden="true">
                <div className="wf-block h-3 w-1/4 rounded-full bg-brand/80" />
                <div className="wf-block h-14 w-4/5 rounded-xl bg-white/15 md:h-20" />
                <div className="wf-block h-3 w-3/5 rounded-full bg-white/10" />
                <div className="grid grid-cols-3 gap-4 pt-4">{[0, 1, 2].map((i) => <div key={i} className="wf-block aspect-[4/5] rounded-xl bg-gradient-to-br from-electric/40 to-brand/20" />)}</div>
                <div className="wf-block h-10 w-36 rounded-full bg-gradient-to-r from-brand to-sky" />
              </div>
            </div>
          </Parallax>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <Head n="03" title="Digital branding." tagline="A web presence that reflects your brand: design, build, content and care." color="#62BFFF" />
          <ul className="grid grid-cols-2 gap-3">
            {s.items.map((it, i) => <li key={it} className="wf-chip group rounded-2xl border border-white/15 bg-white/[0.04] p-5 transition duration-500 hover:-translate-y-1 hover:border-sky hover:bg-electric/15"><span className="font-display text-xs font-bold text-sky">0{i + 1}</span><p className="mt-2 font-display text-lg font-bold">{it}</p></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 04 GROWTH & PROMOTION: counters + connected creator journey */
export function GrowthSection() {
  const ref = useRef(null);
  useGsapMedia(ref, ({ gsap, reduce }) => {
    const nodes = gsap.utils.toArray(".gr-node");
    if (reduce) { gsap.set(nodes, { opacity: 1 }); return; }
    gsap.fromTo(".gr-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".gr-list", start: "top 60%", end: "bottom 60%", scrub: true } });
    nodes.forEach((n) => gsap.fromTo(n, { opacity: 0.25, x: 0 }, { opacity: 1, x: 12, ease: "none", scrollTrigger: { trigger: n, start: "top 70%", end: "top 45%", scrub: true } }));
  }, []);
  return (
    <section ref={ref} data-tone="electric" className="section" id="growth">
      <div className="container-x">
        <Head n="04" title="The right creator. The right audience. The right campaign." tagline="Creator collaborations planned around brand objectives, not just follower counts." color="#fff" />
        <div className="grid gap-14 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-3 sm:gap-6">
              {CREATOR_STATS.map((s) => <div key={s.label} className="min-w-0 rounded-3xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur sm:p-6"><dd><Counter value={s.value} suffix={s.suffix} className="font-display text-[clamp(1.9rem,9vw,3.75rem)] font-extrabold text-grad" /></dd><dt className="mt-2 text-sm text-white/65">{s.label}</dt></div>)}
            </dl>
            <p className="mt-8 text-white/70">With experience working with 50K+ influencers across Mumbai and 100+ brands, we build creator strategies focused on the right audience, relevant content, and measurable brand impact.</p>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">What we handle</p>
            <ol className="gr-list relative pl-12">
              <span className="absolute bottom-3 left-[0.85rem] top-3 w-px bg-white/15" /><span className="gr-line absolute bottom-3 left-[0.85rem] top-3 w-px origin-top bg-gradient-to-b from-brand to-sky" />
              {CREATOR_HANDLES.map((h, i) => (
                <li key={h} className="gr-node relative py-5"><span className="absolute -left-12 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-brand bg-obsidian text-[0.65rem] font-bold text-brand">{i + 1}</span><span className="font-display text-2xl font-bold md:text-4xl">{h}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <div className="mt-20"><Row list={CLIENTS_CREATOR} dur={50} rev /></div>
    </section>
  );
}

/* 05 PODCAST: waveform + episode covers */
export function PodcastSection() {
  const bars = Array.from({ length: 56 }, (_, i) => i);
  return (
    <section data-tone="midnight" className="section overflow-hidden" id="podcast">
      <div className="container-x">
        <Head n="05" title={PODCAST.headline} tagline={PODCAST.text} color="#40D0D4" />
        <div className="flex h-28 items-center gap-[3px] md:h-40" aria-hidden="true">
          {bars.map((i) => <span key={i} className="flex-1 origin-center rounded-full bg-gradient-to-t from-electric to-brand" style={{ height: "100%", animation: `wave ${1.1 + ((i * 37) % 10) / 9}s ease-in-out ${(i % 14) * 0.07}s infinite` }} />)}
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[2, 5, 8, 11].map((n, i) => (
            <ScrollReveal as="li" key={n} kind="mask" delay={i * 0.08} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/15" data-cursor="Play">
              <Image src={tile(PD, n)} alt="Podcast clip cover from the Amos Media Traits portfolio" fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-obsidian/0 transition group-hover:bg-obsidian/40"><span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-brand text-obsidian opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100"><Play className="h-6 w-6 fill-current" /></span></span>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

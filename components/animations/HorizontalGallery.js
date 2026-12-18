"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DESKTOP_QUERY, REDUCED_QUERY } from "@/lib/animations";
import { useGsapMedia } from "@/lib/useGsapMedia";
import { tile } from "@/lib/constants";
import TransitionLink from "../ui/TransitionLink";

/** Card with hover "preview": cycles through the project's tiles (or plays an optional video). */
function ProjectCard({ p, i, total }) {
  const [frame, setFrame] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!hover) return;
    const t = setInterval(() => setFrame((f) => (f + 1) % p.tiles), 650);
    return () => clearInterval(t);
  }, [hover, p.tiles]);
  const src = hover ? tile(p, frame) : p.cover;
  return (
    <article
      className="hg-card group relative h-[calc(82vw*1.32)] max-h-[80svh] w-[82vw] shrink-0 overflow-hidden rounded-[2rem] border border-white/10 lg:h-[74vh] lg:w-[36vw] lg:max-w-[40rem]"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => { setHover(false); setFrame(0); }}
      data-cursor="View"
    >
      <div className="hg-img absolute inset-[-8%]">
        <Image key={src} src={src} alt={`${p.title}: ${p.tag}`} fill sizes="(max-width:1024px) 82vw, 36vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
      <div className="absolute left-0 top-0 flex w-full items-start justify-between p-6 md:p-8">
        <span className="font-display text-sm font-bold text-brand">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <span className="rounded-full border border-white/25 bg-obsidian/40 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] backdrop-blur">{p.category}</span>
      </div>
      <div className="absolute bottom-0 p-6 md:p-10">
        <p className="eyebrow mb-3">{p.tag}</p>
        <h3 className="font-display text-[clamp(1.8rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.95]">{p.title}</h3>
        <p className="mt-4 max-w-md text-sm text-white/75 md:text-base">{p.blurb}</p>
      </div>
    </article>
  );
}

export default function HorizontalGallery({ projects, endCta = true }) {
  const root = useRef(null);
  const track = useRef(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const q = window.matchMedia(DESKTOP_QUERY), r = window.matchMedia(REDUCED_QUERY);
    const f = () => setPinned(q.matches && !r.matches);
    f();
    q.addEventListener("change", f); r.addEventListener("change", f);
    return () => { q.removeEventListener("change", f); r.removeEventListener("change", f); };
  }, []);

  useGsapMedia(root, ({ gsap }) => {
    if (!pinned) return;
    const t = track.current;
    const dist = () => t.scrollWidth - window.innerWidth + 0;
    const tween = gsap.to(t, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: ".hg-stage", start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: (self) => gsap.set(".hg-bar", { scaleX: self.progress }) },
    });
    gsap.utils.toArray(".hg-card").forEach((card) => {
      gsap.fromTo(card.querySelector(".hg-img"), { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      gsap.fromTo(card, { clipPath: "inset(8% 6% 8% 6% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true } });
    });
  }, [pinned, projects.length]);

  return (
    <div ref={root}>
      <div className="hg-stage relative flex flex-col justify-center overflow-hidden py-10 lg:h-screen lg:py-0">
        <div className={pinned ? "relative" : ""}>
          <div ref={track} className={`flex items-center gap-5 will-change-transform lg:gap-8 ${pinned ? "w-max px-[8vw]" : "snap-row"}`} data-lenis-prevent-touch>
            {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} total={projects.length} />)}
            {endCta && (
              <TransitionLink href="/work" data-cursor="Open" className="group relative flex h-[72svh] min-h-[28rem] w-[82vw] shrink-0 flex-col items-start justify-between overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-electric/30 via-midnight/70 to-brand/20 p-8 lg:h-[74vh] lg:w-[30vw] lg:p-12">
                <p className="eyebrow">Complete showcase</p>
                <p className="display-md">Every campaign, every reel, one page.</p>
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand to-sky text-obsidian transition duration-500 group-hover:scale-110 group-hover:rotate-45"><ArrowUpRight className="h-9 w-9" /></span>
              </TransitionLink>
            )}
          </div>
        </div>
        {pinned && <div className="container-x absolute inset-x-0 bottom-8"><div className="h-px w-full bg-white/15"><div className="hg-bar h-px origin-left scale-x-0 bg-gradient-to-r from-brand to-electric" style={{ height: 2, marginTop: -0.5 }} /></div></div>}
      </div>
      {!pinned && <p className="container-x mt-2 text-center text-xs uppercase tracking-[0.25em] text-white/40 lg:hidden">Swipe →</p>}
    </div>
  );
}

"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import { PROJECTS, WORK_FILTERS, tile } from "@/lib/constants";
import { useSite } from "../layout/Providers";
import ScrollReveal from "../animations/ScrollReveal";

function Lightbox({ project, index, onClose, onNav }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const key = (e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") onNav(1); if (e.key === "ArrowLeft") onNav(-1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onNav]);
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={`${project.title} gallery`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-xl" onClick={onClose} data-lenis-prevent>
      <button ref={closeRef} onClick={onClose} aria-label="Close gallery" className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 sm:right-8 sm:top-8"><X className="h-5 w-5" /></button>
      <button onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Previous" className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 sm:left-8"><ChevronLeft /></button>
      <button onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Next" className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 sm:right-8"><ChevronRight /></button>
      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="relative aspect-[3/4] h-[78svh] max-w-[92vw] overflow-hidden rounded-2xl border border-white/20" onClick={(e) => e.stopPropagation()}>
          <Image src={tile(project, index)} alt={`${project.title}, post ${index + 1} of ${project.tiles}`} fill sizes="90vw" className="object-cover" priority />
        </motion.div>
      </AnimatePresence>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">{project.title} · {index + 1}/{project.tiles}</p>
    </motion.div>
  );
}

export default function WorkShowcase() {
  const { lenis } = useSite();
  const [filter, setFilter] = useState("All");
  const [box, setBox] = useState(null); // { p, i }
  const list = PROJECTS.filter((p) => filter === "All" || p.filters.includes(filter));

  useEffect(() => {
    if (!box) return;
    lenis?.stop();
    return () => lenis?.start();
  }, [box, lenis]);
  const nav = useCallback((d) => setBox((b) => b && { p: b.p, i: (b.i + d + b.p.tiles) % b.p.tiles }), []);
  const close = useCallback(() => setBox(null), []);

  return (
    <section data-tone="obsidian" className="section pt-8" id="projects">
      <div className="container-x">
        <div className="sticky top-[4.9rem] z-30 -mx-[var(--pad)] mb-14 overflow-x-auto px-[var(--pad)] py-3 backdrop-blur-md" style={{ scrollbarWidth: "none" }}>
          <div role="group" aria-label="Filter projects" className="flex w-max gap-2">
            {WORK_FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`relative rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition ${filter === f ? "border-transparent text-obsidian" : "border-white/20 text-white/70 hover:border-sky hover:text-white"}`}>
                {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-sky" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {list.map((p, pi) => (
            <motion.article key={p.id} layout initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mb-28 last:mb-0" id={p.id} aria-labelledby={`${p.id}-t`}>
              <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <p className="eyebrow mb-4">{String(pi + 1).padStart(2, "0")} · {p.category}</p>
                  <h2 id={`${p.id}-t`} className="display-lg">{p.title}</h2>
                </div>
                <div className="md:col-span-5"><p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">{p.tag}</p><p className="mt-3 text-lg text-white/70">{p.blurb}</p></div>
              </div>
              <ul className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
                {Array.from({ length: p.tiles }, (_, i) => (
                  <ScrollReveal as="li" key={i} kind="mask" delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid md:mb-5">
                    <button onClick={() => setBox({ p, i })} data-cursor="Open" aria-label={`Open ${p.title} post ${i + 1}`} className="group relative block w-full overflow-hidden rounded-2xl border border-white/10">
                      <Image src={tile(p, i)} alt={`${p.title} content, post ${i + 1}`} width={302} height={400} sizes="(max-width:768px) 50vw, (max-width:1280px) 33vw, 25vw" className="h-auto w-full transition duration-700 group-hover:scale-[1.08]" />
                      <span className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-brand text-obsidian opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"><Play className="h-4 w-4 fill-current" /></span>
                    </button>
                  </ScrollReveal>
                ))}
              </ul>
            </motion.article>
          ))}
        </AnimatePresence>
        {list.length === 0 && <p className="py-20 text-center text-white/60">No projects in this category yet.</p>}
      </div>
      <AnimatePresence>{box && <Lightbox project={box.p} index={box.i} onClose={close} onNav={nav} />}</AnimatePresence>
    </section>
  );
}

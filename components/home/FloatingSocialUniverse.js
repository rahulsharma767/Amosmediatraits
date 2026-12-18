"use client";
import { useRef } from "react";
import Image from "next/image";
import { Bookmark, Heart, MessageCircle, Play, Send, Share2 } from "lucide-react";
import { useGsapMedia } from "@/lib/useGsapMedia";
import { PROJECTS, SITE, tile } from "@/lib/constants";
import KineticText from "../animations/KineticText";
import MagneticButton from "../animations/MagneticButton";
import LogoMark from "../ui/Logo";
import { InstagramIcon } from "../ui/Icons";

function Phone({ src, label }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <Image src={src} alt="" fill sizes="(max-width:768px) 40vw, 20vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
        <span className="absolute left-3 top-8 text-[0.6rem] font-bold tracking-wide">{label}</span>
        <div className="absolute bottom-4 right-2.5 flex flex-col items-center gap-3 text-white"><Heart className="h-4 w-4" /><MessageCircle className="h-4 w-4" /><Send className="h-4 w-4" /><Bookmark className="h-4 w-4" /></div>
        <div className="absolute bottom-4 left-3 flex items-center gap-1.5"><span className="h-5 w-5 rounded-full bg-black p-0.5 ring-1 ring-brand"><LogoMark icons={false} className="h-full w-full" /></span><span className="text-[0.55rem] font-semibold">amosmediatraits</span></div>
      </div>
    </div>
  );
}
function Thumb({ src }) {
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-white/20 shadow-2xl">
      <Image src={src} alt="" fill sizes="12vw" className="object-cover" />
      <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 backdrop-blur"><Play className="h-3 w-3 fill-white" /></span>
    </div>
  );
}
const Chip = ({ icon: I, children }) => (
  <div className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"><I className="h-4 w-4 text-brand" />{children}</div>
);

export default function FloatingSocialUniverse() {
  const root = useRef(null);
  useGsapMedia(root, ({ gsap, reduce, desktop }) => {
    const items = gsap.utils.toArray(".fu-item");
    if (reduce) return;
    items.forEach((el) => {
      const d = parseFloat(el.dataset.depth);
      gsap.fromTo(el, { yPercent: d * 28 }, { yPercent: -d * 28, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      gsap.from(el.firstChild, { opacity: 0, scale: 0.8, y: 60, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%", once: true }, delay: d * 0.4 });
      gsap.to(el.firstChild, { y: `+=${10 + d * 10}`, rotate: `+=${d * 2}`, duration: 3 + d * 2, ease: "sine.inOut", repeat: -1, yoyo: true });
    });
    let move;
    if (desktop) {
      const setters = items.map((el) => ({ x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }), y: gsap.quickTo(el, "marginTop", { duration: 1.2, ease: "power3" }), d: parseFloat(el.dataset.depth) }));
      move = (e) => {
        const r = root.current.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        setters.forEach((s) => { s.x(nx * s.d * -90); s.y(ny * s.d * -60); });
      };
      root.current.addEventListener("pointermove", move);
    }
    return () => move && root.current?.removeEventListener("pointermove", move);
  }, []);

  const [k, a, p] = PROJECTS;
  return (
    <section ref={root} data-tone="midnight" className="relative min-h-[130svh] overflow-hidden py-24 md:min-h-[120vh]" aria-labelledby="universe-title">
      <div className="container-x relative z-20 pt-[4vh] text-center">
        <p className="eyebrow mb-5">Creative universe</p>
        <KineticText as="h2" id="universe-title" className="display-lg mx-auto max-w-[20ch]">Your brand, in everyone&apos;s feed.</KineticText>
        <p className="lead mx-auto mt-6">Reels, creatives and campaigns, planned as one connected presence.</p>
        <div className="mt-8 flex justify-center"><MagneticButton href="/work" variant="primary" rollText="See the work" /></div>
      </div>

      {/* Floating collage. Decorative; hidden pieces on small screens keep mobile light. */}
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <div className="fu-item absolute left-[4%] top-[58%] w-[34vw] max-w-[220px] md:left-[7%] md:top-[30%] md:w-[15vw]" data-depth="0.9"><div><Phone src={tile(k, 4)} label="Reels" /></div></div>
        <div className="fu-item absolute right-[4%] top-[52%] w-[38vw] max-w-[250px] md:right-[8%] md:top-[26%] md:w-[17vw]" data-depth="1.3"><div><Phone src={tile(a, 6)} label="Reels" /></div></div>
        <div className="fu-item absolute left-[32%] top-[74%] w-[30vw] max-w-[190px] md:left-[40%] md:top-[64%] md:w-[13vw]" data-depth="0.6"><div><Phone src={tile(p, 7)} label="Reels" /></div></div>
        <div className="fu-item absolute left-[26%] top-[40%] hidden w-[16vw] md:block" data-depth="1.6"><div className="glass overflow-hidden rounded-2xl p-2">
          <div className="mb-2 flex items-center gap-2 px-1"><span className="h-6 w-6 rounded-full bg-black p-0.5 ring-1 ring-brand"><LogoMark icons={false} className="h-full w-full" /></span><span className="text-[0.65rem] font-bold">{SITE.instagramHandle.slice(1)}</span></div>
          <div className="relative aspect-square overflow-hidden rounded-xl"><Image src={tile(k, 1)} alt="" fill sizes="16vw" className="object-cover" /></div>
          <div className="flex gap-3 px-1 pt-2"><Heart className="h-4 w-4" /><MessageCircle className="h-4 w-4" /><Share2 className="h-4 w-4" /></div>
        </div></div>
        <div className="fu-item absolute right-[26%] top-[58%] hidden w-[8vw] md:block" data-depth="1.1"><div><Thumb src={tile(p, 3)} /></div></div>
        <div className="fu-item absolute left-[2%] top-[86%] hidden w-[7vw] md:left-[24%] md:top-[70%] md:block" data-depth="0.7"><div><Thumb src={tile(a, 9)} /></div></div>
        <div className="fu-item absolute right-[6%] top-[84%] md:right-[22%] md:top-[18%]" data-depth="1.8"><div><Chip icon={Heart}>Engagement</Chip></div></div>
        <div className="fu-item absolute left-[6%] top-[48%] hidden md:left-[4%] md:top-[72%] md:block" data-depth="1.4"><div><Chip icon={Play}>Reels</Chip></div></div>
        <div className="fu-item absolute right-[3%] top-[90%] hidden md:right-[4%] md:top-[66%] md:block" data-depth="1.0"><div><Chip icon={Share2}>Reach</Chip></div></div>
        <div className="fu-item absolute left-[40%] top-[20%] hidden md:block" data-depth="0.5"><div><Chip icon={Bookmark}>Saves</Chip></div></div>
        <div className="fu-item pointer-events-auto absolute right-[40%] top-[84%] hidden md:block" data-depth="1.2"><div>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" data-cursor="Follow" className="glass flex items-center gap-3 rounded-2xl p-3 pr-5 transition hover:border-brand/60">
            <span className="h-11 w-11 rounded-full bg-black p-1.5 ring-2 ring-brand"><LogoMark icons={false} className="h-full w-full" /></span>
            <span className="text-left"><span className="block text-sm font-bold">Amos Media Traits</span><span className="flex items-center gap-1 text-xs text-brand"><InstagramIcon className="h-3 w-3" />{SITE.instagramHandle}</span></span>
          </a>
        </div></div>
      </div>
    </section>
  );
}

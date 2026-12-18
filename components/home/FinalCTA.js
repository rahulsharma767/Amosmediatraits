"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useGsapMedia } from "@/lib/useGsapMedia";
import { whatsappUrl } from "@/lib/whatsapp";
import KineticText from "../animations/KineticText";
import MagneticButton from "../animations/MagneticButton";
import { WhatsAppIcon } from "../ui/Icons";

export default function FinalCTA({ eyebrow = "Looking for a team to strengthen your brand's digital presence?", headline = "Let's make your brand impossible to ignore.", sub = "Let's build something people remember." }) {
  const root = useRef(null);
  useGsapMedia(root, ({ gsap, reduce }) => {
    if (reduce) return;
    gsap.fromTo(".cta-ring", { scale: 0.6, opacity: 0 }, { scale: 1.1, opacity: 1, stagger: 0.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 1 } });
  }, []);
  return (
    <section ref={root} data-tone="electric" className="section relative overflow-hidden text-center" id="start">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        {[60, 90, 120].map((s) => <div key={s} className="cta-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky/25" style={{ width: `${s}vmin`, height: `${s}vmin` }} />)}
      </div>
      <div className="container-x relative z-10">
        <p className="eyebrow mx-auto mb-8 max-w-xl">{eyebrow}</p>
        <KineticText as="h2" className="display-xl k-grad mx-auto max-w-[20ch]">{headline}</KineticText>
        <p className="lead mx-auto mt-8">{sub}</p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href={whatsappUrl()} external variant="primary" rollText="Start on WhatsApp" icon={<WhatsAppIcon className="h-5 w-5" />} className="min-h-14 px-8" />
          <MagneticButton href="/about#contact" variant="ghost" rollText="Send an enquiry" icon={<ArrowUpRight className="h-4 w-4" />} className="min-h-14 px-8" />
        </div>
      </div>
    </section>
  );
}

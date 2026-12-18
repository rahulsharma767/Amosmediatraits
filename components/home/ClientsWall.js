import Image from "next/image";
import { CLIENTS_SOCIAL, CLIENTS_CREATOR } from "@/lib/constants";
import Marquee from "../animations/Marquee";
import KineticText from "../animations/KineticText";

function Logo({ c, h }) {
  return (
    <div className="mx-3 flex h-28 w-52 items-center justify-center rounded-2xl border border-white/10 bg-black/60 px-5 backdrop-blur md:mx-4 md:h-32 md:w-60">
      <Image src={c.src} alt={c.name} width={c.w || 300} height={c.h || 160} sizes="240px" className={`logo-tile max-h-[5.5rem] w-auto object-contain md:max-h-24 ${h || ""}`} />
    </div>
  );
}
export const Row = ({ list, dur, rev }) => (
  <div className="overflow-hidden py-3" style={{ maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}>
    <div className="marquee" style={{ "--dur": `${dur}s`, animationDirection: rev ? "reverse" : "normal" }}>
      {[0, 1].map((k) => <div key={k} className="flex shrink-0" aria-hidden={k ? "true" : undefined}>{list.map((c) => <Logo key={`${k}-${c.name}`} c={c} />)}</div>)}
    </div>
  </div>
);

export default function ClientsWall({ compact = false }) {
  return (
    <section data-tone="obsidian" className={compact ? "py-16" : "section"} id="brands">
      <div className="container-x mb-12">
        <p className="eyebrow mb-5">Brands in our portfolio</p>
        <KineticText className="display-md max-w-[22ch]">Brands that trusted us with their voice.</KineticText>
      </div>
      <p className="container-x mb-2 text-xs font-bold uppercase tracking-[0.24em] text-white/50">Social media management</p>
      <Row list={CLIENTS_SOCIAL} dur={48} />
      <p className="container-x mb-2 mt-8 text-xs font-bold uppercase tracking-[0.24em] text-white/50">Creator collaborations</p>
      <Row list={CLIENTS_CREATOR} dur={52} rev />
    </section>
  );
}

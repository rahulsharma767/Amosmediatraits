import KineticText from "../animations/KineticText";

export default function PageHero({ eyebrow, title, accent, children, tone = "obsidian" }) {
  return (
    <section data-tone={tone} className="relative flex min-h-[78svh] items-end overflow-hidden pb-16 pt-40 md:min-h-[88svh] md:pb-24">
      <div className="pointer-events-none absolute -right-[10vmax] top-[8%] h-[60vmax] w-[60vmax] max-w-[900px] opacity-60" aria-hidden="true">
        <svg viewBox="0 0 400 400" fill="none" stroke="#62BFFF" strokeWidth="0.6" className="h-full w-full" style={{ animation: "spinSlow 90s linear infinite" }}>
          {[1, 0.78, 0.56, 0.34].map((s, i) => <polygon key={i} points={`200,${200 - 170 * s} ${200 + 160 * s},${200 + 130 * s} ${200 - 160 * s},${200 + 130 * s}`} strokeOpacity={0.9 - i * 0.18} />)}
        </svg>
      </div>
      <div className="container-x relative z-10">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="display-xl max-w-[22ch]">
          <KineticText as="span" mode="chars" trigger="load" className="block">{title}</KineticText>
          {accent && <KineticText as="span" mode="chars" trigger="load" delay={0.35} className="k-grad block">{accent}</KineticText>}
        </h1>
        {children && <div className="lead mt-8">{children}</div>}
      </div>
    </section>
  );
}

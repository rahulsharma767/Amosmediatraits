export default function Marquee({ items, duration = 45, className = "", itemClass = "", separator = "✦" }) {
  const row = (k) => (
    <div className="flex shrink-0 items-center" aria-hidden={k === 1 ? "true" : undefined}>
      {items.map((t, i) => (
        <span key={`${k}-${i}`} className={`flex items-center ${itemClass}`}>
          <span>{t}</span>
          <span className="mx-[0.6em] text-brand">{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee" style={{ "--dur": `${duration}s` }}>{row(0)}{row(1)}</div>
    </div>
  );
}

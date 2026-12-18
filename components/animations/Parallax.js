"use client";
import { useRef } from "react";
import { useGsapMedia } from "@/lib/useGsapMedia";

/** Scroll-linked vertical drift. speed in percent of own height (e.g. -12 / 18). */
export default function Parallax({ speed = -10, scale, className = "", children, ...rest }) {
  const ref = useRef(null);
  useGsapMedia(ref, ({ gsap, reduce, desktop }) => {
    if (reduce) return;
    const s = desktop ? speed : speed * 0.45;
    gsap.fromTo(ref.current, { yPercent: -s }, { yPercent: s, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    if (scale) gsap.fromTo(ref.current, { scale: scale[0] }, { scale: scale[1], ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  }, [speed]);
  return <div ref={ref} className={className} {...rest}>{children}</div>;
}

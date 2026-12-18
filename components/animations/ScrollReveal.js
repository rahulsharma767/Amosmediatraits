"use client";
import { useRef } from "react";
import { useGsapMedia } from "@/lib/useGsapMedia";

/**
 * Wrapper that reveals its children on scroll.
 * kind: up | fade | mask (clip-path wipe) | scale | left | right
 */
export default function ScrollReveal({ kind = "up", delay = 0, duration = 1.1, stagger = 0, children, className = "", as: Tag = "div", start = "top 88%", ...rest }) {
  const ref = useRef(null);
  useGsapMedia(ref, ({ gsap, reduce }) => {
    const el = ref.current;
    const targets = stagger ? Array.from(el.children) : el;
    if (reduce) { gsap.set(targets, { clearProps: "all" }); return; }
    const from = {
      up: { y: 50, opacity: 0 },
      fade: { opacity: 0 },
      scale: { scale: 0.92, opacity: 0 },
      left: { x: -60, opacity: 0 },
      right: { x: 60, opacity: 0 },
      mask: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 },
    }[kind];
    const to = { y: 0, x: 0, opacity: 1, scale: 1, duration, delay, ease: "expo.out", stagger };
    if (kind === "mask") { to.clipPath = "inset(0% 0% 0% 0%)"; to.clearProps = "clipPath"; }
    gsap.fromTo(targets, from, { ...to, scrollTrigger: { trigger: el, start, once: true } });
  }, []);
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}

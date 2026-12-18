"use client";
import { useEffect, useRef } from "react";
import { registerGsap, ScrollTrigger, splitText } from "@/lib/animations";
import { onReady } from "@/lib/ready";

/**
 * Kinetic headline. mode: "words" | "chars". trigger: "load" (waits for intro) | "scroll".
 * Mask reveal: each word sits in an overflow-hidden mask and rises into place.
 */
export default function KineticText({ as: Tag = "h2", mode = "words", trigger = "scroll", delay = 0, stagger, className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const gsap = registerGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("k-ready"); return; }
    const split = splitText(el);
    const targets = mode === "chars" ? split.chars : split.words;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const st = stagger ?? (mode === "chars" ? (mobile ? 0.012 : 0.022) : 0.07);
    gsap.set(targets, { yPercent: 115, rotate: mode === "chars" ? 8 : 4, opacity: 0 });
    el.classList.add("k-ready");
    const play = () => gsap.to(targets, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.05, ease: "expo.out", stagger: st, delay });
    let st1, off;
    if (trigger === "load") off = onReady(play);
    else st1 = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
    return () => { off?.(); st1?.kill(); gsap.killTweensOf(targets); split.revert(); el.classList.remove("k-ready"); };
  }, [mode, trigger, delay, stagger, children]);
  return <Tag ref={ref} data-k className={className} {...rest}>{children}</Tag>;
}

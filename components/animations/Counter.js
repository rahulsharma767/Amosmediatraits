"use client";
import { useRef } from "react";
import { useGsapMedia } from "@/lib/useGsapMedia";

export default function Counter({ value, suffix = "", className = "" }) {
  const ref = useRef(null);
  useGsapMedia(ref, ({ gsap, reduce }) => {
    const el = ref.current;
    if (reduce) { el.textContent = value + suffix; return; }
    const o = { v: 0 };
    gsap.to(o, { v: value, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = Math.round(o.v) + suffix) });
  }, [value]);
  return <span ref={ref} className={className}>{value}{suffix}</span>;
}

"use client";
import { forwardRef, useImperativeHandle, useRef } from "react";
import gsap from "gsap";
import { LOGO } from "@/lib/logoPaths";

const COLS = 5;
const PageTransitionOverlay = forwardRef(function PageTransitionOverlay(_, ref) {
  const root = useRef(null);
  useImperativeHandle(ref, () => ({
    cover() {
      const el = root.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return Promise.resolve();
      return new Promise((res) => {
        gsap.set(el, { display: "block" });
        gsap.set(el.querySelectorAll(".pt-col"), { yPercent: 101 });
        gsap.set(el.querySelector(".pt-mark"), { opacity: 0, scale: 0.85 });
        gsap
          .timeline({ onComplete: res })
          .to(el.querySelectorAll(".pt-col"), { yPercent: 0, duration: 0.6, ease: "power4.inOut", stagger: 0.055 })
          .to(el.querySelector(".pt-mark"), { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, "-=0.25");
      });
    },
    reveal() {
      const el = root.current;
      gsap
        .timeline({ onComplete: () => gsap.set(el, { display: "none" }) })
        .to(el.querySelector(".pt-mark"), { opacity: 0, scale: 1.1, duration: 0.25 })
        .to(el.querySelectorAll(".pt-col"), { yPercent: -101, duration: 0.7, ease: "power4.inOut", stagger: 0.05 }, "-=0.05");
    },
  }));
  return (
    <div ref={root} className="fixed inset-0 z-[90] hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="pt-col h-full flex-1" style={{ background: i % 2 ? "linear-gradient(#071426,#0b2a52)" : "linear-gradient(#050505,#071426)", boxShadow: "inset -1px 0 0 rgba(98,191,255,.18)" }} />
        ))}
      </div>
      <svg className="pt-mark absolute left-1/2 top-1/2 w-28 -translate-x-1/2 -translate-y-1/2" viewBox="110 70 320 250">
        {LOGO.tri.map((d, i) => <path key={i} d={d} fill="#fff" fillRule="evenodd" />)}
        {LOGO.cyan.map((d, i) => <path key={i} d={d} fill="#40D0D4" fillRule="evenodd" />)}
      </svg>
    </div>
  );
});
export default PageTransitionOverlay;

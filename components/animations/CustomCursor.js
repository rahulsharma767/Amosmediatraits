"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DESKTOP_QUERY } from "@/lib/animations";

export default function CustomCursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => {};
    const start = () => {
      cleanup();
      if (!mq.matches || reduce) { document.documentElement.classList.remove("has-cursor"); return; }
      document.documentElement.classList.add("has-cursor");
      const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" }), dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
      const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" }), ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
      gsap.set([dot.current, ring.current], { opacity: 0 });
      let shown = false;
      const move = (e) => {
        if (!shown) { shown = true; gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY }); gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 }); }
        dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      };
      const over = (e) => {
        const t = e.target.closest?.("a, button, [role='button'], [data-cursor], input, textarea, select, summary");
        if (!t) { gsap.to(ring.current, { scale: 1, backgroundColor: "rgba(64,208,212,0)", duration: 0.35 }); gsap.to(dot.current, { scale: 1, duration: 0.3 }); setText(""); return; }
        const lbl = t.dataset?.cursor;
        const isField = t.matches("input, textarea, select");
        gsap.to(dot.current, { scale: isField ? 0 : 0.5, duration: 0.3 });
        gsap.to(ring.current, { scale: lbl ? 2.6 : isField ? 0.6 : 1.8, backgroundColor: lbl ? "rgba(64,208,212,0.92)" : "rgba(64,208,212,0.12)", duration: 0.4, ease: "power3.out" });
        setText(lbl || "");
      };
      const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
      const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      document.documentElement.addEventListener("pointerenter", enter);
      cleanup = () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.documentElement.removeEventListener("pointerenter", enter);
        document.documentElement.classList.remove("has-cursor");
      };
    };
    start();
    mq.addEventListener("change", start);
    return () => { mq.removeEventListener("change", start); cleanup(); };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={ring} className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-brand/80 text-[0.2rem] font-bold text-obsidian">
        <span ref={label} className="whitespace-nowrap text-[0.28rem] leading-none tracking-[0.12em] uppercase">{text}</span>
      </div>
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_12px_2px_rgba(64,208,212,.8)]" />
    </div>
  );
}

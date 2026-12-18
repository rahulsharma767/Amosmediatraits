"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LOGO } from "@/lib/logoPaths";
import { markReady } from "@/lib/ready";

const KEY = "amt-intro-v1";

function prep(paths) {
  paths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
  });
}

export default function Preloader() {
  const root = useRef(null);
  const [gone, setGone] = useState(false);
  const tlRef = useRef(null);

  useEffect(() => {
    const el = root.current;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser state (date / scroll / session / Lenis instance)
    if (seen) { setGone(true); markReady(); return; }

    const q = (s) => Array.from(el.querySelectorAll(s));
    const tri = q(".l-tri"), cyan = q(".l-cyan"), icons = q(".l-icon"), word = q(".l-word");
    prep([...tri, ...cyan, ...word]);

    const finish = () => {
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      setGone(true);
    };
    const exit = (tl) => {
      tl.add(() => markReady(), ">-0.15")
        .to(el.querySelector(".intro-logo"), { scale: 1.06, opacity: 0, duration: 0.7, ease: "power2.in" }, "<")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.inOut", onComplete: finish }, "<0.15");
    };

    gsap.set(el.querySelectorAll(".l-fill"), { opacity: 0 });
    gsap.set(icons, { opacity: 0, scale: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });

    let tl;
    if (reduce) {
      gsap.set([tri, cyan, word], { strokeDashoffset: 0 });
      tl = gsap.timeline().set(el.querySelectorAll(".l-fill, .l-icon"), { opacity: 1, scale: 1 }).to({}, { duration: 0.6 });
      exit(tl);
    } else {
      tl = gsap.timeline({ delay: 0.2 });
      tl.to(el.querySelector(".intro-glow"), { opacity: 1, scale: 1, duration: 2.4, ease: "power2.out" }, 0)
        .to(tri, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
        .to(cyan, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.35)
        .to(el.querySelectorAll(".l-tri-fill"), { opacity: 1, duration: 0.6 }, 1.0)
        .to(el.querySelectorAll(".l-cyan-fill"), { opacity: 1, duration: 0.6 }, 1.25)
        .fromTo(icons, { x: -34, y: 34 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)", stagger: { each: 0.028, from: "start" } }, 1.55)
        .to(word, { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut", stagger: 0.18 }, 2.1)
        .to(el.querySelectorAll(".l-word-fill"), { opacity: 1, duration: 0.5 }, 3.0)
        .to(el.querySelector(".intro-line"), { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, 2.9);
      tl.to({}, { duration: 0.55 });
      exit(tl);
    }
    tlRef.current = tl;
    const failsafe = setTimeout(() => { markReady(); setGone(true); }, 9000);
    return () => { clearTimeout(failsafe); tl.kill(); };
  }, []);

  const skip = () => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.progress(1); // jumps through the sequence, exit tween completes quickly
  };

  if (gone) return null;
  return (
    <div ref={root} className="intro fixed inset-0 z-[95] flex items-center justify-center bg-black" role="dialog" aria-label="Amos Media Traits intro animation" style={{ clipPath: "inset(0 0 0 0)" }}>
      <div className="intro-glow pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full opacity-0" style={{ background: "radial-gradient(circle, rgba(22,119,255,.32), rgba(64,208,212,.14) 45%, transparent 68%)", filter: "blur(30px)" }} />
      <div className="intro-logo relative w-[min(88vw,560px)]">
        <svg viewBox="60 70 370 355" className="w-full overflow-visible" role="img" aria-label="Amos Media Traits logo">
          {LOGO.tri.map((d, i) => (
            <g key={`t${i}`}>
              <path className="l-tri-fill l-fill" d={d} fill="#fff" fillRule="evenodd" />
              <path className="l-tri" d={d} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
          ))}
          {LOGO.cyan.map((d, i) => (
            <g key={`c${i}`}>
              <path className="l-cyan-fill l-fill" d={d} fill="#40D0D4" fillRule="evenodd" />
              <path className="l-cyan" d={d} fill="none" stroke="#62BFFF" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
          ))}
          {LOGO.icons.map((d, i) => <path key={`i${i}`} className="l-icon" d={d} fill="#fff" fillRule="evenodd" />)}
          {LOGO.word.map((d, i) => (
            <g key={`w${i}`}>
              <path className="l-word-fill l-fill" d={d} fill="#fff" fillRule="evenodd" />
              <path className="l-word" d={d} fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
        <div className="intro-line mx-auto mt-3 h-px w-2/3 origin-center scale-x-0 bg-gradient-to-r from-transparent via-brand to-transparent" />
        <p className="mt-4 text-center text-[0.65rem] font-bold uppercase tracking-[0.5em] text-white/60">Amos Media Traits</p>
      </div>
      <button onClick={skip} className="absolute bottom-6 right-6 rounded-full border border-white/25 px-5 py-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white/80 transition hover:border-brand hover:text-brand sm:bottom-10 sm:right-10">
        Skip intro
      </button>
    </div>
  );
}

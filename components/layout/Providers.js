"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { registerGsap, ScrollTrigger } from "@/lib/animations";
import Ambient from "./Ambient";
import CustomCursor from "../animations/CustomCursor";
import Preloader from "./Preloader";
import PageTransitionOverlay from "./PageTransition";
import WhatsAppFloat from "../ui/WhatsAppFloat";

const Ctx = createContext({ lenis: null, go: () => {} });
export const useSite = () => useContext(Ctx);

export default function Providers({ children }) {
  const lenisRef = useRef(null);
  const overlayRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const [lenis, setLenis] = useState(null);
  const pendingRef = useRef(null);

  // Smooth scrolling (desktop wheel only; native touch scrolling is preserved)
  useEffect(() => {
    const gsap = registerGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const l = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false, smoothWheel: true });
    lenisRef.current = l;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser state (date / scroll / session / Lenis instance)
    setLenis(l);
    l.on("scroll", ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Colour tone controller: sections declare data-tone, background morphs between them.
  useEffect(() => {
    const gsap = registerGsap();
    const TONES = {
      obsidian: { "--bg": "#050505", "--glow-a": "rgba(64,208,212,0.13)", "--glow-b": "rgba(22,119,255,0.09)" },
      midnight: { "--bg": "#071426", "--glow-a": "rgba(22,119,255,0.28)", "--glow-b": "rgba(64,208,212,0.16)" },
      electric: { "--bg": "#06182f", "--glow-a": "rgba(98,191,255,0.30)", "--glow-b": "rgba(22,119,255,0.30)" },
    };
    const root = document.documentElement;
    const cur = { ...TONES.obsidian };
    let tw;
    const toneTo = (t) => {
      const from = { ...cur };
      const o = { p: 0 };
      tw?.kill();
      tw = gsap.to(o, {
        p: 1, duration: 1.4, ease: "power2.inOut",
        onUpdate: () => Object.keys(t).forEach((k) => { cur[k] = gsap.utils.interpolate(from[k], t[k], o.p); root.style.setProperty(k, cur[k]); }),
      });
    };
    const timer = setTimeout(() => {
      document.querySelectorAll("[data-tone]").forEach((el) => {
        const t = TONES[el.dataset.tone] || TONES.obsidian;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && toneTo(t),
        });
      });
      ScrollTrigger.refresh();
    }, 350);
    return () => {
      clearTimeout(timer);
      tw?.kill();
      ScrollTrigger.getAll().filter((s) => s.vars.onToggle).forEach((s) => s.kill());
    };
  }, [pathname]);

  // Reveal new page after navigation
  useEffect(() => {
    const l = lenisRef.current;
    if (l) l.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) (l ? l.scrollTo(el, { offset: -80, duration: 1.4 }) : el.scrollIntoView());
      }, 600);
    }
    if (pendingRef.current) {
      pendingRef.current.reveal();
      pendingRef.current = null;
    }
  }, [pathname]);

  const go = useCallback(
    (href) => {
      const [path, hash] = href.split("#");
      const target = path || pathname;
      if (target === pathname) {
        const el = hash && document.getElementById(hash);
        if (el) lenisRef.current ? lenisRef.current.scrollTo(el, { offset: -80, duration: 1.4 }) : el.scrollIntoView({ behavior: "smooth" });
        else lenisRef.current ? lenisRef.current.scrollTo(0, { duration: 1.2 }) : window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const ov = overlayRef.current;
      if (!ov) return router.push(href);
      ov.cover().then(() => {
        pendingRef.current = ov;
        router.push(href);
        setTimeout(() => { if (pendingRef.current) { pendingRef.current.reveal(); pendingRef.current = null; } }, 2500); // failsafe
      });
    },
    [pathname, router]
  );

  return (
    <Ctx.Provider value={{ lenis, go }}>
      <Ambient />
      <Preloader />
      <PageTransitionOverlay ref={overlayRef} />
      <CustomCursor />
      {children}
      <WhatsAppFloat />
      <div className="grain" aria-hidden="true" />
    </Ctx.Provider>
  );
}

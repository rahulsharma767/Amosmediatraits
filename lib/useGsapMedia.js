"use client";
import { useEffect } from "react";
import { registerGsap, ScrollTrigger, DESKTOP_QUERY, REDUCED_QUERY } from "./animations";

/** Runs setup inside gsap.matchMedia scoped to a ref; everything is reverted on unmount. */
export function useGsapMedia(scopeRef, setup, deps = []) {
  useEffect(() => {
    const gsap = registerGsap();
    const mm = gsap.matchMedia(scopeRef.current || undefined);
    mm.add({ desktop: DESKTOP_QUERY, reduce: REDUCED_QUERY }, (ctx) => {
      const { desktop, reduce } = ctx.conditions;
      return setup({ gsap, ScrollTrigger, desktop, reduce, scope: scopeRef.current });
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

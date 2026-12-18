"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DESKTOP_QUERY } from "@/lib/animations";
import TransitionLink from "../ui/TransitionLink";

/**
 * Magnetic CTA. Renders a TransitionLink (internal href), an <a> (external href) or a <button>.
 * variant: primary | ghost | bare
 */
export default function MagneticButton({ href, external, variant = "primary", strength = 0.35, className = "", children, rollText, icon, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(DESKTOP_QUERY).matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); gsap.set(el, { x: 0, y: 0 }); };
  }, [strength]);

  const cls = `${variant === "bare" ? "" : `btn btn-${variant}`} ${className}`;
  const inner = (
    <>
      {variant === "ghost" && <span className="btn-fill" aria-hidden="true" />}
      {rollText ? (
        <span className="btn-roll"><span><span className="block">{rollText}</span><span className="block" aria-hidden="true">{rollText}</span></span></span>
      ) : children}
      {icon}
    </>
  );
  if (href && external) return <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{inner}</a>;
  if (href) return <TransitionLink ref={ref} href={href} className={cls} {...rest}>{inner}</TransitionLink>;
  return <button ref={ref} className={cls} {...rest}>{inner}</button>;
}

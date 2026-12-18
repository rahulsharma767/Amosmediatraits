"use client";
import { useEffect, useRef } from "react";

const COLORS = ["rgba(98,191,255,", "rgba(64,208,212,", "rgba(255,255,255,", "rgba(22,119,255,"];

export default function Ambient() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
    let w, h, raf, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    const N = reduce ? 18 : mobile ? 26 : 70;
    const mouse = { x: -999, y: -999 };
    const ps = [];
    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    for (let i = 0; i < N; i++) {
      ps.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.15, vy: -(Math.random() * 0.25 + 0.05),
        c: COLORS[(Math.random() * COLORS.length) | 0],
        a: Math.random() * 0.5 + 0.15, t: Math.random() * 6.28,
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.t += 0.01;
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 0.8; p.x += (dx / 40) * f; p.y += (dy / 40) * f; }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        const a = p.a * (0.6 + 0.4 * Math.sin(p.t));
        ctx.beginPath();
        ctx.fillStyle = p.c + a + ")";
        ctx.shadowColor = p.c + "0.8)"; ctx.shadowBlur = p.r * 5;
        ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onVis = () => { running = !document.hidden; if (running && !reduce) { cancelAnimationFrame(raf); draw(); } };
    if (!mobile) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-pattern" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

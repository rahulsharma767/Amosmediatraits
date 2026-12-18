"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappUrl } from "@/lib/whatsapp";
import { onReady } from "@/lib/ready";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  useEffect(() => onReady(() => setShow(true)), []);
  // Step aside while the contact form (or anything marked data-hide-float) is on screen
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser state (date / scroll / session / Lenis instance)
    setHidden(false);
    const t = setTimeout(() => {
      const els = document.querySelectorAll("[data-hide-float]");
      if (!els.length) return;
      const vis = new Set();
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
        setHidden(vis.size > 0);
      }, { threshold: 0.05 });
      els.forEach((e) => io.observe(e));
      cleanup = () => io.disconnect();
    }, 500);
    let cleanup = () => {};
    return () => { clearTimeout(t); cleanup(); };
  }, [pathname]);
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amos Media Traits on WhatsApp (opens in a new tab)"
      data-cursor="Chat"
      className={`wa-pulse fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand to-electric text-obsidian shadow-[0_10px_40px_-8px_rgba(22,119,255,.8)] transition duration-500 hover:scale-110 sm:bottom-8 sm:right-8 ${show && !hidden ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

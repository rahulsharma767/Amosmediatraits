"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/constants";
import { whatsappUrl } from "@/lib/whatsapp";
import { onReady } from "@/lib/ready";
import TransitionLink from "../ui/TransitionLink";
import MagneticButton from "../animations/MagneticButton";
import LogoMark from "../ui/Logo";
import { WhatsAppIcon, InstagramIcon } from "../ui/Icons";
import { useSite } from "./Providers";

function WhatsAppCTA({ compact = false, className = "" }) {
  return (
    <MagneticButton
      href={whatsappUrl()}
      external
      variant="bare"
      strength={0.3}
      data-cursor="WhatsApp"
      aria-label="Let's talk: chat with us on WhatsApp (opens in a new tab)"
      className={`group grad-border relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand/90 to-sky/90 text-obsidian shadow-[0_0_0_1px_rgba(255,255,255,.12)] transition-all duration-500 hover:shadow-[0_0_44px_-6px_rgba(22,119,255,.9)] hover:scale-[1.04] ${compact ? "h-10 px-3.5 text-[0.68rem]" : "h-12 px-6 text-xs"} font-bold uppercase tracking-[0.16em] ${className}`}
    >
      <WhatsAppIcon className={`transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 ${compact ? "h-4 w-4" : "h-5 w-5"}`} />
      <span>Let&apos;s Talk</span>
      <ArrowUpRight className={`transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${compact ? "hidden xs:block h-3.5 w-3.5" : "h-4 w-4"}`} />
    </MagneticButton>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { lenis } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => onReady(() => setReady(true)), []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser state (date / scroll / session / Lenis instance)
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { lenis?.start(); document.documentElement.style.overflow = prev; window.removeEventListener("keydown", esc); };
  }, [open, lenis]);

  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${scrolled || open ? "border-b border-white/10 bg-obsidian/60 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[120rem] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          <TransitionLink href="/" className="flex items-center gap-3" aria-label="Amos Media Traits, home" data-cursor="Home">
            <LogoMark className="h-9 w-auto sm:h-10" />
            <span className="hidden font-display text-[0.78rem] font-extrabold uppercase leading-[1.05] tracking-[0.18em] sm:block">Amos<br /><span className="text-brand">Media Traits</span></span>
          </TransitionLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
              {NAV.map((n) => (
                <li key={n.href} className="relative">
                  <TransitionLink href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`relative z-10 block rounded-full px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] transition-colors ${active(n.href) ? "text-obsidian" : "text-white/70 hover:text-white"}`}>
                    {n.label}
                  </TransitionLink>
                  {active(n.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-sky" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="lg:hidden"><WhatsAppCTA compact /></div>
            <div className="hidden lg:block"><WhatsAppCTA /></div>
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" initial={{ clipPath: "circle(0% at 90% 4%)" }} animate={{ clipPath: "circle(150% at 90% 4%)" }} exit={{ clipPath: "circle(0% at 90% 4%)" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-gradient-to-b from-midnight to-obsidian px-6 pb-10 pt-28" data-lenis-prevent>
            <ul className="flex flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <TransitionLink href={n.href} className={`flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-[clamp(1.7rem,8vw,2.6rem)] font-extrabold uppercase tracking-tight ${active(n.href) ? "text-brand" : "text-white"}`}>
                    <span className="text-xs font-bold tracking-[0.2em] text-white/40">0{i + 1}</span>{n.label}
                  </TransitionLink>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-10 flex flex-col gap-4">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full"><WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp</a>
              <a href={`mailto:${SITE.email}`} className="text-center text-sm text-white/70">{SITE.email}</a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-sm text-white/70"><InstagramIcon className="h-4 w-4" /> {SITE.instagramHandle}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

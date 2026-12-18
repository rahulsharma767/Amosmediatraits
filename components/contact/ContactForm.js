"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { BUDGETS, SERVICE_OPTIONS, SITE } from "@/lib/constants";
import { validateContact, MAX } from "@/lib/validation";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../ui/Icons";

const EMPTY = { name: "", email: "", company: "", service: "", budget: "", details: "", website: "" };

function Field({ id, label, error, children, hint }) {
  return (
    <div className="relative">
      {children}
      <label htmlFor={id} className="pointer-events-none absolute left-5 top-4 origin-left text-sm text-white/55 transition-all duration-300 peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-brand peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:scale-75 peer-[.filled]:-translate-y-3 peer-[.filled]:scale-75">{label}</label>
      <AnimatePresence>
        {error && <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -6, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 pl-2 text-xs font-semibold text-[#ff8a8a]">{error}</motion.p>}
      </AnimatePresence>
      {hint && !error && <p className="mt-1.5 pl-2 text-xs text-white/40">{hint}</p>}
    </div>
  );
}
const base = "peer w-full rounded-2xl border bg-white/[0.04] px-5 pb-2.5 pt-7 text-base text-white outline-none transition duration-300 focus:border-brand focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(64,208,212,.12)]";

export default function ContactForm() {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState("");
  const [notConfigured, setNotConfigured] = useState(false);
  const formRef = useRef(null);

  const set = (k) => (e) => {
    const val = e.target.value;
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const blur = (k) => () => { const er = validateContact(v); setErrors((s) => ({ ...s, [k]: er[k] })); };
  const cls = (k) => `${base} ${errors[k] ? "border-[#ff8a8a]" : "border-white/15"}`;
  const filled = (k) => (v[k] ? "filled" : "");

  const waFallback = () => whatsappUrl(`Hello Amos Media Traits! I'm ${v.name || "reaching out"}${v.company ? " from " + v.company : ""}. I'm interested in: ${v.service || "your services"}.${v.budget && v.budget !== BUDGETS[0] ? " Budget: " + v.budget + "." : ""}\n\n${v.details}`.slice(0, 1500));

  async function submit(e) {
    e.preventDefault();
    const er = validateContact(v);
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { formRef.current.querySelector(`[name="${first}"]`)?.focus(); return; }
    setStatus("loading"); setNotConfigured(false);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("success"); setV(EMPTY); return; }
      if (res.status === 422 && data.errors) { setErrors(data.errors); setStatus("idle"); return; }
      setNotConfigured(data.code === "not_configured");
      setServerMsg(data.message || "Something went wrong sending your enquiry.");
      setStatus("error");
    } catch {
      setServerMsg("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="relative" aria-live="polite">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[28rem] flex-col items-center justify-center gap-6 rounded-3xl border border-brand/40 bg-brand/[0.06] p-10 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand to-sky text-obsidian"><Check className="h-10 w-10" strokeWidth={3} /></motion.span>
            <h3 className="font-display text-3xl font-extrabold uppercase">Enquiry sent.</h3>
            <p className="max-w-sm text-white/70">Thank you. The team will get back to you at the email you provided.</p>
            <button onClick={() => setStatus("idle")} className="btn btn-ghost"><span className="btn-fill" />Send another</button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
            <Field id="f-name" label="Name *" error={errors.name}><input id="f-name" name="name" autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")} placeholder=" " maxLength={MAX.name + 10} aria-invalid={!!errors.name} aria-describedby={errors.name ? "f-name-err" : undefined} className={cls("name")} /></Field>
            <Field id="f-email" label="Email *" error={errors.email}><input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} onBlur={blur("email")} placeholder=" " aria-invalid={!!errors.email} aria-describedby={errors.email ? "f-email-err" : undefined} className={cls("email")} /></Field>
            <Field id="f-company" label="Company or brand" error={errors.company}><input id="f-company" name="company" autoComplete="organization" value={v.company} onChange={set("company")} placeholder=" " className={cls("company")} /></Field>
            <Field id="f-service" label="Service required *" error={errors.service}>
              <select id="f-service" name="service" value={v.service} onChange={set("service")} onBlur={blur("service")} aria-invalid={!!errors.service} aria-describedby={errors.service ? "f-service-err" : undefined} className={`${cls("service")} ${filled("service")} appearance-none`}>
                <option value="" hidden />
                {SERVICE_OPTIONS.map((o) => <option key={o} className="bg-obsidian">{o}</option>)}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field id="f-budget" label="Budget range (optional)">
                <select id="f-budget" name="budget" value={v.budget} onChange={set("budget")} className={`${cls("budget")} ${filled("budget")} appearance-none`}>
                  <option value="" hidden />
                  {BUDGETS.map((o) => <option key={o} className="bg-obsidian">{o}</option>)}
                </select>
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="f-details" label="Project details *" error={errors.details} hint={`${v.details.length}/${MAX.details}`}>
                <textarea id="f-details" name="details" rows={5} value={v.details} onChange={set("details")} onBlur={blur("details")} placeholder=" " aria-invalid={!!errors.details} aria-describedby={errors.details ? "f-details-err" : undefined} className={`${cls("details")} resize-y`} />
              </Field>
            </div>
            {/* honeypot */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" name="website" value={v.website} onChange={set("website")} /></label></div>

            <AnimatePresence>
              {status === "error" && (
                <motion.div role="alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl border border-[#ff8a8a]/50 bg-[#ff8a8a]/10 p-5 sm:col-span-2">
                  <p className="flex items-start gap-3 text-sm font-semibold"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff8a8a]" />{serverMsg}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={waFallback()} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-11"><WhatsAppIcon className="h-4 w-4" />Send via WhatsApp instead</a>
                    <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(v.details)}`} className="btn btn-ghost !min-h-11"><span className="btn-fill" />Email us</a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="sm:col-span-2">
              <button type="submit" disabled={status === "loading"} data-cursor="Send" className="btn btn-primary group w-full min-h-14 text-sm disabled:opacity-80 sm:w-auto sm:min-w-64">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={status} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.25 }} className="flex items-center gap-2">
                    {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : <>Send enquiry <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

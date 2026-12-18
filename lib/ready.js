// Global "intro finished" signal so hero animations start after the logo reveal.
export function markReady() {
  if (typeof window === "undefined") return;
  window.__amtReady = true;
  window.dispatchEvent(new Event("amt:ready"));
}
export function onReady(cb) {
  if (typeof window === "undefined") return () => {};
  if (window.__amtReady) { cb(); return () => {}; }
  const h = () => cb();
  window.addEventListener("amt:ready", h, { once: true });
  return () => window.removeEventListener("amt:ready", h);
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
  return gsap;
}

export { ScrollTrigger };
export const EASE = { out: "power4.out", inOut: "power3.inOut", expo: "expo.out" };
export const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/** Split an element's text into word/char spans. Returns {words, chars, revert}. */
export function splitText(el) {
  const text = el.textContent;
  const original = el.innerHTML;
  el.setAttribute("aria-label", text);
  el.innerHTML = "";
  const words = [];
  const chars = [];
  text.split(/\s+/).filter(Boolean).forEach((w, wi, arr) => {
    const word = document.createElement("span");
    word.className = "k-word";
    word.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.className = "k-word-inner";
    [...w].forEach((c) => {
      const ch = document.createElement("span");
      ch.className = "k-char";
      ch.textContent = c;
      inner.appendChild(ch);
      chars.push(ch);
    });
    word.appendChild(inner);
    el.appendChild(word);
    words.push(inner);
    if (wi < arr.length - 1) el.appendChild(document.createTextNode(" "));
  });
  return { words, chars, revert: () => { el.innerHTML = original; el.removeAttribute("aria-label"); } };
}

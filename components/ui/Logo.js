import { LOGO } from "@/lib/logoPaths";

/** Static logo mark (triangular A + social glyphs) traced from the original artwork. */
export default function LogoMark({ className = "", icons = true, title = "Amos Media Traits" }) {
  return (
    <svg viewBox="110 70 320 250" className={className} role="img" aria-label={title}>
      {LOGO.tri.map((d, i) => <path key={`t${i}`} d={d} fill="#fff" fillRule="evenodd" />)}
      {LOGO.cyan.map((d, i) => <path key={`c${i}`} d={d} fill="#40D0D4" fillRule="evenodd" />)}
      {icons && LOGO.icons.map((d, i) => <path key={`i${i}`} d={d} fill="#fff" fillRule="evenodd" />)}
    </svg>
  );
}

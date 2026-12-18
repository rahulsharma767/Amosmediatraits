import { SITE } from "@/lib/constants";
export default function sitemap() {
  const lastModified = "2026-12-16";
  return ["", "/services", "/work", "/about"].map((p) => ({ url: `${SITE.url}${p}`, lastModified, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}

import { SITE } from "./constants";

/** Official click-to-chat URL. Number must be digits only (no +, spaces, dashes). */
export function whatsappUrl(message = SITE.whatsappMessage, number = SITE.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

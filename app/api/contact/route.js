import { validateContact } from "@/lib/validation";

// Best-effort in-memory rate limit (per server instance).
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ message: "Invalid request." }, { status: 400 }); }

  if (body.website) return Response.json({ ok: true }); // honeypot: pretend success

  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return Response.json({ message: "Too many enquiries from this connection. Please try again later or message us on WhatsApp." }, { status: 429 });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "mediaamos@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Amos Media Traits Website <onboarding@resend.dev>";
  if (!key) {
    return Response.json({ code: "not_configured", message: "Our enquiry inbox isn't connected yet. Please use WhatsApp or email and we'll reply quickly." }, { status: 503 });
  }

  const { name, email, company, service, budget, details } = body;
  const html = `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Company:</b> ${esc(company || "-")}<br><b>Service:</b> ${esc(service)}<br><b>Budget:</b> ${esc(budget || "-")}</p><p style="white-space:pre-wrap">${esc(details)}</p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `New enquiry: ${service} (${name})`, html }),
    });
    if (!res.ok) return Response.json({ message: "We couldn't deliver your enquiry right now. Please try WhatsApp or email." }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ message: "We couldn't deliver your enquiry right now. Please try WhatsApp or email." }, { status: 502 });
  }
}

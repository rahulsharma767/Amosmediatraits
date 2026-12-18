export const MAX = { name: 80, email: 120, company: 100, details: 2000 };

export function validateContact(v) {
  const e = {};
  const name = (v.name || "").trim();
  const email = (v.email || "").trim();
  const details = (v.details || "").trim();
  if (name.length < 2) e.name = "Please tell us your name.";
  else if (name.length > MAX.name) e.name = "That name is a little long.";
  if (!email) e.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > MAX.email) e.email = "That email doesn't look right.";
  if (!v.service) e.service = "Choose the service you need.";
  if (details.length < 10) e.details = "Add a few details (at least 10 characters).";
  else if (details.length > MAX.details) e.details = `Please keep this under ${MAX.details} characters.`;
  if ((v.company || "").length > MAX.company) e.company = "Too long.";
  return e;
}

// All factual content below is taken from the official Amos Media Traits portfolio PDF.
// Anything marked CONFIRM needs the client's confirmation before launch.

export const SITE = {
  name: "Amos Media Traits",
  short: "AMT",
  tagline: "Your Brand Deserves More Than Just Posts.",
  description:
    "Amos Media Traits is a digital marketing agency offering social media management, content creation, digital branding, influencer marketing and podcast production under one team.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://amos-media-traits.vercel.app",
  email: "mediaamos@gmail.com",
  phoneDisplay: "+91 70213 85507",
  phoneTel: "+917021385507",
  // CONFIRM: the PDF lists this number as the contact number. It does not state that it is WhatsApp-enabled.
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917021385507").replace(/\D/g, ""),
  whatsappMessage:
    "Hello Amos Media Traits! I visited your website and would love to discuss a project with your team. Could you please share more details?",
  instagram: "https://www.instagram.com/amosmediatraits",
  instagramHandle: "@amosmediatraits",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About & Contact" },
];

export const PILLARS = [
  { n: "01", title: "Strategy", text: "Understand the brand, audience and objective." },
  { n: "02", title: "Creativity", text: "Turn the strategy into scroll-stopping content." },
  { n: "03", title: "Execution", text: "Plan, create, publish and continuously improve." },
];

export const SERVICES = [
  {
    id: "social-media",
    n: "01",
    title: "Social Media",
    short: "Strategy, management, planning and optimization for brands that want more than posts.",
    items: ["Strategy", "Management", "Planning", "Optimization"],
    accent: "#40D0D4",
    image: "/images/work/keyspace-05.webp",
  },
  {
    id: "content",
    n: "02",
    title: "Content",
    short: "Reels, photography, videography, editing and copywriting that stop the scroll.",
    items: ["Reels", "Photography", "Videography", "Editing", "Copywriting"],
    accent: "#62BFFF",
    image: "/images/work/aquamax-07.webp",
  },
  {
    id: "digital-branding",
    n: "03",
    title: "Digital Branding",
    short: "Website design, development, website content and maintenance, aligned with your brand.",
    items: ["Website Design", "Development", "Website Content", "Maintenance"],
    accent: "#1677FF",
    image: "/images/work/podcast-08.webp",
  },
  {
    id: "growth",
    n: "04",
    title: "Growth & Promotion",
    short: "Influencer marketing and PR, creator collaborations, campaigns and promotional content.",
    items: ["Influencer Marketing & PR", "Creator Collaborations", "Campaigns", "Promotional Content"],
    accent: "#FFFFFF",
    image: "/images/work/keyspace-04.webp",
  },
];

export const SOCIAL_HANDLES = [
  "Social Media Strategy",
  "Content Strategy & Planning",
  "Creative Content Production",
  "Account Management & Publishing",
  "Performance Analysis & Optimization",
];

export const CREATOR_HANDLES = [
  "Creator identification",
  "Campaign planning",
  "Content direction",
  "Collaboration execution",
  "Performance tracking",
];

export const CREATOR_STATS = [
  { value: 50, suffix: "K+", label: "influencers worked with across Mumbai" },
  { value: 100, suffix: "+", label: "brands" },
];

export const PODCAST = {
  headline: "From concept to conversation. Idea to episode.",
  text: "Podcast production built around your story, not just the recording.",
};

export const PROCESS = [
  { n: "01", title: "Discover", text: "Brand, audience, competitors, goals.", image: "/images/work/podcast-02.webp" },
  { n: "02", title: "Plan", text: "Content direction, calendar, campaigns.", image: "/images/work/keyspace-06.webp" },
  { n: "03", title: "Create", text: "Scripts, shoots, reels, creatives, copy.", image: "/images/work/aquamax-06.webp" },
  { n: "04", title: "Manage", text: "Publishing, collaborations, account handling.", image: "/images/work/keyspace-10.webp" },
  { n: "05", title: "Optimize", text: "Review performance and refine.", image: "/images/work/podcast-08.webp" },
];

export const WHY = [
  { n: "01", title: "Strategy First", text: "Content starts with a purpose." },
  { n: "02", title: "Creative Execution", text: "Concept → script → shoot → edit → publish." },
  { n: "03", title: "One Team", text: "Multiple digital capabilities under one roof." },
  { n: "04", title: "Consistent Delivery", text: "Structured planning and reliable execution." },
  { n: "05", title: "Brand-First Thinking", text: "Content stays aligned with the brand." },
  { n: "06", title: "Agile & Relevant", text: "We adapt content to audience behaviour and opportunities." },
];

export const INDUSTRIES = [
  { n: "01", title: "Business & Professional", items: ["Automotive", "Corporate & B2B", "Finance & Banking", "Real Estate", "Technology & Startups"] },
  { n: "02", title: "Lifestyle & Consumer", items: ["Beauty & Personal Care", "Fashion & Lifestyle", "Food & Beverage", "Jewellery & Luxury", "Hospitality & Travel"] },
  { n: "03", title: "Health, Education & More", items: ["Education", "Healthcare & Wellness", "MedTech & Pharma", "Astrology & Tarot"] },
];

// Client logos exactly as they appear in the PDF (pages 6 and 7). Names are read from the logos themselves.
export const CLIENTS_SOCIAL = [
  { name: "Anu Jewels", src: "/images/clients/anu-jewels.webp", w: 306, h: 290 },
  { name: "Aquamax", src: "/images/clients/aquamax.webp", w: 410, h: 268 },
  { name: "Chavan Brothers", src: "/images/clients/chavan-brothers.webp", w: 302, h: 256 },
  { name: "Orion Healthcare", src: "/images/clients/orion-healthcare.webp", w: 596, h: 205 },
  { name: "SNM", src: "/images/clients/snm.webp", w: 320, h: 290 },
  { name: "ORIX", src: "/images/clients/orix.webp", w: 332, h: 303 },
  { name: "Keyspace Realtors", src: "/images/clients/keyspace-realtors.webp", w: 517, h: 145 },
];
export const CLIENTS_CREATOR = [
  { name: "The Belgian Waffle Co.", src: "/images/clients/belgian-waffle.webp" },
  { name: "Annantaa Infinite Care & Physiotherapy", src: "/images/clients/annantaa.webp" },
  { name: "Dessert Junction", src: "/images/clients/dessert-junction.webp" },
  { name: "The Bingo Town", src: "/images/clients/the-bingo-town.webp" },
  { name: "Kamath Residency", src: "/images/clients/kamath-residency.webp" },
  { name: "GB", src: "/images/clients/gb-tree.webp" },
];

// Portfolio: the three feed grids shown in the PDF (page 8). Descriptions only state what is visible in the material.
export const PROJECTS = [
  {
    id: "keyspace",
    title: "Keyspace Realtors",
    category: "Real Estate",
    filters: ["Social Media", "Real Estate", "Reels"],
    tag: "Social media content",
    blurb:
      "Reel covers and designed posts for Keyspace Realtors, a real-estate feed spanning first-time homebuyer advice, Mumbai redevelopment, NRI investment and agency milestones.",
    cover: "/images/work/keyspace-05.webp",
    grid: "/images/work/keyspace-grid.webp",
    tiles: 12,
    prefix: "keyspace",
  },
  {
    id: "aquamax",
    title: "Aquamax & Annantaa",
    category: "Health & Wellness",
    filters: ["Social Media", "Health & Wellness", "Reels"],
    tag: "Reels & short-form video",
    blurb:
      "Reels for Aquamax and Annantaa: aqua physiotherapy and fitness sessions, practical tips, events and gym moments, shot for short-form feeds.",
    cover: "/images/work/aquamax-07.webp",
    grid: "/images/work/aquamax-grid.webp",
    tiles: 12,
    prefix: "aquamax",
  },
  {
    id: "podcast",
    title: "Podcast Clips Series",
    category: "Podcast",
    filters: ["Podcast", "Reels", "Finance & Business"],
    tag: "Podcast production",
    blurb:
      "Podcast clips on business, investing and mindset, each with a designed cover, consistent typography and a clear hook.",
    cover: "/images/work/podcast-08.webp",
    grid: "/images/work/podcast-grid.webp",
    tiles: 12,
    prefix: "podcast",
  },
];

export const WORK_FILTERS = ["All", "Social Media", "Reels", "Podcast", "Real Estate", "Health & Wellness"];

export const SERVICE_OPTIONS = [
  "Social Media",
  "Content (Reels, Photo, Video)",
  "Digital Branding & Website",
  "Influencer Marketing & PR",
  "Podcast Production",
  "Not sure yet",
];
export const BUDGETS = ["Prefer not to say", "Under ₹25,000 / month", "₹25,000 – ₹50,000 / month", "₹50,000 – ₹1,00,000 / month", "₹1,00,000+ / month", "One-off project"];

export const tile = (p, i) => `/images/work/${p.prefix}-${String(i + 1).padStart(2, "0")}.webp`;

// All business details and page content live here. Replace the [PLACEHOLDERS] once and the whole site updates.
export const site = {
  name: "PDS Global",
  tagline: "Connecting Global Futures",
  phone: "[PHONE]",
  email: "[EMAIL]",
  address: "[ADDRESS]",
  hours: "[HOURS]",
  regions: "[REGIONS SERVED]",
  url: "https://example.com", // [REPLACE with the real domain: used by the sitemap]
};

export const phoneHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
export const emailHref = `mailto:${site.email}`;

/* ---------- Services (wording kept outcome-led and general on purpose) ---------- */
export type Service = { id: string; title: string; text: string; points: string[] };

export const services: Service[] = [
  {
    id: "strategy",
    title: "Commercial Strategy",
    text: "Where you play, who you serve and the plan to get there, written down and ready to run.",
    points: ["Market and opportunity mapping", "Positioning and offer design", "A 12-month plan with clear owners"],
  },
  {
    id: "market-development",
    title: "Market Development",
    text: "Dedicated teams that open doors, build relationships and keep a healthy pipeline of opportunities.",
    points: ["Targeted outreach to the right organizations", "Relationship building at decision level", "Pipeline you can forecast"],
  },
  {
    id: "program-delivery",
    title: "Program Delivery",
    text: "Projects planned, staffed and delivered on time, with one accountable lead from kickoff to handover.",
    points: ["Scoping, planning and mobilization", "Delivery management and quality control", "Handover and after-support"],
  },
  {
    id: "operations",
    title: "Operations Infrastructure",
    text: "The processes, tools and reporting that let a growing organization run smoothly day to day.",
    points: ["Process design and documentation", "Systems set-up and integration", "Dashboards leadership can trust"],
  },
  {
    id: "partnerships",
    title: "Partnerships & Channels",
    text: "Trusted partners and channels in new regions, so you can grow without building everything yourself.",
    points: ["Partner identification and vetting", "Agreements and onboarding", "Ongoing partner management"],
  },
  {
    id: "performance",
    title: "Performance & Growth",
    text: "Measure what matters, fix what is slow and scale what works, every quarter.",
    points: ["Targets, metrics and reviews", "Continuous improvement cycles", "Playbooks your own team can keep"],
  },
];

/* ---------- Industries ---------- */
export type Industry = { id: string; title: string; text: string };

export const industries: Industry[] = [
  { id: "logistics", title: "Logistics & Transport", text: "Fleets, freight and supply chain organizations that need dependable growth and delivery systems." },
  { id: "infrastructure", title: "Construction & Infrastructure", text: "Builders, contractors and suppliers working on large, multi-stage projects." },
  { id: "energy", title: "Energy & Utilities", text: "Programs where safety, compliance and schedule all matter at once." },
  { id: "technology", title: "Technology & Telecom", text: "Product and services companies entering new markets and scaling their teams." },
  { id: "manufacturing", title: "Manufacturing & Industrial", text: "Producers and suppliers building steady demand and reliable delivery." },
];

/* ---------- How we work ---------- */
export const steps = [
  { title: "Discover", text: "We learn your business, goals and constraints in a short working session." },
  { title: "Design", text: "We agree a plan, the people involved and how success will be measured." },
  { title: "Deploy", text: "Our team starts work inside your day-to-day, using your systems and your brand." },
  { title: "Deliver", text: "You get regular reports, clear results and a team that keeps improving the numbers." },
];

export type Engagement = { id: string; title: string; text: string };

export const engagements: Engagement[] = [
  { id: "advisory", title: "Advisory", text: "Short, focused work: a plan, a review or a playbook. [CONFIRM OFFER]" },
  { id: "embedded", title: "Embedded team", text: "A dedicated team working as part of yours, month to month. [CONFIRM OFFER]" },
  { id: "program", title: "Program partner", text: "End-to-end ownership of a defined program or project. [CONFIRM OFFER]" },
];

/* ---------- FAQ ---------- */
export const faqs = [
  { q: "What does PDS Global do?", a: "We build and run the commercial and delivery infrastructure that growing organizations rely on: strategy, market development, program delivery, operations and partnerships." },
  { q: "Who do you work with?", a: "Companies in logistics, infrastructure, energy, technology and industrial sectors. [CONFIRM TARGET CLIENTS]" },
  { q: "How do engagements start?", a: "With a short discovery call. We then agree a plan, a team and the measures of success before any work begins." },
  { q: "Do you work inside our systems?", a: "Yes. Our teams work in your tools and under your brand wherever that suits you best." },
  { q: "Where are you based, and where do you work?", a: `${site.address}. Regions served: ${site.regions}.` },
  { q: "How is the work priced?", a: "[CONFIRM PRICING MODEL]" },
];

/* ---------- Header menu: items with `children` open a dropdown panel ---------- */
export type MenuItem = { href: string; label: string; text?: string };
export type MenuGroup = { href: string; label: string; blurb?: string; children?: MenuItem[] };

export const navMenu: MenuGroup[] = [
  {
    href: "/services",
    label: "What we do",
    blurb: "The infrastructure behind growing businesses.",
    children: [
      ...services.map((s) => ({ href: `/services/${s.id}`, label: s.title })),
      { href: "/services", label: "All services" },
    ],
  },
  {
    href: "/industries",
    label: "Industries",
    blurb: "Experience across sectors that build and move things.",
    children: [
      ...industries.map((i) => ({ href: `/industries/${i.id}`, label: i.title })),
      { href: "/industries", label: "All industries" },
    ],
  },
  {
    href: "/approach",
    label: "How we work",
    blurb: "A clear process from first call to results.",
    children: [
      { href: "/approach", label: "Our process", text: "Discover, design, deploy, deliver" },
      ...engagements.map((e) => ({ href: `/approach/${e.id}`, label: e.title })),
    ],
  },
  { href: "/proof", label: "Proof" },
  {
    href: "/about",
    label: "Company",
    blurb: "Who we are and how we work.",
    children: [
      { href: "/about", label: "About us" },
      { href: "/about#why-us", label: "Why PDS Global" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

// Flat list used by the footer.
export const navLinks = [
  { href: "/services", label: "What we do" },
  { href: "/industries", label: "Industries" },
  { href: "/approach", label: "How we work" },
  { href: "/proof", label: "Proof" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/* ---------- Route list: every page in the site (used by the sitemap) ---------- */
export const staticRoutes = ["/", "/services", "/industries", "/approach", "/proof", "/about", "/faq", "/contact"];
export const allRoutes = [
  ...staticRoutes,
  ...services.map((s) => `/services/${s.id}`),
  ...industries.map((i) => `/industries/${i.id}`),
  ...engagements.map((e) => `/approach/${e.id}`),
];

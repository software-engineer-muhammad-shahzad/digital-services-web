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
    id: "fintech",
    title: "Fintech Services",
    text: "Dedicated teams for financial technology companies: onboarding, account support, verification and day-to-day operations.",
    points: ["Customer onboarding and account support", "Verification and back-office operations", "Teams trained on your products and compliance rules"],
  },
  {
    id: "sales",
    title: "Sales",
    text: "Trained sales teams that find, qualify and close opportunities under your brand.",
    points: ["Lead generation and qualification", "Inbound and outbound sales calls", "Pipeline reporting you can forecast from"],
  },
  {
    id: "customer-support",
    title: "Customer Support",
    text: "Friendly, knowledgeable support by phone, email and chat, so your customers always get an answer.",
    points: ["Phone, email and chat coverage", "Quality checks and coaching", "Clear reporting on response times and satisfaction"],
  },
  {
    id: "after-hours-support",
    title: "After-Hours Support",
    text: "Your business stays open when your office is closed: evenings, nights, weekends and holidays.",
    points: ["Night, weekend and holiday coverage", "Urgent issues escalated to your team", "Full call and ticket summaries each morning"],
  },
  {
    id: "dispatch-operations",
    title: "Dispatch Operations",
    text: "Experienced dispatchers who plan, assign and track loads so your fleet keeps moving.",
    points: ["Load planning and driver assignment", "Live tracking and check calls", "Documentation and issue resolution"],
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
  { q: "What does PDS Global do?", a: "We run day-to-day operations for businesses across industries. Our teams handle fintech services, sales, customer support, after-hours coverage and dispatch. We can also build a team around your specific needs." },
  { q: "Who do you work with?", a: "Companies in logistics, infrastructure, energy, technology and industrial sectors. [CONFIRM TARGET CLIENTS]" },
  { q: "How do engagements start?", a: "With a short discovery call. We then agree a plan, a team and the measures of success before any work begins." },
  { q: "Do you work inside our systems?", a: "Yes. Our teams work in your tools and under your brand wherever that suits you best." },
  { q: "Where are you based, and where do you work?", a: `${site.address}. Regions served: ${site.regions}.` },
  { q: "How is the work priced?", a: "[CONFIRM PRICING MODEL]" },
];

/* ---------- About pages (shown in the About dropdown) ---------- */
export const aboutPages = [
  { id: "our-story", title: "Our Story", text: "Who we are, how we started and what we stand for. [ADD REAL STORY]", points: ["When and why we started", "The regions we cover", "The organizations we partner with"] },
  { id: "our-values", title: "Our Values", text: "The principles behind how we work with clients and with each other.", points: ["Accountable: one lead owns each outcome", "Transparent: plain reporting, good or bad", "Built to last: playbooks your team can keep"] },
  { id: "our-team", title: "Our Team", text: "The people who run your day-to-day. [ADD TEAM DETAILS]", points: ["Experienced leads for every program", "Trained, supervised and coached teams", "Quality checks on every account"] },
  { id: "locations", title: "Locations", text: "Where we operate and the hours we cover. [ADD LOCATIONS]", points: ["Our offices and delivery centers", "Coverage across time zones", "Local support where you need it"] },
  { id: "careers", title: "Careers", text: "Join a growing team. [ADD OPEN ROLES]", points: ["Open roles and how to apply", "Training and career growth", "Life at our company"] },
];

/* ---------- Header menu: items with `children` open a dropdown panel ---------- */
export type MenuItem = { href: string; label: string; text?: string };
export type MenuGroup = { href: string; label: string; blurb?: string; children?: MenuItem[] };

const moreItems: MenuItem[] = [
  { href: "/industries", label: "Industries", text: "Sectors we work with" },
  { href: "/approach", label: "How we work", text: "From first call to results" },
  { href: "/proof", label: "Proof", text: "Results our clients see" },
  { href: "/faq", label: "FAQ", text: "Answers to common questions" },
  { href: "/contact", label: "Contact", text: "Talk to our team" },
];

export const navMenu: MenuGroup[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "What we do", blurb: "Every kind of business support, under one roof", children: services.map((s) => ({ href: `/services/${s.id}`, label: s.title, text: s.text.split(/[:.]/)[0] })) },
  { href: "/about", label: "About", blurb: "The people and principles behind the work", children: aboutPages.map((a) => ({ href: `/about/${a.id}`, label: a.title, text: a.text.split(/[.\[]/)[0].trim() })) },
  { href: "/industries", label: "More", blurb: "Everything else about PDS Global", children: moreItems },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "What we do" },
  { href: "/about", label: "About" },
  ...moreItems.map(({ href, label }) => ({ href, label })),
];

/* ---------- Route list: every page in the site (used by the sitemap) ---------- */
export const allRoutes = [
  "/", "/services", "/about", ...moreItems.map((m) => m.href),
  ...services.map((s) => `/services/${s.id}`),
  ...aboutPages.map((a) => `/about/${a.id}`),
  ...industries.map((i) => `/industries/${i.id}`),
  ...engagements.map((e) => `/approach/${e.id}`),
];

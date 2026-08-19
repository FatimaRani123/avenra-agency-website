export const navItems = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
] as const;

export const services = [
  {
    number: "01",
    title: "Brand systems",
    eyebrow: "Make the value obvious",
    copy: "Positioning, identity, and voice that make a complex offer immediately clearer.",
    deliverables: ["Positioning", "Visual identity", "Messaging system"],
  },
  {
    number: "02",
    title: "Digital experiences",
    eyebrow: "Turn attention into action",
    copy: "Websites and product journeys that express your advantage and guide real decisions.",
    deliverables: ["UX strategy", "Website design", "Next.js development"],
  },
  {
    number: "03",
    title: "Growth programs",
    eyebrow: "Build demand deliberately",
    copy: "Campaign and conversion systems that make launches easier to measure, learn from, and improve.",
    deliverables: ["Launch campaign", "Content direction", "Conversion optimisation"],
  },
] as const;

export const caseStudies = [
  {
    slug: "verde",
    client: "Verde",
    category: "Climate technology",
    scope: "Brand · Website",
    title: "Verde made clean infrastructure feel inevitable.",
    result: "+67% qualified partner enquiries in 90 days",
    metric: "+67%",
    visual: "verde",
  },
  {
    slug: "pulse",
    client: "Pulse",
    category: "Creator platform",
    scope: "Identity · Campaign",
    title: "Pulse turned a network into a movement.",
    result: "3.1× more member-led content shared during launch week",
    metric: "3.1×",
    visual: "pulse",
  },
  {
    slug: "arc",
    client: "Arc",
    category: "Enterprise software",
    scope: "Positioning · Digital",
    title: "Arc made a complex platform instantly legible.",
    result: "42% faster time to value on sales conversations",
    metric: "42%",
    visual: "arc",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Find the signal",
    copy: "We listen hard, map the landscape, and find the opportunity only you can own.",
    timing: "Week 01",
  },
  {
    number: "02",
    title: "Make it tangible",
    copy: "We turn that insight into a confident story, expressive system, and useful prototypes.",
    timing: "Weeks 02—05",
  },
  {
    number: "03",
    title: "Put it in motion",
    copy: "We launch, learn, and equip your team to keep building on the work.",
    timing: "From week 06",
  },
] as const;

export const values = [
  {
    number: "01",
    title: "Signal over noise",
    copy: "Every choice should make your company easier to understand, remember, and choose.",
  },
  {
    number: "02",
    title: "Senior, close, direct",
    copy: "The people you meet at the start are the people doing the work with you.",
  },
  {
    number: "03",
    title: "Beauty with a job",
    copy: "The work looks considered because it is built to work hard, not just look new.",
  },
] as const;

export const posts = [
  {
    category: "Perspective",
    date: "18 Jun 2026",
    readTime: "6 min read",
    title: "Why your next site should make a point of view impossible to miss.",
    excerpt: "Decision-makers do not need more information. They need a reason to care, quickly.",
    theme: "lime",
  },
  {
    category: "Field note",
    date: "29 May 2026",
    readTime: "4 min read",
    title: "The three signals decision-makers look for before they ever book a call.",
    excerpt: "Trust is built through cues your most important audience can read in seconds.",
    theme: "blue",
  },
  {
    category: "Framework",
    date: "06 May 2026",
    readTime: "8 min read",
    title: "How to turn an internal strategy deck into a market-facing story.",
    excerpt: "A strategy only starts working when it changes what people outside the room understand.",
    theme: "coral",
  },
] as const;

export const faqs = [
  {
    question: "What kind of teams do you work with?",
    answer:
      "We work with ambitious B2B, technology, and service companies that need a sharper story and a stronger digital presence. Most projects involve founders, marketing leads, and product teams.",
  },
  {
    question: "Can you work with our existing brand?",
    answer:
      "Yes. We can sharpen an existing identity, build a flexible extension of it, or create a complete new system. We start by finding what already has equity and what needs to change.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Focused launch sites usually take four to six weeks. Full brand and digital engagements usually run eight to twelve weeks, depending on pages, stakeholders, and integrations.",
  },
] as const;

export const serviceOptions = [
  "Brand strategy & identity",
  "Website & digital experience",
  "Growth campaign & conversion",
  "A connected brand and website project",
] as const;

export const budgetOptions = [
  "Under $10k",
  "$10k — $25k",
  "$25k — $50k",
  "$50k+",
  "Let’s discuss",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 1–2 months",
  "Within 3–6 months",
  "Exploring for later",
] as const;

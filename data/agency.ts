export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Method", href: "#method" },
  { label: "Insights", href: "#insights" },
] as const;

export const services = [
  {
    number: "01",
    title: "Brand systems",
    copy: "A clear point of view, a sharp identity, and a system your team can actually use.",
    label: "Positioning · Identity · Voice",
  },
  {
    number: "02",
    title: "Digital experiences",
    copy: "High-performing sites and product journeys that turn attention into decisive action.",
    label: "Web design · UX · Development",
  },
  {
    number: "03",
    title: "Growth programs",
    copy: "Campaigns and conversion systems that make every launch easier to measure and improve.",
    label: "Campaigns · Content · CRO",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Find the signal",
    copy: "We listen hard, map the landscape, and identify the opportunity only you can own.",
    timing: "Week 01",
  },
  {
    number: "02",
    title: "Make it tangible",
    copy: "We turn that insight into a confident narrative, an expressive system, and useful prototypes.",
    timing: "Weeks 02—05",
  },
  {
    number: "03",
    title: "Put it in motion",
    copy: "We launch, learn, and give your team the tools to keep building on the work.",
    timing: "From week 06",
  },
] as const;

export const insights = [
  {
    type: "Perspective",
    title: "Why your next site should make a point of view impossible to miss.",
    date: "06.18.26",
  },
  {
    type: "Field note",
    title:
      "The three signals decision-makers look for before they ever book a call.",
    date: "05.29.26",
  },
  {
    type: "Framework",
    title: "How to turn an internal strategy deck into a market-facing story.",
    date: "05.06.26",
  },
] as const;

export const faqs = [
  {
    question: "What kind of teams do you work with?",
    answer:
      "We are built for ambitious B2B, technology, and service businesses that need a clearer story and a stronger digital presence. Most engagements involve founders, marketing leads, and product teams working closely with us.",
  },
  {
    question: "Can you work with our existing brand?",
    answer:
      "Absolutely. We can sharpen an existing identity, build a flexible extension of it, or create a full system from first principles. We start by finding what already has equity and what needs to change.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Focused launch sites usually take 4–6 weeks. Full brand and digital engagements typically run 8–12 weeks, depending on the number of stakeholders, pages, and integrations.",
  },
] as const;

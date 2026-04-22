export const siteUrl = "https://cvtlearn.example";

export const bookingUrl =
  "mailto:hello@cvtlearn.com?subject=CVT%20Learn%20Seat%20Reservation";

export const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/audit", label: "Audit" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export const footerGroups = [
  {
    title: "Pages",
    links: [
      { href: "/courses", label: "Courses" },
      { href: "/audit", label: "Business Systems Audit" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About CVT Learn" },
      { href: "/faq", label: "FAQ" },
      { href: bookingUrl, label: "Reserve My Seat" },
    ],
  },
] as const;

export const homeHero = {
  label: "Course-first business systems audit",
  headline: "Businesses that build with technology will replace the ones that just use it.",
  lines: [
    "Most businesses are using AI. Very few are building with it.",
    "There's a difference — and it's already showing up in revenue.",
  ],
};

export const diagnosisCopy = {
  headline: "You're not behind on technology. You're behind on systems.",
  paragraphs: [
    "You use ChatGPT. You've run ads. You post content when you get the chance. But none of it connects — and none of it runs without you.",
    "That's not a technology problem. That's a systems problem. CVT Learn fixes that.",
  ],
};

export const comparisonRows = [
  {
    systems: "Leads arrive automatically",
    tools: "Chasing leads manually every week",
  },
  {
    systems: "AI handles your repeat operations",
    tools: "Paying staff for tasks that never change",
  },
  {
    systems: "Content runs while you sleep",
    tools: "Posting when you remember to",
  },
  {
    systems: "Ads improve themselves with data",
    tools: "Boosting posts and hoping for results",
  },
  {
    systems: "Business scales without you in every decision",
    tools: "You are the system",
  },
] as const;

export const stats = [
  {
    value: "4 Courses",
    label: "Built around real business systems",
  },
  {
    value: "32 Hours",
    label: "Of live implementation in every cohort",
  },
  {
    value: "0 Theory",
    label: "Every session builds something that goes live",
  },
] as const;

export const proofCards = [
  {
    label: "WhatsApp funnel",
    result: "340% increase in response rate",
    detail: "A guided reply and qualification sequence turned delayed replies into an always-on lead conversation.",
  },
  {
    label: "Operations automation",
    result: "3 hours of daily manual work removed",
    detail: "Internal reporting and follow-up tasks were moved from spreadsheets into live workflows and dashboards.",
  },
  {
    label: "Local search growth",
    result: "Organic traffic up 218% in 60 days",
    detail: "Search visibility improved through structured publishing, Google Business optimisation, and ranking systems.",
  },
  {
    label: "Campaign performance",
    result: "Ad creative testing cut wasted spend",
    detail: "Campaign decisions shifted from instinct to a repeatable testing and scaling framework.",
  },
] as const;

export const aboutProofs = [
  {
    client: "WD Logistics",
    outcome: "Built a logistics management and fleet tracking system that removed manual dispatch blind spots.",
  },
  {
    client: "Accessories World",
    outcome: "Implemented a WhatsApp automation funnel, performance ads workflow, and SEO content system.",
  },
  {
    client: "Professional services clients",
    outcome: "Turned fragmented lead generation into connected search, ads, and follow-up pipelines.",
  },
] as const;

export const faqSections = [
  {
    title: "About the format",
    items: [
      {
        question: "Are these live or pre-recorded?",
        answer:
          "Live. Every session is delivered live in cohort format — 3 hours, twice a week, for 4 weeks. Recordings are provided, but the building happens in the live room.",
      },
      {
        question: "What if I miss a session?",
        answer:
          "You'll have the recording. The build is sequenced, so live attendance is best, but missing one session does not stop your progress.",
      },
      {
        question: "How many people are in each cohort?",
        answer:
          "Cohorts stay intentionally small so implementation support stays useful. This is not a lecture hall product.",
      },
    ],
  },
  {
    title: "About the outcomes",
    items: [
      {
        question: "How fast will I see results?",
        answer:
          "The system goes live during the course. Automation and ads can show returns within days. SEO compounds over a longer window once the system is publishing and ranking.",
      },
      {
        question: "Do I need technical experience?",
        answer:
          "No. Every course is designed for business owners and operators, not developers. The tools are selected for non-technical implementation.",
      },
      {
        question: "What industries does this work for?",
        answer:
          "Any business that needs leads, customers, or operational efficiency. Service businesses, retail, professional practices, and e-commerce all fit this model.",
      },
    ],
  },
  {
    title: "About the investment",
    items: [
      {
        question: "Why are the prices structured per session?",
        answer:
          "Because each session is an implementation session. By the end of each one, a component of your system exists that did not exist three hours earlier.",
      },
      {
        question: "Is there a payment plan?",
        answer:
          "Contact us directly. Payment options can be discussed for businesses ready to commit while managing cash flow carefully.",
      },
      {
        question: "What if it doesn't work for my business?",
        answer:
          "These systems are industry-agnostic and based on live deployments. The real risk is not whether the system works — it is whether the business shows up to build and implement it.",
      },
    ],
  },
] as const;
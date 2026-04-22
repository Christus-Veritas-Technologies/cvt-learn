export type CourseSession = {
  title: string;
  description: string;
};

export type CourseFlowNode = {
  label: string;
  session: number;
};

export type CourseFaqItem = {
  question: string;
  answer: string;
};

export type Course = {
  slug: string;
  pathKey: "automation" | "seo" | "ads" | "content";
  name: string;
  emoji: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  investmentLine: string;
  price: number;
  pricePerSession: number;
  sessions: number;
  weeks: number;
  whatYouBuild: string[];
  inclusions: string[];
  problemCopy: string[];
  sessionBreakdown: CourseSession[];
  buildFlow: CourseFlowNode[];
  faq: CourseFaqItem[];
  replaces: string;
  auditTrigger: string;
};

export const courses: Course[] = [
  {
    slug: "ai-business-automation",
    pathKey: "automation",
    name: "AI Business Automation",
    emoji: "🤖",
    tagline: "Build AI systems that replace what your business currently pays people to do manually.",
    heroHeadline: "By the end of 4 weeks, your business runs with less manual drag and fewer single points of failure.",
    heroSubheadline:
      "8 live sessions. Customer responses, reporting, and admin workflows rebuilt into connected systems. You leave with processes that keep running when people are offline.",
    investmentLine: "$2,400 total / $300 per session",
    price: 2400,
    pricePerSession: 300,
    sessions: 8,
    weeks: 4,
    whatYouBuild: [
      "An automated customer response system across WhatsApp and email",
      "An internal workflow automation pipeline for repetitive admin tasks",
      "An AI-powered reporting and operations dashboard",
    ],
    inclusions: [
      "Automation system mapping",
      "Live workflow builds",
      "Implementation templates",
      "Hands-on systems support",
      "Recorded sessions",
      "Cohort accountability",
    ],
    problemCopy: [
      "Most businesses call themselves efficient because good people are holding things together. But if responses, reporting, and follow-up still depend on memory and manual work, the business is not efficient — it is fragile.",
      "The problem is not effort. The problem is that the effort repeats. This course replaces that repetition with systems that answer, route, report, and escalate automatically.",
    ],
    sessionBreakdown: [
      {
        title: "Session 1: Find the repeat work",
        description:
          "Map the operational bottlenecks that repeat every week and identify what should be automated first.",
      },
      {
        title: "Session 2: Customer response systems",
        description:
          "Build automated response flows that answer common questions, qualify enquiries, and route people correctly.",
      },
      {
        title: "Session 3: Admin workflow design",
        description:
          "Turn repetitive internal tasks into documented workflows that can be triggered and tracked automatically.",
      },
      {
        title: "Session 4: Data capture and handoff",
        description:
          "Connect forms, enquiries, and operating data so information moves without manual re-entry.",
      },
      {
        title: "Session 5: Reporting dashboards",
        description:
          "Build a live dashboard that removes spreadsheet chasing and surfaces the numbers that matter automatically.",
      },
      {
        title: "Session 6: Tool integration",
        description:
          "Connect your communication, operations, and reporting tools into one working chain instead of disconnected apps.",
      },
      {
        title: "Session 7: Escalation and exception rules",
        description:
          "Design the human handoffs so the system knows when to continue automatically and when a person should intervene.",
      },
      {
        title: "Session 8: Launch and optimisation",
        description:
          "Stress-test the system, refine failure points, and launch a version the team can rely on immediately.",
      },
    ],
    buildFlow: [
      { label: "Process map", session: 1 },
      { label: "Auto-response layer", session: 2 },
      { label: "Workflow pipeline", session: 3 },
      { label: "Data capture system", session: 4 },
      { label: "Live dashboard", session: 5 },
      { label: "Escalation rules", session: 7 },
    ],
    faq: [
      {
        question: "Do I need any automation tools before I start?",
        answer:
          "No. The cohort starts from your current workflow reality and shows you exactly what to connect and where.",
      },
      {
        question: "Will this replace my team?",
        answer:
          "It replaces manual repetition, not judgment. The goal is to remove the work people should never have to keep repeating.",
      },
    ],
    replaces: "Manual operational costs and staff time on repeat tasks",
    auditTrigger: "We do a lot of things manually that feel like they should run on their own.",
  },
  {
    slug: "ai-seo-local-growth",
    pathKey: "seo",
    name: "AI SEO & Local Growth",
    emoji: "🔍",
    tagline: "Build a system that generates consistent organic leads without ad spend.",
    heroHeadline: "By the end of 4 weeks, your local search visibility stops being accidental.",
    heroSubheadline:
      "8 live sessions. Automated content, Google Business optimisation, and a local ranking engine built during the cohort. You leave with a search system that compounds instead of resets.",
    investmentLine: "$1,600 total / $200 per session",
    price: 1600,
    pricePerSession: 200,
    sessions: 8,
    weeks: 4,
    whatYouBuild: [
      "An AI-powered content publishing system for search-driven pages and articles",
      "A fully optimised Google Business presence designed to capture local intent",
      "A local keyword ranking system that compounds over time",
    ],
    inclusions: [
      "Search opportunity mapping",
      "Local SEO workflows",
      "Publishing templates",
      "Profile optimisation system",
      "Recorded sessions",
      "Implementation review",
    ],
    problemCopy: [
      "When most businesses say they want more leads, they usually mean more ads. But ads are rented attention. Search systems are owned attention.",
      "If your business is not visible when people are already searching for what you offer, the market is telling you there is demand and your systems are failing to capture it.",
    ],
    sessionBreakdown: [
      {
        title: "Session 1: Search gap diagnosis",
        description:
          "Identify the local demand your business should already be visible for and map the competitors currently capturing it.",
      },
      {
        title: "Session 2: Keyword and offer structure",
        description:
          "Build a local keyword map tied directly to what your business sells and the terms real buyers use.",
      },
      {
        title: "Session 3: Google Business optimisation",
        description:
          "Turn your business profile into an active lead asset instead of a passive listing.",
      },
      {
        title: "Session 4: AI content planning",
        description:
          "Create a repeatable content system that knows what to publish, for whom, and why it should rank.",
      },
      {
        title: "Session 5: AI article and page production",
        description:
          "Build the workflow that produces ranking content faster without sacrificing local relevance.",
      },
      {
        title: "Session 6: Reviews and authority loops",
        description:
          "Set up the review and citation habits that strengthen local trust signals over time.",
      },
      {
        title: "Session 7: Ranking and reporting system",
        description:
          "Create a simple reporting view that shows visibility growth and where the next gains should come from.",
      },
      {
        title: "Session 8: Publishing rollout",
        description:
          "Launch the content engine, define cadence, and lock in the system that keeps compounding after the cohort ends.",
      },
    ],
    buildFlow: [
      { label: "Keyword map", session: 2 },
      { label: "Google profile system", session: 3 },
      { label: "Content planner", session: 4 },
      { label: "Publishing engine", session: 5 },
      { label: "Review loop", session: 6 },
      { label: "Ranking dashboard", session: 7 },
    ],
    faq: [
      {
        question: "How long does SEO take to work?",
        answer:
          "SEO compounds. The course builds the engine quickly, but rankings strengthen over time as the system publishes and improves trust signals.",
      },
      {
        question: "Is this only for large businesses?",
        answer:
          "No. Local growth systems are often most valuable to smaller businesses because they reduce dependence on paid lead channels.",
      },
    ],
    replaces: "Monthly SEO retainers and paid lead dependency",
    auditTrigger: "We struggle to get consistent leads without paying for ads.",
  },
  {
    slug: "ai-ads-performance-marketing",
    pathKey: "ads",
    name: "AI Ads & Performance Marketing",
    emoji: "📢",
    tagline: "Build and scale paid ad campaigns that return more than they cost — every time.",
    heroHeadline: "By the end of 4 weeks, your ad campaigns run on data — not guesswork.",
    heroSubheadline:
      "8 live sessions. AI-generated creative. Scaling systems built during the cohort. You don't just learn how ads work. You build a system that makes them work.",
    investmentLine: "$3,200 total / $400 per session",
    price: 3200,
    pricePerSession: 400,
    sessions: 8,
    weeks: 4,
    whatYouBuild: [
      "An AI-generated creative testing system for copy and visuals",
      "A live campaign performance dashboard with scaling rules",
      "A funnel integration system that turns clicks into enquiries",
    ],
    inclusions: [
      "Creative testing workflows",
      "Campaign architecture templates",
      "Audience research frameworks",
      "Performance reporting system",
      "Recorded sessions",
      "Implementation support",
    ],
    problemCopy: [
      "You write an ad. You pick an audience. You set a budget and wait. A week later it either worked or it didn't — and you're still not sure why either way.",
      "The problem is not the ad. The problem is that there is no system behind it. No testing framework. No scaling rules. No AI reducing the cost of iteration. Just effort, repetition, and hope.",
    ],
    sessionBreakdown: [
      {
        title: "Session 1: Understanding the ads system",
        description:
          "How AI changes the economics of advertising and what a system-based approach looks like versus the typical campaign-by-campaign method.",
      },
      {
        title: "Session 2: AI creative generation",
        description:
          "Build your first AI-powered creative workflow. Generate structured copy and visual directions at speed.",
      },
      {
        title: "Session 3: Campaign architecture",
        description:
          "Build a campaign structure designed for testing, signal clarity, and scaling.",
      },
      {
        title: "Session 4: Audience systems",
        description:
          "Create AI-assisted audience research and targeting frameworks for Meta and Google.",
      },
      {
        title: "Session 5: Testing frameworks",
        description:
          "Build the exact A/B testing process that tells you what to change, when to change it, and how to read the results.",
      },
      {
        title: "Session 6: Performance dashboards",
        description:
          "Create a live performance view so you can see what is working without manual reporting.",
      },
      {
        title: "Session 7: Scaling rules and automation",
        description:
          "Build triggers that increase budget when campaigns are winning and pause them when they are not.",
      },
      {
        title: "Session 8: Funnel integration and capstone",
        description:
          "Connect the ad system to a lead capture funnel and finalise the end-to-end campaign machine.",
      },
    ],
    buildFlow: [
      { label: "AI creative engine", session: 2 },
      { label: "Campaign structure", session: 3 },
      { label: "Audience system", session: 4 },
      { label: "Testing framework", session: 5 },
      { label: "Performance dashboard", session: 6 },
      { label: "Scaling rules", session: 7 },
      { label: "Funnel integration", session: 8 },
    ],
    faq: [
      {
        question: "Do I need ad accounts before I start?",
        answer:
          "An active Meta Business or Google Ads account helps, but the cohort also covers the structure you need to set those up properly.",
      },
      {
        question: "What happens if I already run ads?",
        answer:
          "That is often the best starting point. The course turns existing activity into a repeatable system instead of a string of isolated campaigns.",
      },
    ],
    replaces: "Agency fees, guesswork, and inconsistent campaign results",
    auditTrigger: "We run ads but we're not confident they're working as well as they should.",
  },
  {
    slug: "ai-content-systems",
    pathKey: "content",
    name: "AI Content Systems",
    emoji: "🧠",
    tagline: "Build a self-running content engine that grows your brand while you work.",
    heroHeadline: "By the end of 4 weeks, your content stops depending on spare time and starts running as a system.",
    heroSubheadline:
      "8 live sessions. AI-assisted writing, visuals, video, scheduling, and publishing workflows built in sequence. You leave with an engine that keeps output moving.",
    investmentLine: "$1,600 total / $200 per session",
    price: 1600,
    pricePerSession: 200,
    sessions: 8,
    weeks: 4,
    whatYouBuild: [
      "A multi-platform content production pipeline for text, image, and video",
      "An automated scheduling and publishing system",
      "A content strategy framework powered by AI trend analysis",
    ],
    inclusions: [
      "Content operating system design",
      "AI prompt and production workflows",
      "Publishing templates",
      "Repurposing system",
      "Recorded sessions",
      "Implementation review",
    ],
    problemCopy: [
      "Most businesses do not have a content strategy problem. They have a production problem. Every post requires fresh effort, fresh attention, and another interruption to the week.",
      "This course replaces content effort with a content engine — one that knows what to make, how to adapt it, where to publish it, and how to keep going without manual reinvention each cycle.",
    ],
    sessionBreakdown: [
      {
        title: "Session 1: Design the content engine",
        description:
          "Map your channels, audience promises, and the operating model the content system should follow.",
      },
      {
        title: "Session 2: Messaging and content pillars",
        description:
          "Create the AI-ready inputs that keep content on-brand, on-offer, and strategically consistent.",
      },
      {
        title: "Session 3: Written content workflow",
        description:
          "Build the prompts and production process for posts, articles, and campaign assets.",
      },
      {
        title: "Session 4: Visual and creative system",
        description:
          "Set up repeatable image and design workflows so visuals stop being the bottleneck.",
      },
      {
        title: "Session 5: Video scripting and repurposing",
        description:
          "Turn one idea into multiple formats and platforms without starting from zero every time.",
      },
      {
        title: "Session 6: Scheduling and publishing automation",
        description:
          "Connect the production workflow to a calendar and publishing system that keeps going on schedule.",
      },
      {
        title: "Session 7: Trend analysis and performance feedback",
        description:
          "Use AI signals and performance review to shape what the system creates next.",
      },
      {
        title: "Session 8: Launch the editorial operating system",
        description:
          "Finalise the engine, assign responsibilities, and launch a content machine the team can sustain.",
      },
    ],
    buildFlow: [
      { label: "Message system", session: 2 },
      { label: "Text pipeline", session: 3 },
      { label: "Visual workflow", session: 4 },
      { label: "Video repurposing", session: 5 },
      { label: "Publishing engine", session: 6 },
      { label: "Feedback loop", session: 7 },
    ],
    faq: [
      {
        question: "Do I need to be on every platform?",
        answer:
          "No. The system should fit the channels that matter to your buyers. The point is consistency and leverage, not noise.",
      },
      {
        question: "Can this work for a small team?",
        answer:
          "Yes. In many cases it is most valuable to smaller teams because content stops competing with operations for attention.",
      },
    ],
    replaces: "Content freelancers and the hours your team spends producing manually",
    auditTrigger: "We don't have a consistent content presence and it's hurting our brand.",
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
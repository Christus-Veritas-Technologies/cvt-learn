import { courses } from "@/lib/courses";

import type { AuditPath, AuditResult, AuditScoreBand } from "./types";

type AuditResultCopy = Omit<AuditResult, "courseSlug" | "courseName" | "coursePrice" | "scoreBand">;

function getScoreBand(answers: number[]): AuditScoreBand {
  const total = answers.reduce((sum, value) => sum + value, 0);

  if (total <= 4) {
    return "low";
  }

  if (total <= 8) {
    return "medium";
  }

  return "high";
}

const resultsCopy: Record<AuditPath, Record<AuditScoreBand, AuditResultCopy>> = {
  automation: {
    low: {
      headline: "Your business is running on people where it should be running on systems.",
      diagnosis:
        "Based on your answers, a significant portion of your team's time goes to repeat work every week, your after-hours customer experience relies on someone being available, and your operations depend on specific people rather than documented, automated processes. Conservatively, this is costing you $800–$2,000/month in avoidable overhead — and creating fragility every time a key person is unavailable.",
      investmentReframe:
        "The AI Business Automation course is $2,400 across 8 live sessions. That's less than one month of the operational overhead your answers just described — and unlike a salary, you pay it once. The system runs permanently.",
    },
    medium: {
      headline: "You've built some structure. But your business still depends on people for things systems should handle.",
      diagnosis:
        "Your answers show partial progress — some things run automatically, others still require manual intervention at key moments. The gaps your answers reveal are precisely where automation creates the most immediate return: after-hours communication, internal reporting, and reducing key person dependency.",
      investmentReframe:
        "The AI Business Automation course is $2,400 across 8 live sessions. You're already partway there — this course closes the remaining gaps and builds the full connected system.",
    },
    high: {
      headline: "Your systems are stronger than most. There's still a ceiling you haven't hit yet.",
      diagnosis:
        "Your answers suggest you've automated more than the average business at your stage. The next level is AI-native automation — systems that don't just run processes but adapt, qualify, and respond intelligently. That's where the next tier of operational leverage comes from.",
      investmentReframe:
        "The AI Business Automation course is $2,400 across 8 live sessions. For a business at your stage, this is about upgrading what already works — not rebuilding from scratch.",
    },
  },
  seo: {
    low: {
      headline: "Your business is invisible to the customers already searching for you.",
      diagnosis:
        "Your answers show that people searching for what you offer in your area aren't finding you — either because your search presence is minimal, your content output is too low to rank, or your Google Business profile isn't actively working for you. Every month this continues is a month your competitors compound their search advantage.",
      investmentReframe:
        "The AI SEO & Local Growth course is $1,600 across 8 live sessions. A single mid-level SEO agency retainer costs $300–$800/month — for results you don't own. This course builds the system once. It compounds permanently.",
    },
    medium: {
      headline: "You're visible, but you're not capturing the traffic your business deserves.",
      diagnosis:
        "You have some presence, but your answers show gaps in consistency and optimisation that are limiting your organic reach. The businesses ranking above you aren't necessarily better — they're more systematic about content and profile management.",
      investmentReframe:
        "The AI SEO & Local Growth course is $1,600 across 8 live sessions. You're already appearing — this course turns that into a compounding lead generation engine.",
    },
    high: {
      headline: "Your organic presence is strong. Here's how to make it work harder with less effort.",
      diagnosis:
        "Your answers suggest solid SEO foundations. The next phase is systematising and scaling — using AI to produce content faster, rank for more terms, and automate the maintenance work that currently requires your attention.",
      investmentReframe:
        "The AI SEO & Local Growth course is $1,600 across 8 live sessions. For a business at your stage, the value is in the automation layer — producing 10× the content with the same effort.",
    },
  },
  ads: {
    low: {
      headline: "Your ads are spending money. They're not building a system.",
      diagnosis:
        "Your answers show that your advertising runs on intuition more than infrastructure. Creative is produced without a testing framework, scaling decisions don't follow clear rules, and the journey after the click hasn't been designed as a system. Businesses spending less than you are generating better returns because they've built structure around their ad spend.",
      investmentReframe:
        "The AI Ads & Performance Marketing course is $3,200 across 8 live sessions. A single month of agency management runs $1,500–$3,000 — for campaigns you don't own. One well-optimised campaign built during this course can return the investment within its first month.",
    },
    medium: {
      headline: "You're tracking the right things. You're not yet acting on them systematically.",
      diagnosis:
        "Your answers show you have more visibility than most businesses at your stage. The gap is in converting that visibility into systematic action — clear rules for scaling, a tested creative process, and a funnel that works after the click.",
      investmentReframe:
        "The AI Ads & Performance Marketing course is $3,200 across 8 live sessions. You have the data foundation — this course builds the system that acts on it.",
    },
    high: {
      headline: "Your ad foundation is solid. AI is the next layer of performance.",
      diagnosis:
        "Your answers suggest strong advertising fundamentals. The next tier is AI-native: generating creative variations at scale, using machine learning signals to optimise targeting, and building automation that manages campaigns with less manual oversight.",
      investmentReframe:
        "The AI Ads & Performance Marketing course is $3,200 across 8 live sessions. For a business at your stage, the value is in the AI layer on top of what already works.",
    },
  },
  content: {
    low: {
      headline: "Your business has a content effort. Not a content engine.",
      diagnosis:
        "Your answers show that content currently costs your business time and attention every time it happens. There's no pipeline, no repeatable production process, and no reliable connection between what you publish and the leads that result. A content engine is different — it produces, schedules, and publishes without significant manual input each cycle.",
      investmentReframe:
        "The AI Content Systems course is $1,600 across 8 live sessions. Four months of a content freelancer at modest rates costs more than this — for output you don't own and a workflow that stops when they stop.",
    },
    medium: {
      headline: "You're publishing. You're not yet producing at scale.",
      diagnosis:
        "Your answers show that content is happening, but the effort-to-output ratio is still high and the results aren't yet consistent. The gap between where you are and a functioning content engine is mostly in systematising what you're already doing — not rebuilding from scratch.",
      investmentReframe:
        "The AI Content Systems course is $1,600 across 8 live sessions. You're already in motion — this course builds the engine around that momentum.",
    },
    high: {
      headline: "Your content is working. Here's how to make it work without you.",
      diagnosis:
        "Your answers suggest strong content foundations. The next phase is removing yourself from the production loop — using AI to generate, schedule, and distribute at a scale that isn't possible manually, across more platforms with more consistency.",
      investmentReframe:
        "The AI Content Systems course is $1,600 across 8 live sessions. For a business at your stage, the value is in the automation layer — the same output with a fraction of the effort.",
    },
  },
};

export function computeResult(path: AuditPath, answers: number[]): AuditResult {
  const scoreBand = getScoreBand(answers);
  const copy = resultsCopy[path][scoreBand];
  const course = courses.find((item) => item.pathKey === path);

  if (!course) {
    throw new Error(`No course configured for audit path: ${path}`);
  }

  return {
    ...copy,
    scoreBand,
    courseSlug: course.slug,
    courseName: course.name,
    coursePrice: course.price,
  };
}
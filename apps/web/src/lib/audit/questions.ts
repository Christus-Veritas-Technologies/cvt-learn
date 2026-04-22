import type { AuditPath, AuditPathConfig } from "./types";

export const auditPaths: Record<AuditPath, AuditPathConfig> = {
  automation: {
    path: "automation",
    emoji: "🤖",
    triggerText: "We do a lot of things manually that feel like they should run on their own.",
    questions: [
      {
        id: "automation-q0",
        text: "How many hours per week does your team spend on tasks that repeat every single week — the same tasks, done the same way?",
        options: [
          { value: 0, label: "Less than 2 hours — most of what we do changes week to week" },
          { value: 1, label: "2–5 hours — there's some repetition but it's manageable" },
          { value: 2, label: "5–10 hours — a noticeable chunk of time goes to the same tasks" },
          { value: 3, label: "More than 10 hours — a significant part of the week is just repeat work" },
        ],
      },
      {
        id: "automation-q1",
        text: "When a customer contacts your business outside of working hours, what happens?",
        options: [
          { value: 0, label: "Nothing — they wait until someone is available to reply" },
          { value: 1, label: "A team member replies as soon as they personally see the message" },
          { value: 2, label: "We have an auto-reply, but it's just a holding message — it doesn't actually help them" },
          { value: 3, label: "We have a proper automated system that answers common questions and qualifies leads" },
        ],
      },
      {
        id: "automation-q2",
        text: "How do you currently handle internal reporting — things like sales numbers, stock levels, or team performance?",
        options: [
          { value: 0, label: "Manually — someone physically compiles the information each time" },
          { value: 1, label: "Spreadsheets that need to be updated constantly by hand" },
          { value: 2, label: "Partially automated — some things pull automatically, others still need manual input" },
          { value: 3, label: "Fully automated — we have a live dashboard that updates on its own" },
        ],
      },
      {
        id: "automation-q3",
        text: "If the person who handles your day-to-day admin or customer communication left tomorrow, how long before things start breaking?",
        options: [
          { value: 0, label: "Immediately — things would fall apart within a day or two" },
          { value: 1, label: "Within a week — we'd manage briefly but it would get messy fast" },
          { value: 2, label: "We'd feel it but survive — some things are documented, others aren't" },
          { value: 3, label: "No major impact — the systems and processes exist independently of any one person" },
        ],
      },
    ],
  },
  seo: {
    path: "seo",
    emoji: "🔍",
    triggerText: "We struggle to get consistent leads without paying for ads.",
    questions: [
      {
        id: "seo-q0",
        text: "When a potential customer searches for what your business offers in your city or area, where does your business appear?",
        options: [
          { value: 0, label: "We don't appear — or we've never actually checked" },
          { value: 1, label: "Somewhere on page 2 or beyond — we're there, but nobody sees us" },
          { value: 2, label: "On page 1, but not in the top 3 results" },
          { value: 3, label: "Top 3 results — we show up prominently when people search for us" },
        ],
      },
      {
        id: "seo-q1",
        text: "How often does your business publish new content online — blog posts, articles, Google updates, anything written?",
        options: [
          { value: 0, label: "Never — we don't publish written content" },
          { value: 1, label: "A few times a year, maybe when we remember" },
          { value: 2, label: "Once or twice a month — inconsistently" },
          { value: 3, label: "Weekly or more — we have a regular publishing system" },
        ],
      },
      {
        id: "seo-q2",
        text: "Right now, where do most of your new customers come from?",
        options: [
          { value: 0, label: "Word of mouth and referrals almost entirely — nothing systematic" },
          { value: 1, label: "Social media, but inconsistently — it varies a lot month to month" },
          { value: 2, label: "Paid ads — we get leads but we have to keep spending to keep them coming" },
          { value: 3, label: "Organic search — people find us on Google without us paying for it" },
        ],
      },
      {
        id: "seo-q3",
        text: "How complete and active is your Google Business profile — the listing that appears when someone searches your business name?",
        options: [
          { value: 0, label: "We don't have one, or we're not sure if we do" },
          { value: 1, label: "We have one but haven't updated it in months" },
          { value: 2, label: "It's set up with basic information but isn't actively managed" },
          { value: 3, label: "Fully optimised — regularly updated with photos, posts, and we actively collect reviews" },
        ],
      },
    ],
  },
  ads: {
    path: "ads",
    emoji: "📢",
    triggerText: "We run ads but we're not confident they're working as well as they should.",
    questions: [
      {
        id: "ads-q0",
        text: "When you create an ad — the copy, the image, the hook — how does that process currently work?",
        options: [
          { value: 0, label: "We write something, pick a photo, and publish it — mostly instinct" },
          { value: 1, label: "We use a designer or copywriter, but there's no structured testing process" },
          { value: 2, label: "We use AI tools to help generate content, but it's ad hoc — no repeatable system" },
          { value: 3, label: "We have a structured creative process — we test variations and know what our best performers look like" },
        ],
      },
      {
        id: "ads-q1",
        text: "When you decide to scale up an ad that's performing, or turn off one that isn't — what drives that decision?",
        options: [
          { value: 0, label: "Gut feeling — if it feels like it's working, we keep it going" },
          { value: 1, label: "We look at basic metrics but we're not always sure what to act on" },
          { value: 2, label: "We have some informal rules, but they're inconsistent" },
          { value: 3, label: "We have a clear data-driven framework — specific numbers trigger specific actions" },
        ],
      },
      {
        id: "ads-q2",
        text: "Do you know your cost per lead or cost per sale from your current ad spend?",
        options: [
          { value: 0, label: "No — we don't track this" },
          { value: 1, label: "We track it roughly, but we don't know if the number is good or bad" },
          { value: 2, label: "We know our number and it's higher than we'd like" },
          { value: 3, label: "Yes — we know our exact cost per lead and we're consistently hitting our targets" },
        ],
      },
      {
        id: "ads-q3",
        text: "After someone clicks your ad, what's the next thing that happens to them?",
        options: [
          { value: 0, label: "They land on our homepage and have to figure out where to go next" },
          { value: 1, label: "They reach a basic landing page with our contact details" },
          { value: 2, label: "They reach an optimised landing page with a clear single action to take" },
          { value: 3, label: "They enter an automated sequence — a follow-up that continues the conversation without manual input" },
        ],
      },
    ],
  },
  content: {
    path: "content",
    emoji: "🧠",
    triggerText: "We don't have a consistent content presence and it's hurting our brand.",
    questions: [
      {
        id: "content-q0",
        text: "How would you honestly describe your business's current content output — posts, videos, anything you publish?",
        options: [
          { value: 0, label: "We post when we remember — there's no real schedule" },
          { value: 1, label: "We try for a few times a month but it's inconsistent" },
          { value: 2, label: "We post weekly, but it takes significant effort each time" },
          { value: 3, label: "We have a system — content goes out consistently without much manual work" },
        ],
      },
      {
        id: "content-q1",
        text: "From the moment you decide to create a piece of content to the moment it's published — how long does that usually take?",
        options: [
          { value: 0, label: "Hours — sometimes a whole day once you factor in writing, design, and approvals" },
          { value: 1, label: "1–2 hours per piece — it's manageable but adds up across the week" },
          { value: 2, label: "30–60 minutes — we've found a rhythm but it still requires attention each time" },
          { value: 3, label: "Under 30 minutes — we have a repeatable process that moves fast" },
        ],
      },
      {
        id: "content-q2",
        text: "Does your content currently generate measurable business outcomes — leads, enquiries, direct sales?",
        options: [
          { value: 0, label: "We can't really measure it — we post and hope it's doing something" },
          { value: 1, label: "Occasionally we get an enquiry from content, but it's not reliable" },
          { value: 2, label: "Content drives some traffic but doesn't consistently convert to leads" },
          { value: 3, label: "Yes — content is a reliable lead source, we can trace enquiries directly to it" },
        ],
      },
      {
        id: "content-q3",
        text: "How many platforms does your business publish content on consistently — not occasionally, but regularly?",
        options: [
          { value: 0, label: "None — we don't have a consistent presence anywhere" },
          { value: 1, label: "One platform — usually Facebook or WhatsApp stories" },
          { value: 2, label: "Two platforms, but one is much more active than the other" },
          { value: 3, label: "Three or more platforms with consistent, quality output across all of them" },
        ],
      },
    ],
  },
};

export const auditPathOrder: AuditPath[] = ["automation", "seo", "ads", "content"];

export const auditPathList = auditPathOrder.map((path) => auditPaths[path]);
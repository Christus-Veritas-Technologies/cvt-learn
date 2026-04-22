import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { faqSections } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Questions about CVT Learn, the course format, outcomes, and investment.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions about CVT Learn."
        description="Everything important about the cohort format, expected outcomes, and how the investment works."
      />

      <section className="section-space pt-0">
        <div className="container-shell mx-auto max-w-4xl space-y-10">
          {faqSections.map((section) => (
            <div key={section.title} className="space-y-5">
              <h2 className="text-h3 text-text-primary">{section.title}</h2>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <details key={item.question} className="rounded-card border border-border bg-surface px-6 py-5 shadow-card">
                    <summary className="cursor-pointer list-none text-base font-semibold text-text-primary">
                      {item.question}
                    </summary>
                    <p className="text-body mt-4">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
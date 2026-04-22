import type { Metadata } from "next";

import { AuditCTA } from "@/components/layout/AuditCTA";
import { PageHero } from "@/components/layout/PageHero";
import { aboutProofs } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "CVT Learn is built by people who build systems, not people who teach about them.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="CVT Learn is built by people who build systems — not people who teach about them."
        description="CVT Learn exists to move business owners from technology users to system builders."
      />

      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <p className="text-body">
              Christus Veritas Technologies has spent years building the exact systems this platform
              teaches: automation workflows, ad systems, WhatsApp funnels, and SEO growth engines.
            </p>
            <p className="text-body">
              We did not start a course business. We started sharing what was already working,
              because the gap between businesses that build with technology and businesses that just use it is already costing people money.
            </p>
            <div className="rounded-[2rem] border border-primary/20 bg-primary/5 px-6 py-6">
              <p className="text-label mb-3 text-primary">Our one goal</p>
              <p className="text-2xl font-semibold tracking-tight text-text-primary">
                Technology users → System builders
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {aboutProofs.map((proof) => (
              <div key={proof.client} className="surface-panel p-6">
                <p className="text-label mb-3 text-primary">{proof.client}</p>
                <p className="text-body">{proof.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AuditCTA buttonLabel="Audit My Business — Free" />
    </>
  );
}
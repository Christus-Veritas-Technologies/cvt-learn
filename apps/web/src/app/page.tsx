import type { Metadata } from "next";

import { AuditCTA } from "@/components/layout/AuditCTA";
import { CourseGrid } from "@/components/courses/CourseGrid";
import { HomeHero } from "@/components/home/HomeHero";
import { ProofSection } from "@/components/home/ProofSection";
import { StatsBar } from "@/components/home/StatsBar";
import { ToggleChecker } from "@/components/home/ToggleChecker";
import { TwoFuturesTable } from "@/components/home/TwoFuturesTable";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Diagnose the biggest system gap in your business and learn which CVT Learn cohort to build first.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ToggleChecker />
      <TwoFuturesTable />
      <StatsBar />
      <section id="courses" className="section-space">
        <div className="container-shell space-y-8">
          <div className="max-w-3xl">
            <p className="text-label mb-4">The 4 systems</p>
            <h2 className="text-h2 text-text-primary">
              CVT Learn builds the 4 systems every competing business will need.
            </h2>
            <p className="text-body mt-4">
              Each course is a 4-week live cohort. You leave with a working system —
              not just notes.
            </p>
          </div>
          <CourseGrid ctaLabel="Explore This Course" />
        </div>
      </section>
      <ProofSection />
      <AuditCTA />
    </>
  );
}

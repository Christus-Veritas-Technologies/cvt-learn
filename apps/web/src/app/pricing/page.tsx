import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@cvt-learn/ui/components/card";

import { AuditCTA } from "@/components/layout/AuditCTA";
import { PageHero } from "@/components/layout/PageHero";
import { courses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Pricing",
  description: "This is not a course fee. It's a system investment.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="This isn't a course fee. It's a system investment."
        description="Every price is built against one question: what does the system you're building return to your business?"
      />

      <section className="section-space pt-0">
        <div className="container-shell grid gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.slug} className={course.pathKey === "ads" ? "border-primary shadow-glow" : undefined}>
              <CardHeader>
                <CardTitle>{course.emoji} {course.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <p className="text-4xl font-bold text-primary">${course.price.toLocaleString()}</p>
                  <p className="text-small mt-2">/ 8 sessions</p>
                </div>
                <div className="rounded-card border border-border bg-surface-high px-4 py-4">
                  <p className="text-sm font-semibold text-text-primary">What it replaces</p>
                  <p className="text-small mt-2">{course.replaces}</p>
                </div>
                <div className="space-y-3">
                  {course.inclusions.map((item) => (
                    <div key={item} className="flex gap-3 text-sm text-text-muted">
                      <span className="mt-2 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="surface-panel mx-auto max-w-4xl p-6 md:p-8">
            <h2 className="text-h2 text-text-primary">Why is it priced per session?</h2>
            <p className="text-body mt-4">
              Because each session is an implementation session — not a lecture. When you attend,
              you build. By the end of each session, a component of your system exists that did not exist three hours earlier.
            </p>
            <p className="text-body mt-4">
              Pricing it per session reflects what each session produces, not what it teaches.
            </p>
          </div>
        </div>
      </section>

      <AuditCTA
        title="Not sure which course is the right investment right now?"
        buttonLabel="Take the Free Business Systems Audit"
      />
    </>
  );
}
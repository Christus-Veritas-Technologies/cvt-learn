import type { Metadata } from "next";

import { CourseGrid } from "@/components/courses/CourseGrid";
import { AuditCTA } from "@/components/layout/AuditCTA";
import { PageHero } from "@/components/layout/PageHero";
import { courses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Courses",
  description: "Four implementation cohorts. One connected business system.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Four courses. One complete business system."
        description="Each course is a 4-week live cohort. 2 sessions per week. 3 hours per session. You leave with a working system — not just knowledge."
      >
        <div className="surface-panel p-5">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-text-primary">
            {courses.map((course, index) => (
              <div key={course.slug} className="flex items-center gap-3">
                <span className="rounded-badge border border-border bg-surface-high px-4 py-2">
                  {course.name}
                </span>
                {index < courses.length - 1 ? <span className="text-primary">→</span> : null}
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="section-space">
        <div className="container-shell">
          <CourseGrid ctaLabel="Join Next Cohort →" />
        </div>
      </section>

      <AuditCTA
        title="Not sure which to start with?"
        body="Answer 4 questions about your business. We'll tell you exactly which system gap is costing you the most right now."
        buttonLabel="Take the Free Business Systems Audit"
      />
    </>
  );
}
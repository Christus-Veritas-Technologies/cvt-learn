import type { Metadata } from "next";
import { buttonVariants } from "@cvt-learn/ui/components/button";
import { cn } from "@cvt-learn/ui/lib/utils";
import { notFound } from "next/navigation";

import { AuditCTA } from "@/components/layout/AuditCTA";
import { PageHero } from "@/components/layout/PageHero";
import { courses, getCourseBySlug } from "@/lib/courses";
import { bookingUrl } from "@/lib/site";

type CoursePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return {
      title: "Course not found",
    };
  }

  return {
    title: course.name,
    description: course.tagline,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={course.name}
        title={course.heroHeadline}
        description={course.heroSubheadline}
      >
        <div className="space-y-4">
          <p className="text-base font-semibold text-primary">{course.investmentLine}</p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={bookingUrl} className={buttonVariants({ variant: "glow", size: "full" })}>
              Reserve My Seat
            </a>
            <a href="#what-you-build" className={buttonVariants({ variant: "outline", size: "full" })}>
              See what's built in this course
            </a>
          </div>
        </div>
      </PageHero>

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <p className="text-label">The problem</p>
            <h2 className="text-h2 text-text-primary">The way most businesses build this system is broken from the start.</h2>
            {course.problemCopy.map((paragraph) => (
              <p key={paragraph} className="text-body">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="surface-panel p-6">
            <p className="text-label mb-4">Investment</p>
            <p className="text-4xl font-bold text-primary">${course.price.toLocaleString()}</p>
            <p className="text-small mt-2">{course.pricePerSession.toLocaleString("en-US", { style: "currency", currency: "USD" })} per session</p>
            <div className="mt-6 space-y-3">
              {course.inclusions.map((item) => (
                <div key={item} className="flex gap-3 text-sm text-text-muted">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="what-you-build" className="section-space pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface-panel p-6 md:p-8">
            <p className="text-label mb-5">What you build</p>
            <div className="space-y-4">
              {course.whatYouBuild.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <p className="text-body">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-panel p-6 md:p-8">
            <p className="text-label mb-5">System flow</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {course.buildFlow.map((node, index) => (
                <div
                  key={`${node.label}-${node.session}`}
                  className={cn(
                    "rounded-card border px-5 py-4",
                    index % 2 === 0 ? "border-primary/30 bg-primary/10" : "border-border bg-surface-high",
                  )}
                >
                  <p className="text-sm font-semibold text-text-primary">{node.label}</p>
                  <p className="text-small mt-2">Built in session {node.session}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-panel p-6 md:p-8">
            <p className="text-label mb-5">8 sessions. 8 components. One complete system.</p>
            <div className="space-y-4">
              {course.sessionBreakdown.map((session, index) => (
                <details key={session.title} className="rounded-card border border-border bg-surface-high px-5 py-4">
                  <summary className="cursor-pointer list-none text-base font-semibold text-text-primary">
                    <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    {session.title}
                  </summary>
                  <p className="text-body mt-4">{session.description}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="surface-panel p-6 md:p-8">
            <p className="text-label mb-5">Here's how to think about the investment</p>
            <p className="text-body">
              This course costs the equivalent of a short run of outside implementation support,
              but the system you build stays with your business permanently. You leave with the
              asset and the capability to run it yourself.
            </p>
            <div className="mt-6 rounded-card border border-border bg-surface px-5 py-5">
              <p className="text-sm font-semibold text-text-primary">What it replaces</p>
              <p className="text-small mt-2">{course.replaces}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a href={bookingUrl} className={buttonVariants({ variant: "glow", size: "full" })}>
                Reserve My Seat — ${course.price.toLocaleString()}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="mx-auto max-w-4xl">
            <p className="text-label mb-5 text-center">FAQ</p>
            <div className="space-y-4">
              {course.faq.map((item) => (
                <details key={item.question} className="rounded-card border border-border bg-surface px-6 py-5 shadow-card">
                  <summary className="cursor-pointer list-none text-base font-semibold text-text-primary">
                    {item.question}
                  </summary>
                  <p className="text-body mt-4">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AuditCTA
        title="Not sure if this is the right system to build first?"
        body="Answer 4 questions about your business and we'll tell you which system gap is costing you the most right now."
        buttonLabel="Take the Free Business Systems Audit"
      />
    </>
  );
}
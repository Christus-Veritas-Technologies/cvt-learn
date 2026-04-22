import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@cvt-learn/ui/components/button";

import { homeHero } from "@/lib/site";

import { cn } from "@cvt-learn/ui/lib/utils";

import { HeroDiagram } from "./HeroDiagram";

export function HomeHero() {
  return (
    <section className="section-space-lg">
      <div className="container-shell grid items-center gap-16 lg:grid-cols-[55fr_45fr]">
        <div>
          <p className="text-label mb-5">{homeHero.label}</p>
          <h1 className="text-display max-w-3xl text-text-primary">{homeHero.headline}</h1>
          <div className="mt-6 max-w-2xl space-y-2">
            {homeHero.lines.map((line) => (
              <p key={line} className="text-body text-lg leading-8">
                {line}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="/audit" className={buttonVariants({ variant: "glow", size: "full" })}>
              Find My Biggest System Gap — Free
            </a>
            <a
              href="#courses"
              className={cn(buttonVariants({ variant: "outline", size: "full" }), "gap-2")}
            >
              See The 4 Courses
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-card border border-border bg-surface-high px-4 py-4">
              <p className="text-sm font-semibold text-text-primary">4-week live cohorts</p>
              <p className="text-small mt-1">Every session builds the system in real time.</p>
            </div>
            <div className="rounded-card border border-border bg-surface-high px-4 py-4">
              <p className="text-sm font-semibold text-text-primary">Course-first diagnosis</p>
              <p className="text-small mt-1">The audit identifies the exact system to build first.</p>
            </div>
          </div>
        </div>

        <HeroDiagram />
      </div>
    </section>
  );
}
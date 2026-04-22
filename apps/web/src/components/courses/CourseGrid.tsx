"use client";

import * as React from "react";

import { cn } from "@cvt-learn/ui/lib/utils";

import { courses } from "@/lib/courses";

import { SystemCard } from "./SystemCard";

type CourseGridProps = {
  ctaLabel: string;
  featuredSlug?: string;
};

export function CourseGrid({
  ctaLabel,
  featuredSlug = "ai-ads-performance-marketing",
}: CourseGridProps) {
  const [selectedSlug, setSelectedSlug] = React.useState(featuredSlug);

  return (
    <div className="space-y-8">
      <div className="surface-panel p-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {courses.map((course, index) => {
            const isSelected = selectedSlug === course.slug;

            return (
              <React.Fragment key={course.slug}>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(course.slug)}
                  className={cn(
                    "rounded-badge border px-4 py-2 text-sm transition-all",
                    isSelected
                      ? "border-primary bg-primary/10 text-text-primary shadow-glow"
                      : "border-border bg-surface-high text-text-muted hover:border-border-glow hover:text-text-primary",
                  )}
                >
                  {course.name}
                </button>
                {index < courses.length - 1 ? (
                  <span
                    className={cn(
                      "text-xl transition-colors",
                      isSelected ? "text-primary" : "text-text-dim",
                    )}
                    aria-hidden="true"
                  >
                    →
                  </span>
                ) : null}
              </React.Fragment>
            );
          })}
        </div>
        <p className="text-small mt-4 text-center">
          Select a course to highlight the system that matters most now. Each one
          feeds the wider growth engine.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {courses.map((course) => (
          <SystemCard
            key={course.slug}
            course={course}
            ctaLabel={ctaLabel}
            featured={course.slug === featuredSlug}
            selected={selectedSlug === course.slug}
            onSelect={() => setSelectedSlug(course.slug)}
          />
        ))}
      </div>
    </div>
  );
}
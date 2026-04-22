"use client";

import { buttonVariants } from "@cvt-learn/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@cvt-learn/ui/components/card";
import { cn } from "@cvt-learn/ui/lib/utils";

import type { Course } from "@/lib/courses";

type SystemCardProps = {
  course: Course;
  ctaLabel: string;
  featured?: boolean;
  selected?: boolean;
  onSelect?: () => void;
};

export function SystemCard({
  course,
  ctaLabel,
  featured = false,
  selected = false,
  onSelect,
}: SystemCardProps) {
  return (
    <Card
      className={cn(
        "h-full cursor-pointer transition-all duration-300",
        featured || selected
          ? "border-primary shadow-glow"
          : "hover:border-border-glow hover:shadow-glow",
      )}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      tabIndex={0}
      role="article"
      aria-label={course.name}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-3xl" aria-hidden="true">
              {course.emoji}
            </span>
            <CardTitle className="mt-4">{course.name}</CardTitle>
            <CardDescription className="mt-2">{course.tagline}</CardDescription>
          </div>
          {featured ? (
            <span className="rounded-badge border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
              Most Impactful
            </span>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="flex h-full flex-col">
        <div className="mb-5 border-t border-border pt-5">
          <p className="text-4xl font-bold text-primary">${course.price.toLocaleString()}</p>
          <p className="mt-1 text-sm text-text-dim">
            {course.weeks} weeks / {course.sessions} live sessions
          </p>
        </div>

        <div className="flex-1 space-y-3">
          {course.whatYouBuild.map((item) => (
            <div key={item} className="flex gap-3 text-sm leading-6 text-text-muted">
              <span className="mt-2 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <a
            href={`/courses/${course.slug}`}
            className={buttonVariants({ variant: featured || selected ? "glow" : "default", size: "full" })}
          >
            {ctaLabel}
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
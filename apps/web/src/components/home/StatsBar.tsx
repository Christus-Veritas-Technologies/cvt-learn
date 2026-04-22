"use client";

import * as React from "react";

const statItems = [
  { value: 4, suffix: " Courses", label: "Built around real business systems" },
  { value: 32, suffix: " Hours", label: "Of live implementation per course" },
  { value: 0, suffix: " Theory", label: "Every session builds something real" },
] as const;

export function StatsBar() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = React.useState(statItems.map(() => 0));

  React.useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        const start = performance.now();
        const duration = 900;

        const tick = (timestamp: number) => {
          const progress = Math.min((timestamp - start) / duration, 1);

          setCounts(
            statItems.map((item) => Math.round(item.value * (1 - Math.pow(1 - progress, 3)))),
          );

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-space">
      <div className="container-shell">
        <div
          ref={containerRef}
          className="grid gap-px overflow-hidden rounded-[2rem] border border-primary/20 bg-[linear-gradient(135deg,#1E3A5F_0%,#1a1040_100%)] shadow-card md:grid-cols-3"
        >
          {statItems.map((item, index) => (
            <div key={item.label} className="bg-transparent px-8 py-10 text-center">
              <p className="text-4xl font-bold text-white md:text-5xl">
                {counts[index]}
                {item.suffix}
              </p>
              <p className="mt-3 text-sm text-slate-200/80">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
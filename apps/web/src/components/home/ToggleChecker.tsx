"use client";

import * as React from "react";

import { buttonVariants } from "@cvt-learn/ui/components/button";
import { cn } from "@cvt-learn/ui/lib/utils";

const checkerItems = [
  { id: "ai", label: "I use AI tools (ChatGPT, etc.)" },
  { id: "ads", label: "I run paid ads" },
  { id: "content", label: "I post content regularly" },
] as const;

export function ToggleChecker() {
  const [active, setActive] = React.useState<Record<string, boolean>>({
    ai: false,
    ads: false,
    content: false,
  });

  const activeCount = Object.values(active).filter(Boolean).length;
  const allActive = activeCount === checkerItems.length;

  return (
    <section className="section-space">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <p className="text-label">Diagnosis</p>
          <h2 className="text-h2 text-text-primary">You're not behind on technology. You're behind on systems.</h2>
          <p className="text-body">
            You use ChatGPT. You've run ads. You post content when you get the chance.
            But none of it connects — and none of it runs without you.
          </p>
          <p className="text-body">
            That's not a technology problem. That's a systems problem. CVT Learn fixes that.
          </p>
        </div>

        <div className="space-y-6">
          <div className="surface-panel p-6">
            <div className="relative mx-auto flex h-56 max-w-md items-center justify-center">
              <div className="absolute left-12 top-8 h-px w-36 border-t border-dashed border-border-glow/60" />
              <div className="absolute right-12 top-28 h-px w-36 border-t border-dashed border-border-glow/60" />
              <div className="absolute bottom-10 left-20 h-px w-40 rotate-[18deg] border-t border-dashed border-border-glow/40" />

              {checkerItems.map((item, index) => {
                const positions = [
                  "left-4 top-2",
                  "right-4 top-20",
                  "bottom-2 left-1/2 -translate-x-1/2",
                ];
                const enabled = active[item.id];

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "absolute rounded-card border px-4 py-3 text-sm transition-all duration-200",
                      positions[index],
                      enabled
                        ? "border-primary bg-primary/10 text-text-primary shadow-glow"
                        : "border-border bg-surface-high text-text-dim",
                    )}
                  >
                    {item.label.replace("I ", "")}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {checkerItems.map((item) => {
              const enabled = active[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive((current) => ({ ...current, [item.id]: !current[item.id] }))}
                  className={cn(
                    "flex w-full items-center justify-between rounded-card border px-5 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                    enabled
                      ? "border-primary bg-primary/10 text-text-primary"
                      : "border-border bg-surface text-text-muted hover:border-border-glow hover:text-text-primary",
                  )}
                >
                  <span className="text-sm font-medium">{item.label}</span>
                  <span
                    className={cn(
                      "flex h-6 w-11 items-center rounded-full border px-1 transition-colors",
                      enabled ? "justify-end border-primary bg-primary" : "border-border bg-surface-high",
                    )}
                    aria-hidden="true"
                  >
                    <span className="h-4 w-4 rounded-full bg-white" />
                  </span>
                </button>
              );
            })}
          </div>

          {allActive ? (
            <div className="rounded-card border border-primary/30 bg-primary/5 p-6">
              <p className="text-base font-medium text-text-primary">
                You have the tools. But they're not talking to each other.
              </p>
              <div className="mt-4">
                <a href="/audit" className={buttonVariants({ variant: "glow", size: "full" })}>
                  Find out what's missing →
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
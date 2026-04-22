"use client";

import * as React from "react";

import { Button } from "@cvt-learn/ui/components/button";
import { cn } from "@cvt-learn/ui/lib/utils";

import { auditPathList } from "@/lib/audit/questions";
import type { AuditPath } from "@/lib/audit/types";

type AuditSelectPathProps = {
  onSelect: (path: AuditPath) => void;
};

export function AuditSelectPath({ onSelect }: AuditSelectPathProps) {
  const [selectedPath, setSelectedPath] = React.useState<AuditPath | null>(null);

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-label mb-4">Business systems audit</p>
        <h1 className="text-h1 text-text-primary">Find your biggest system gap.</h1>
        <p className="text-body mx-auto mt-4 max-w-xl">
          Every business leaks revenue through one missing system. Four questions will
          tell you where yours is — and what to build first.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {auditPathList.map((pathConfig) => {
          const isSelected = selectedPath === pathConfig.path;

          return (
            <button
              key={pathConfig.path}
              type="button"
              onClick={() => setSelectedPath(pathConfig.path)}
              className={cn(
                "rounded-card border p-6 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                isSelected
                  ? "border-primary bg-primary/10 shadow-glow"
                  : "border-border bg-surface hover:border-border-glow hover:bg-surface-high",
              )}
            >
              <span className="text-3xl" aria-hidden="true">
                {pathConfig.emoji}
              </span>
              <p className="mt-4 text-lg font-semibold leading-snug text-text-primary">
                {pathConfig.triggerText}
              </p>
            </button>
          );
        })}
      </div>

      <p className="text-small text-center text-text-dim">Not sure? Pick the one that stings the most.</p>

      <div className="flex justify-center">
        <Button
          type="button"
          size="full"
          variant="glow"
          disabled={!selectedPath}
          onClick={() => selectedPath && onSelect(selectedPath)}
          className={cn(!selectedPath && "pointer-events-none opacity-40 shadow-none")}
        >
          Start the Audit →
        </Button>
      </div>
    </div>
  );
}
"use client";

import { Button } from "@cvt-learn/ui/components/button";
import { cn } from "@cvt-learn/ui/lib/utils";

import type { AuditQuestion as AuditQuestionData } from "@/lib/audit/types";

type AuditQuestionProps = {
  question: AuditQuestionData;
  questionNumber: number;
  totalQuestions: number;
  selectedOption: number | null;
  onSelect: (value: number) => void;
  onNext: () => void;
  onBack: () => void;
};

export function AuditQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedOption,
  onSelect,
  onNext,
  onBack,
}: AuditQuestionProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-label mb-4">
          Question {questionNumber} of {totalQuestions}
        </p>
        <h2 className="text-h2 mx-auto max-w-3xl text-text-primary">{question.text}</h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedOption === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
              className={cn(
                "w-full rounded-card border px-5 py-4 text-left text-base leading-7 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                isSelected
                  ? "border-primary bg-primary/10 text-text-primary"
                  : "border-border bg-surface text-text-muted hover:border-border-glow hover:text-text-primary",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <Button type="button" variant="ghost" onClick={onBack}>
          ← Back
        </Button>
        <Button
          type="button"
          variant="glow"
          onClick={onNext}
          disabled={selectedOption === null}
          className={cn(selectedOption === null && "pointer-events-none opacity-40 shadow-none")}
        >
          Next →
        </Button>
      </div>
    </div>
  );
}
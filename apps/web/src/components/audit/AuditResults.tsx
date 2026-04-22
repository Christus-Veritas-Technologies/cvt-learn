"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@cvt-learn/ui/components/button";
import { Input } from "@cvt-learn/ui/components/input";
import { cn } from "@cvt-learn/ui/lib/utils";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useAuditSubmit } from "@/hooks/useAuditSubmit";
import type { AuditResult } from "@/lib/audit/types";
import { bookingUrl } from "@/lib/site";

const emailSchema = z.object({
  email: z.string().email("Enter a valid email address."),
});

type EmailFormValues = z.infer<typeof emailSchema>;

type AuditResultsProps = {
  result: AuditResult;
  onBack: () => void;
  onRestart: () => void;
};

export function AuditResults({ result, onBack, onRestart }: AuditResultsProps) {
  const [submitted, setSubmitted] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const { mutateAsync, isPending } = useAuditSubmit();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = handleSubmit(async ({ email }) => {
    try {
      setSubmitError(null);
      await mutateAsync({
        email,
        courseSlug: result.courseSlug,
        scoreBand: result.scoreBand,
      });
      setSubmitted(true);
      reset();
    } catch {
      setSubmitError("Couldn't send the report right now. Please try again.");
    }
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-label mb-4">Diagnosis complete</p>
        <h1 className="text-h1 text-text-primary">{result.headline}</h1>
      </div>

      <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card md:p-8">
        <p className="text-body text-lg leading-8">{result.diagnosis}</p>
      </div>

      <div className="rounded-[2rem] border border-primary/25 bg-primary/5 p-6 md:p-8">
        <p className="text-label mb-3 text-primary">The investment</p>
        <p className="text-body text-lg leading-8">{result.investmentReframe}</p>
      </div>

      <div className="rounded-[2rem] border border-border bg-surface-high p-6 text-center shadow-card md:p-8">
        <p className="text-label mb-3">Recommended cohort</p>
        <h2 className="text-h3 text-text-primary">{result.courseName}</h2>
        <p className="text-small mt-3">${result.coursePrice.toLocaleString()} / 8 live sessions / 4 weeks</p>
        <div className="mt-6 flex justify-center">
          <a href={bookingUrl} className={buttonVariants({ variant: "glow", size: "full" })}>
            Reserve My Seat — {result.courseName} →
          </a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <span className="text-small text-text-dim">or</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card md:p-8">
        <p className="text-body text-center">Send this report to your inbox and we'll include what to build first.</p>
        {submitted ? (
          <p className="mt-5 text-center text-sm font-medium text-success">Report sent. Check your inbox.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                placeholder="your@email.com"
                aria-invalid={errors.email ? true : undefined}
                {...register("email")}
              />
              <Button type="submit" variant="outline" disabled={isPending} className="sm:min-w-36">
                {isPending ? "Sending..." : "Send Report"}
              </Button>
            </div>
            {errors.email ? <p className="text-sm text-danger">{errors.email.message}</p> : null}
            {submitError ? <p className="text-sm text-danger">{submitError}</p> : null}
          </form>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Button type="button" variant="ghost" onClick={onBack}>
          ← Back to last answer
        </Button>
        <button
          type="button"
          onClick={onRestart}
          className={cn(
            buttonVariants({ variant: "ghost", size: "default" }),
            "text-text-dim hover:text-text-primary",
          )}
        >
          Start over with a different path →
        </button>
      </div>
    </div>
  );
}
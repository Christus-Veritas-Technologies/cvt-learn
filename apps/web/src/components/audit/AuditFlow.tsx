"use client";

import * as React from "react";

import { auditPaths } from "@/lib/audit/questions";
import { computeResult } from "@/lib/audit/results";
import type { AuditPath, AuditStep } from "@/lib/audit/types";

import { AuditProgress } from "./AuditProgress";
import { AuditQuestion } from "./AuditQuestion";
import { AuditResults } from "./AuditResults";
import { AuditSelectPath } from "./AuditSelectPath";

const QUESTION_STEPS: Extract<AuditStep, "q0" | "q1" | "q2" | "q3">[] = ["q0", "q1", "q2", "q3"];

export function AuditFlow() {
  const [step, setStep] = React.useState<AuditStep>("select");
  const [selectedPath, setSelectedPath] = React.useState<AuditPath | null>(null);
  const [answers, setAnswers] = React.useState<number[]>([]);

  const questionIndex = QUESTION_STEPS.includes(step as Extract<AuditStep, "q0" | "q1" | "q2" | "q3">)
    ? QUESTION_STEPS.indexOf(step as Extract<AuditStep, "q0" | "q1" | "q2" | "q3">)
    : -1;

  const currentQuestion = selectedPath && questionIndex >= 0 ? auditPaths[selectedPath].questions[questionIndex] : null;
  const selectedOption = questionIndex >= 0 ? (answers[questionIndex] ?? null) : null;
  const progress = step === "select" ? 0 : step === "results" ? 100 : ((questionIndex + 1) / QUESTION_STEPS.length) * 100;
  const result = step === "results" && selectedPath ? computeResult(selectedPath, answers) : null;

  const handleSelectPath = (path: AuditPath) => {
    setSelectedPath(path);
    setAnswers([]);
    setStep("q0");
  };

  const handleSelectOption = (value: number) => {
    if (questionIndex < 0) {
      return;
    }

    setAnswers((current) => {
      const next = current.slice(0, Math.max(current.length, questionIndex + 1));
      next[questionIndex] = value;
      return next;
    });
  };

  const handleNext = () => {
    if (selectedOption === null || questionIndex < 0) {
      return;
    }

    if (questionIndex === QUESTION_STEPS.length - 1) {
      setStep("results");
      return;
    }

    setStep(QUESTION_STEPS[questionIndex + 1]);
  };

  const handleBack = () => {
    if (step === "select") {
      return;
    }

    if (step === "results") {
      setStep("q3");
      return;
    }

    if (questionIndex === 0) {
      setSelectedPath(null);
      setAnswers([]);
      setStep("select");
      return;
    }

    if (questionIndex > 0) {
      setStep(QUESTION_STEPS[questionIndex - 1]);
    }
  };

  const handleRestart = () => {
    setSelectedPath(null);
    setAnswers([]);
    setStep("select");
  };

  return (
    <div className="container-shell">
      <div className="mx-auto max-w-3xl">
        {step !== "select" ? <AuditProgress progress={progress} /> : null}

        {step === "select" ? <AuditSelectPath onSelect={handleSelectPath} /> : null}

        {currentQuestion ? (
          <AuditQuestion
            question={currentQuestion}
            questionNumber={questionIndex + 1}
            totalQuestions={QUESTION_STEPS.length}
            selectedOption={selectedOption}
            onSelect={handleSelectOption}
            onNext={handleNext}
            onBack={handleBack}
          />
        ) : null}

        {result ? <AuditResults result={result} onBack={handleBack} onRestart={handleRestart} /> : null}
      </div>
    </div>
  );
}
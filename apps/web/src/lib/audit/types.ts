export type AuditPath = "automation" | "seo" | "ads" | "content";

export type AuditStep = "select" | "q0" | "q1" | "q2" | "q3" | "results";

export type AuditScoreBand = "low" | "medium" | "high";

export type AuditOption = {
  value: number;
  label: string;
};

export type AuditQuestion = {
  id: string;
  text: string;
  options: AuditOption[];
};

export type AuditPathConfig = {
  path: AuditPath;
  triggerText: string;
  emoji: string;
  questions: AuditQuestion[];
};

export type AuditState = {
  step: AuditStep;
  selectedPath: AuditPath | null;
  answers: number[];
  email: string | null;
};

export type AuditResult = {
  headline: string;
  scoreBand: AuditScoreBand;
  diagnosis: string;
  investmentReframe: string;
  courseSlug: string;
  courseName: string;
  coursePrice: number;
};
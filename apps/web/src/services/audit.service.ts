import { api } from "@/lib/api";
import type { AuditScoreBand } from "@/lib/audit/types";

export type AuditSubmitPayload = {
  email: string;
  courseSlug: string;
  scoreBand: AuditScoreBand;
};

export const auditService = {
  submit: (payload: AuditSubmitPayload) =>
    api.post<{ data: { received: boolean } }>("/audit/submit", payload).then((response) => response.data.data),
};
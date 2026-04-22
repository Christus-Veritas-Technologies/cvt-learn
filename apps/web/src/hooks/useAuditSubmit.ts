import { useMutation } from "@tanstack/react-query";

import { auditService } from "@/services/audit.service";

export function useAuditSubmit() {
  return useMutation({
    mutationFn: auditService.submit,
  });
}
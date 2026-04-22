import type { Metadata } from "next";

import { AuditFlow } from "@/components/audit/AuditFlow";

export const metadata: Metadata = {
  title: "Business Systems Audit",
  description:
    "Answer 4 questions and find the system gap costing your business the most right now.",
};

export default function AuditPage() {
  return (
    <section className="section-space-lg">
      <AuditFlow />
    </section>
  );
}
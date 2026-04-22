import { buttonVariants } from "@cvt-learn/ui/components/button";

type AuditCTAProps = {
  title?: string;
  body?: string;
  buttonLabel?: string;
};

export function AuditCTA({
  title = "Not sure where to start?",
  body = "Answer 4 questions about your business. We'll show you exactly which system is costing you the most — and what to build first.",
  buttonLabel = "Audit My Business — It's Free",
}: AuditCTAProps) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="rounded-[2rem] border border-primary/20 bg-[linear-gradient(145deg,rgba(15,23,42,0.98),rgba(10,10,10,0.98))] px-6 py-12 text-center shadow-card md:px-12 md:py-16">
          <h2 className="text-h2 text-text-primary">{title}</h2>
          <p className="text-body mx-auto mt-4 max-w-2xl">{body}</p>
          <div className="mt-8">
            <a href="/audit" className={buttonVariants({ variant: "glow", size: "full" })}>
              {buttonLabel}
            </a>
          </div>
          <p className="text-small mt-4 text-text-dim">No technical knowledge required. Takes 3 minutes.</p>
        </div>
      </div>
    </section>
  );
}
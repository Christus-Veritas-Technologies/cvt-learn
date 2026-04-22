import { cn } from "@cvt-learn/ui/lib/utils";

import { comparisonRows } from "@/lib/site";

export function TwoFuturesTable() {
  return (
    <section className="section-space">
      <div className="container-shell space-y-8">
        <div className="max-w-3xl">
          <p className="text-label mb-4">The two futures</p>
          <h2 className="text-h2 text-text-primary">One type of business will own the next decade.</h2>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-border">
          <div className="grid border-b border-border bg-surface-high px-6 py-5 md:grid-cols-2">
            <div className="text-lg font-semibold text-text-primary">Building with systems</div>
            <div className="mt-3 text-lg font-semibold text-text-muted md:mt-0">Still using tools</div>
          </div>
          {comparisonRows.map((row, index) => (
            <div
              key={row.systems}
              className={cn(
                "grid gap-4 px-6 py-5 md:grid-cols-2",
                index % 2 === 0 ? "bg-surface" : "bg-surface-high/70",
              )}
            >
              <p className="font-medium text-text-primary">{row.systems}</p>
              <p className="text-text-muted">{row.tools}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl space-y-5">
          <p className="text-body">
            The gap between these two businesses is not budget. It's not technical skill.
            It's whether someone showed them how to build.
          </p>
          <a href="/audit" className="inline-flex text-sm font-medium text-primary transition-colors hover:text-primary-hover">
            Find out which side your business is on — Free
          </a>
        </div>
      </div>
    </section>
  );
}
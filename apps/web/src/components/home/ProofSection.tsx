import { proofCards } from "@/lib/site";

export function ProofSection() {
  return (
    <section className="section-space">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl">
          <p className="text-label mb-4">Proof</p>
          <h2 className="text-h2 text-text-primary">Built by practitioners. Not academics.</h2>
          <p className="text-body mt-4">
            CVT has built automation systems, ad campaigns, and digital infrastructure for
            real businesses. CVT Learn is how we teach what we've already built.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {proofCards.map((card) => (
            <div key={card.result} className="surface-panel p-6">
              <p className="text-label text-primary">{card.label}</p>
              <h3 className="mt-4 text-xl font-semibold text-text-primary">{card.result}</h3>
              <p className="text-small mt-3">{card.detail}</p>
              <div className="mt-6 rounded-card border border-border bg-surface-high p-4">
                <div className="h-24 rounded-card bg-[linear-gradient(135deg,rgba(59,130,246,0.16),rgba(139,92,246,0.1))] p-4">
                  <div className="h-2 w-16 rounded-full bg-primary/60" />
                  <div className="mt-4 h-2 w-28 rounded-full bg-white/15" />
                  <div className="mt-3 h-2 w-20 rounded-full bg-white/15" />
                  <div className="mt-6 grid grid-cols-3 gap-2">
                    <div className="h-10 rounded-xl bg-black/20" />
                    <div className="h-10 rounded-xl bg-black/20" />
                    <div className="h-10 rounded-xl bg-black/20" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
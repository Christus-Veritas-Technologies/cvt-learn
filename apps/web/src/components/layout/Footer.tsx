import { footerGroups } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/95">
      <div className="container-shell section-space grid gap-12 lg:grid-cols-[1.2fr_repeat(2,1fr)]">
        <div className="max-w-md space-y-4">
          <p className="text-xl font-semibold text-text-primary">CVT Learn</p>
          <p className="text-body">
            Built by people who deploy automation, ad systems, search growth, and
            content engines in real businesses.
          </p>
          <p className="text-small">Christus Veritas Technologies</p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title} className="space-y-4">
            <p className="text-label text-text-primary">{group.title}</p>
            <div className="space-y-3">
              {group.links.map((link) => {
                return (
                  <a key={link.label} href={link.href}>
                    <span className="text-sm text-text-muted transition-colors hover:text-text-primary">
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="container-shell border-t border-border py-6 text-sm text-text-dim">
        Copyright {new Date().getFullYear()} CVT Learn. All rights reserved.
      </div>
    </footer>
  );
}
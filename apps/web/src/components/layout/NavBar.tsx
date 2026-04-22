import { buttonVariants } from "@cvt-learn/ui/components/button";
import { cn } from "@cvt-learn/ui/lib/utils";

import { bookingUrl, navLinks } from "@/lib/site";

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container-shell py-4">
        <div className="flex items-center justify-between gap-6">
          <a href="/" className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-text-primary">CVT Learn</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-text-dim">
              Systems, not shortcuts
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/courses" className={buttonVariants({ variant: "outline", size: "sm" })}>
              See Courses
            </a>
            <a href="/audit" className={buttonVariants({ variant: "glow", size: "sm" })}>
              Audit My Business
            </a>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0")}
            >
              {link.label}
            </a>
          ))}
          <a href={bookingUrl} className={cn(buttonVariants({ variant: "glow", size: "sm" }), "shrink-0")}>
            Reserve My Seat
          </a>
        </div>
      </div>
    </header>
  );
}
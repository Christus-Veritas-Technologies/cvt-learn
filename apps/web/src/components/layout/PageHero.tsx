type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="section-space-lg">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? <p className="text-label mb-4">{eyebrow}</p> : null}
          <h1 className="text-h1 text-text-primary">{title}</h1>
          <p className="text-body mx-auto mt-5 max-w-2xl">{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
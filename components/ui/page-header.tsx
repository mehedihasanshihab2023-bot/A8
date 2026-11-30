import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line bg-surface/30",
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-10 h-px w-72 bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="container-shell relative py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="section-title mt-4 max-w-4xl">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

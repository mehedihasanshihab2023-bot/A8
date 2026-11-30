import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  items?: string[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
  footnote,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  updated: string;
  sections: LegalSection[];
  footnote?: string;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="chip">
            <FileText className="size-3 text-brand" />
            Last updated {updated}
          </span>
          <span className="chip">
            <ShieldCheck className="size-3 text-brand" />
            Written in plain language
          </span>
        </div>
      </PageHeader>

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
              On this page
            </p>
            <nav className="mt-4 space-y-1" aria-label="Sections">
              {sections.map((section) => (
                <a
                  key={section.title}
                  href={`#${slugify(section.title)}`}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface-2 hover:text-brand"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
              <p className="text-sm font-extrabold">Questions about this page?</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Write to{" "}
                <a
                  href="mailto:support@studiospace.com"
                  className="font-bold text-brand hover:underline"
                >
                  support@studiospace.com
                </a>{" "}
                and a human will reply.
              </p>
              <Link
                href="/how-it-works"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:underline"
              >
                Read how booking works
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </aside>

          <div className="space-y-10">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={slugify(section.title)}
                className="scroll-mt-28"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl leading-none text-brand/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-3xl leading-tight">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-3 border-l border-line pl-5 sm:pl-6">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.items && (
                    <ul className="space-y-2 pt-1">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {footnote && (
              <p className="rounded-2xl border border-line bg-surface/60 p-5 text-xs leading-relaxed text-muted">
                {footnote}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { Aperture, Quote } from "lucide-react";

export function AuthShell({
  image,
  alt,
  kicker,
  quote,
  author,
  children,
}: {
  image: string;
  alt: string;
  kicker: string;
  quote: string;
  author: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden overflow-hidden bg-black lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,154,31,0.16),transparent_55%)]" />

        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-white/70 backdrop-blur-md transition hover:border-brand/50 hover:text-white"
          >
            <Aperture className="size-3.5 text-brand" />
            StudioSpace marketplace
          </Link>

          <div className="max-w-lg">
            <p className="eyebrow text-brand">{kicker}</p>
            <Quote className="mt-6 size-8 text-brand/50" />
            <blockquote className="mt-3 font-display text-4xl leading-[1.08] text-white xl:text-[3.2rem]">
              {quote}
            </blockquote>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
              {author}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {[
              ["10+", "Curated spaces"],
              ["4.7", "Host rating"],
              ["24/7", "Creator support"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-white">{value}</p>
                <p className="mt-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-white/45">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-12">
        <div className="w-full max-w-[27rem]">{children}</div>
      </div>
    </section>
  );
}

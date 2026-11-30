import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  Compass,
  Home,
  MapPin,
  Mic2,
  Music4,
  Palette,
  Search,
  Sparkles,
} from "lucide-react";

const links = [
  {
    label: "Photo studios",
    href: "/studios?category=Photo%20Studio",
    icon: Camera,
  },
  {
    label: "Sound stages",
    href: "/studios?category=Film%20Stage",
    icon: Clapperboard,
  },
  {
    label: "Podcast rooms",
    href: "/studios?category=Podcast%20Lounge",
    icon: Mic2,
  },
  {
    label: "Music suites",
    href: "/studios?category=Music%20Suite",
    icon: Music4,
  },
  {
    label: "Art workshops",
    href: "/studios?category=Workshop",
    icon: Palette,
  },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 size-72 rounded-full border border-brand/15" />
      <div className="pointer-events-none absolute -left-24 bottom-10 size-72 rounded-full border border-line" />

      <div className="container-shell relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center py-16 text-center">
        <p className="eyebrow justify-center">
          <Sparkles className="size-3" />
          Scene not found
        </p>

        <div className="relative mt-6">
          <span className="block font-display text-[8rem] leading-none tracking-tighter text-brand/20 sm:text-[12rem]">
            404
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full border border-brand/30 bg-background/80 text-brand shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:size-24">
              <Compass className="size-9" strokeWidth={1.3} />
            </span>
          </span>
        </div>

        <h1 className="section-title mt-4 max-w-2xl">
          This room isn&apos;t on the{" "}
          <span className="text-brand">call sheet</span>.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          The page you were looking for has moved, wrapped, or never existed. The
          catalogue is still open — pick a door below and we&apos;ll get you back
          on set.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary btn-lg">
            <Home className="size-4" />
            Back home
          </Link>
          <Link href="/studios" className="btn btn-outline btn-lg">
            <Search className="size-4" />
            Explore studios
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 w-full max-w-2xl">
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
            Jump into a discipline
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="chip py-2 text-xs transition hover:border-brand hover:text-brand"
              >
                <link.icon className="size-3.5 text-brand" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.68rem] font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-brand" />
            10 studios across Dhaka
          </span>
          <Link href="/how-it-works" className="transition hover:text-brand">
            How booking works
          </Link>
          <Link href="/about" className="transition hover:text-brand">
            About StudioSpace
          </Link>
        </div>
      </div>
    </section>
  );
}

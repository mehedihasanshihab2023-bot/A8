import {
  CalendarCheck2,
  Camera,
  Clock3,
  Compass,
  Headphones,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover spaces",
    description:
      "Filter by discipline, location, capacity and hourly rate. Compare real photos, amenities and honest reviews.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Select shoot hours",
    description:
      "Check live availability for your date and pick the exact window your call sheet needs — no guesswork.",
    icon: Clock3,
  },
  {
    number: "03",
    title: "Book instantly",
    description:
      "Send a request with your crew size and notes. The host confirms, and your slot is locked in the calendar.",
    icon: CalendarCheck2,
  },
  {
    number: "04",
    title: "Create & produce",
    description:
      "Show up, load in and make the thing. Your booking history and invoice live in one clean dashboard.",
    icon: Camera,
  },
];

const assurances = [
  {
    icon: ShieldCheck,
    title: "Liability protection",
    description:
      "Every confirmed booking is covered by platform-level liability protection, so both sides can focus on the work.",
  },
  {
    icon: Sparkles,
    title: "Verified profiles",
    description:
      "Hosts and creators sign in with real accounts. Ratings, booking history and reviews keep the marketplace honest.",
  },
  {
    icon: Wrench,
    title: "Equipment safety",
    description:
      "Listings document rigging, power and load-in access. Damage deposits are held securely and released after wrap.",
  },
  {
    icon: Headphones,
    title: "24/7 creator support",
    description:
      "A real human is on call for lockouts, last-minute changes and anything that threatens your shoot day.",
  },
];

export function HowBookingWorks() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface/40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-brand/5 blur-3xl" />
      <div className="container-shell section-pad relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">From idea to call time</p>
          <h2 className="section-title mt-4">
            Four steps. <span className="text-brand">Zero friction.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            StudioSpace handles the boring parts — availability, deposits and
            confirmations — so your only job is to make something worth watching.
          </p>
        </div>

        <div className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent lg:block" />
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative flex flex-col rounded-2xl border border-line bg-background/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-background"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl leading-none text-brand/25 transition group-hover:text-brand/50">
                  {step.number}
                </span>
                <span className="grid size-11 place-items-center rounded-full border border-line bg-surface text-brand">
                  <step.icon className="size-5" strokeWidth={1.6} />
                </span>
              </div>
              <h3 className="mt-7 font-display text-[1.55rem] leading-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HostGuarantee() {
  return (
    <section className="section-pad">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The StudioSpace promise</p>
          <h2 className="section-title mt-4 max-w-xl">
            Protected on set.{" "}
            <span className="text-brand">Supported off it.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            A marketplace only works when both sides feel safe. Our host guarantee
            and creator support programme sit underneath every booking.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {assurances.map((item) => (
              <div key={item.title} className="flex gap-3.5">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                  <item.icon className="size-[18px]" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-line bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=85"
              alt="A film crew collaborating on a studio set"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Booking protected
                </span>
                <span className="text-xs font-semibold text-white/70">
                  Liability cover included
                </span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 hidden w-52 rounded-2xl border border-line bg-surface p-4 shadow-xl sm:block lg:-left-8">
            <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-muted">
              Average host rating
            </p>
            <p className="mt-1 font-display text-4xl leading-none">4.7</p>
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className="text-xs text-amber-500">
                  ★
                </span>
              ))}
              <span className="ml-1 text-[0.65rem] text-muted">from real shoots</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

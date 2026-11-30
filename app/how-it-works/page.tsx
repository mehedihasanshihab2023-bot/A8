import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck2,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock3,
  Compass,
  FileText,
  HeartHandshake,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { MediaImage } from "@/components/ui/media-image";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { serverRequestSafe } from "@/lib/api";
import type { PlatformStats } from "@/types";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How StudioSpace works for creators and hosts — discover a space, check live availability, request your hours, confirm the booking and get back to the work.",
};

export const revalidate = 300;

const creatorSteps = [
  {
    number: "01",
    icon: Compass,
    title: "Find the room that fits the brief",
    description:
      "Search by discipline, neighbourhood, capacity and hourly rate. Every listing shows real photos, amenities and reviews from real accounts — so you know what you are walking into.",
    details: [
      "Filter photo studios, stages, podcast rooms, music suites and workshops",
      "Compare ratings, capacity and price without opening ten tabs",
      "Save favourites to your wishlist and come back when the call sheet is locked",
    ],
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Check the date before you commit",
    description:
      "Open the studio's calendar and pick the exact window your production needs. Live availability blocks out hours that are already booked, so two crews never land on the same slot.",
    details: [
      "Choose a date, start time and end time in one panel",
      "See booked slots update in real time for that day",
      "Know your subtotal, service fee and security deposit before you send anything",
    ],
  },
  {
    number: "03",
    icon: CalendarCheck2,
    title: "Send the request. Get the yes.",
    description:
      "Tell the host who is coming and what you are shooting. Your request lands in their dashboard with everything they need to decide. When they confirm, the slot is locked to your account.",
    details: [
      "Add crew size and a short production note",
      "Track Pending, Confirmed, Completed and Cancelled statuses in My Bookings",
      "Message-free by design: the booking record is the source of truth",
    ],
  },
  {
    number: "04",
    icon: Camera,
    title: "Shoot, wrap and keep the paperwork",
    description:
      "Show up, load in and make the thing. After the shoot your booking is marked complete, and a clean PDF invoice is ready to download for your producer, client or accounts team.",
    details: [
      "Booking codes make check-in and internal admin simple",
      "Download a PDF invoice with studio, date, hours and totals",
      "Leave a rating so the next crew knows what to expect",
    ],
  },
];

const hostSteps = [
  {
    number: "01",
    icon: Building2,
    title: "Publish the space you already have",
    description:
      "Add the room, upload photos, set an hourly rate and deposit, and list the amenities and house rules that matter. Your listing goes live in the marketplace immediately.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Review requests with context",
    description:
      "Every request includes the date, hours, crew size and a note. You see exactly what the shoot needs before you confirm — no cold DMs, no missing details.",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Confirm the bookings that fit",
    description:
      "Accept the work that suits your calendar and decline the rest. Confirmed bookings appear in your host dashboard with a clean record of the day.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Keep control of your calendar",
    description:
      "Update pricing, photos and availability whenever you need. Edit or remove a listing in a few clicks, and keep your booking history in one place.",
  },
];

const assurances = [
  {
    icon: BadgeCheck,
    title: "Verified accounts",
    description:
      "Hosts and creators sign in through real accounts. Names, photos and booking history stay attached to every request.",
  },
  {
    icon: Clock3,
    title: "Live availability",
    description:
      "The calendar reflects confirmed bookings for the date you select, so you are not guessing whether the room is free.",
  },
  {
    icon: FileText,
    title: "Transparent totals",
    description:
      "Hourly rate, hours, service fee and security deposit are itemised before you request — and repeated on your invoice.",
  },
  {
    icon: ShieldCheck,
    title: "Clear house rules",
    description:
      "Load-in access, capacity and equipment notes live on the listing, so both sides agree on the ground rules up front.",
  },
  {
    icon: Star,
    title: "Reviews from real shoots",
    description:
      "Ratings come from accounts that booked through the platform. Good hosts build a reputation; good crews do too.",
  },
  {
    icon: HeartHandshake,
    title: "A human on the other end",
    description:
      "When a lockout, last-minute change or access issue threatens the day, there is a real support path — not a black hole.",
  },
];

const faqs = [
  {
    question: "Do I need an account to book a studio?",
    answer:
      "You can browse the full catalogue without an account. To request a booking, save a wishlist or list your own space, you need a free StudioSpace account. Sign up takes less than a minute and uses a secure HTTPOnly session cookie.",
  },
  {
    question: "Is my slot guaranteed as soon as I request it?",
    answer:
      "Not yet. A new request starts as Pending until the host confirms it. Once confirmed, the hours are reserved in the studio's availability calendar. You can follow every status change from My Bookings.",
  },
  {
    question: "What exactly will I pay?",
    answer:
      "Every booking shows the hourly rate multiplied by your hours, a service fee and the studio's security deposit before you send the request. The same breakdown appears on the booking record and the downloadable PDF invoice.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "Yes — open My Bookings, choose the booking and cancel it from the actions menu. The status changes to Cancelled immediately. If the shoot is already complete, the record stays in your history for your accounts.",
  },
  {
    question: "How do hosts receive booking requests?",
    answer:
      "Requests appear in the host dashboard with the studio, date, time window, crew size and production note. Hosts confirm the requests that fit their calendar and can update the booking status as the shoot progresses.",
  },
  {
    question: "Can I list more than one studio?",
    answer:
      "Yes. Add as many spaces as you manage. Each listing keeps its own photos, pricing, amenities, availability and booking history, and you can edit or delete any of them from My Listings.",
  },
  {
    question: "How are photos handled?",
    answer:
      "Upload a cover image and gallery shots directly in the studio form. Images are compressed and hosted for you, then served through the listing so your page stays fast on mobile.",
  },
];

export default async function HowItWorksPage() {
  const stats = await serverRequestSafe<PlatformStats>("/meta/stats", 300);

  const platform = stats ?? {
    studios: 10,
    bookings: 0,
    hosts: 2,
    locations: 10,
    creators: 0,
    averageRating: 4.7,
  };

  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title={
          <>
            From first search to final wrap,{" "}
            <span className="text-brand">without the friction</span>.
          </>
        }
        description="StudioSpace is a two-sided marketplace: creators find and book rooms by the hour, hosts fill the hours their space would otherwise sit dark. One calendar, one booking record, no group-chat archaeology."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/studios" className="btn btn-primary btn-lg">
            Explore studios
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/add-studio" className="btn btn-outline btn-lg">
            List your space
          </Link>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
            <CheckCircle2 className="size-4 text-brand" />
            Free to browse · No listing fee
          </span>
        </div>
      </PageHeader>

      {/* Quick numbers */}
      <section className="border-b border-line bg-surface/35">
        <div className="container-shell grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {[
            { value: `${platform.studios}+`, label: "Curated spaces" },
            { value: platform.locations, label: "Neighbourhoods" },
            { value: platform.averageRating.toFixed(1), label: "Average rating" },
            { value: `${platform.hosts}+`, label: "Verified hosts" },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`py-6 ${index % 2 === 0 ? "pr-4" : "pl-4"} ${
                index > 1 ? "border-t border-line sm:border-t-0" : ""
              }`}
            >
              <p className="font-display text-3xl leading-none">{item.value}</p>
              <p className="mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Two sides */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Pick your side"
            title={
              <>
                The same marketplace,{" "}
                <span className="text-brand">two very different jobs</span>.
              </>
            }
            description="Whether you are looking for a cyc wall or filling a quiet Tuesday, the flow is built around the decisions you actually have to make."
          />

          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/10 blur-2xl" />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-2xl border border-brand/25 bg-brand/10 text-brand">
                  <Camera className="size-5" strokeWidth={1.7} />
                </span>
                <p className="eyebrow mt-6">For creators</p>
                <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                  Find it, book it, shoot it.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Real availability and itemised pricing mean you can plan a
                  shoot day without calling three people to ask if the room is
                  free.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Filter by discipline, rating, capacity and price",
                    "See booked slots before you choose your hours",
                    "Track every request and download an invoice after wrap",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span className="text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/studios"
                  className="btn btn-primary mt-7"
                >
                  Browse the marketplace
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/10 blur-2xl" />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-2xl border border-brand/25 bg-brand/10 text-brand">
                  <Building2 className="size-5" strokeWidth={1.7} />
                </span>
                <p className="eyebrow mt-6">For hosts</p>
                <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                  Fill the hours between shoots.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Turn a quiet room into a booking. You set the rate, the rules
                  and the calendar — and decide which requests deserve a yes.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Publish a listing with photos, amenities and house rules",
                    "Review requests with crew size and production notes",
                    "Edit pricing and availability whenever you need",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span className="text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/add-studio" className="btn btn-outline mt-7">
                  List your space
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creator journey */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-shell section-pad">
          <SectionHeading
            eyebrow="The creator journey"
            title={
              <>
                Four steps from{" "}
                <span className="text-brand">&ldquo;is it free?&rdquo;</span> to
                call time.
              </>
            }
            description="No inquiry forms that disappear into an inbox. Each step leaves a record you can act on."
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="relative">
              <div className="pointer-events-none absolute bottom-8 left-[1.45rem] top-8 hidden w-px bg-gradient-to-b from-brand/50 via-line-strong to-transparent sm:block" />
              <div className="space-y-5">
                {creatorSteps.map((step) => (
                  <article
                    key={step.number}
                    className="relative rounded-2xl border border-line bg-background/70 p-5 sm:pl-[5.5rem]"
                  >
                    <span className="absolute left-5 top-5 hidden size-12 place-items-center rounded-full border border-brand/30 bg-brand/10 text-brand sm:grid">
                      <step.icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <div className="flex items-center gap-3 sm:hidden">
                      <span className="grid size-10 place-items-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                        <step.icon className="size-4" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-2xl leading-none text-brand/60">
                        {step.number}
                      </span>
                    </div>
                    <div className="sm:flex sm:items-start sm:justify-between sm:gap-4">
                      <h3 className="mt-3 font-display text-[1.6rem] leading-tight sm:mt-0">
                        {step.title}
                      </h3>
                      <span className="hidden font-display text-4xl leading-none text-brand/25 sm:block">
                        {step.number}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {step.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted"
                        >
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface">
                <MediaImage
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85"
                  alt="A warmly lit music studio with guitars on the wall and a mixing desk"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Live availability
                  </span>
                  <p className="mt-3 max-w-xs font-display text-2xl leading-tight text-white">
                    Know the room is free before you build the call sheet.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
                  Every booking includes
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    "Itemised hourly rate, service fee and deposit",
                    "A booking code you can share with your crew",
                    "Status history from Pending to Completed",
                    "A downloadable PDF invoice after the shoot",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                      <span className="text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Host journey */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="The host journey"
            title={
              <>
                Your space, your rate,{" "}
                <span className="text-brand">your call</span>.
              </>
            }
            description="Hosting should not require a spreadsheet or a social media following. Publish once, then manage the requests that come in."
            action={{ label: "Start a listing", href: "/add-studio" }}
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hostSteps.map((step) => (
              <article
                key={step.number}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl leading-none text-brand/25 transition group-hover:text-brand/50">
                    {step.number}
                  </span>
                  <span className="grid size-11 place-items-center rounded-full border border-line bg-surface-2 text-brand">
                    <step.icon className="size-5" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-7 font-display text-[1.55rem] leading-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Assurances */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-shell section-pad">
          <SectionHeading
            eyebrow="Built into the flow"
            title={
              <>
                The details that keep{" "}
                <span className="text-brand">both sides covered</span>.
              </>
            }
            description="None of these are add-ons. They are part of how every listing and booking works."
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assurances.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-background/70 p-5"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                  <item.icon className="size-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 text-sm font-extrabold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Good questions</p>
            <h2 className="section-title mt-4">
              The things people ask{" "}
              <span className="text-brand">before the first booking</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Still unsure about something? Start with a studio and the booking
              panel will show exactly what the day costs before you commit.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/studios" className="btn btn-primary">
                Explore studios
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/about" className="btn btn-outline">
                About StudioSpace
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-line bg-surface p-5 open:border-brand/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-muted transition group-open:rotate-45 group-open:border-brand/40 group-open:text-brand">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-4">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl border border-brand/25 bg-gradient-to-br from-surface via-surface to-brand/10 px-6 py-12 sm:px-10 md:py-16">
            <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border border-brand/20" />
            <div className="pointer-events-none absolute -right-4 top-0 size-40 rounded-full border border-brand/15" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Ready when you are</p>
                <h2 className="section-title mt-4">
                  Your next room is{" "}
                  <span className="text-brand">one search away</span>.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  Browse ten curated spaces across Dhaka, check live availability
                  and send your first request in minutes.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/studios" className="btn btn-primary btn-lg">
                  Find a studio
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="/register" className="btn btn-outline btn-lg">
                  Create an account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

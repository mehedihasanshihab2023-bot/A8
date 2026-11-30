import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  MapPin,
  Quote,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { MediaImage } from "@/components/ui/media-image";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { serverRequestSafe } from "@/lib/api";
import { categoryLabels } from "@/lib/utils";
import type { Category, PlatformStats } from "@/types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "StudioSpace is an independent marketplace connecting Dhaka's creative studios with the filmmakers, photographers, podcasters and musicians who need them by the hour.",
};

export const revalidate = 300;

const values = [
  {
    icon: Compass,
    title: "The work comes first",
    description:
      "Every decision starts with the shoot day. If a feature adds a step without removing a bigger one, it does not ship.",
  },
  {
    icon: BadgeCheck,
    title: "Transparency by default",
    description:
      "Rates, deposits, hours and house rules are on the listing — not buried in a DM. The number you see is the number you plan around.",
  },
  {
    icon: MapPin,
    title: "Local rooms, real people",
    description:
      "The spaces are independent studios run by working hosts, not faceless venues. We build for the neighbourhoods we actually shoot in.",
  },
  {
    icon: HeartHandshake,
    title: "Hospitality is a feature",
    description:
      "Load-in access, a host who replies and a record of what was agreed matter as much as a cyc wall. We treat them as product, not paperwork.",
  },
];

const curation = [
  "Real photos of the actual room, not a render or a stock interior",
  "Honest capacity, access notes and load-in details",
  "A clear hourly rate and security deposit",
  "House rules that protect the space and the crew",
  "A host who responds and keeps their calendar current",
];

const categoriesFallback: Category[] = [
  { name: "Photo Studio", label: "Photo Studios", icon: "camera", blurb: "", count: 0 },
  { name: "Film Stage", label: "Sound Stages", icon: "clapperboard", blurb: "", count: 0 },
  { name: "Podcast Lounge", label: "Podcast Rooms", icon: "mic", blurb: "", count: 0 },
  { name: "Music Suite", label: "Music Suites", icon: "music", blurb: "", count: 0 },
  { name: "Workshop", label: "Art Workshops", icon: "palette", blurb: "", count: 0 },
];

export default async function AboutPage() {
  const [stats, categories] = await Promise.all([
    serverRequestSafe<PlatformStats>("/meta/stats", 300),
    serverRequestSafe<Category[]>("/meta/categories", 300),
  ]);

  const platform = stats ?? {
    studios: 10,
    bookings: 0,
    hosts: 2,
    locations: 10,
    creators: 0,
    averageRating: 4.7,
  };

  const disciplines = categories?.length ? categories : categoriesFallback;

  return (
    <>
      <PageHeader
        eyebrow="About StudioSpace"
        title={
          <>
            A marketplace built for the people who{" "}
            <span className="text-brand">make the work</span>.
          </>
        }
        description="StudioSpace connects independent creative spaces with the crews who need them — by the hour, without the middle layer. No agencies, no group chats, no guessing whether the room is free."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/studios" className="btn btn-primary btn-lg">
            Explore studios
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/add-studio" className="btn btn-outline btn-lg">
            Host your space
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Independent marketplace",
            "Dhaka, Bangladesh",
            "Five disciplines",
            "Built for creators",
          ].map((item) => (
            <span key={item} className="chip">
              <Sparkles className="size-3 text-brand" />
              {item}
            </span>
          ))}
        </div>
      </PageHeader>

      {/* Story */}
      <section className="section-pad">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface">
              <MediaImage
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85"
                alt="A warmly lit music studio with guitars on the wall and a mixing desk"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="max-w-sm font-display text-2xl leading-tight text-white">
                  &ldquo;The room was never the hard part. Finding it was.&rdquo;
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-3 hidden w-52 rounded-2xl border border-line bg-surface p-4 shadow-xl sm:block lg:-right-6">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                In the catalogue
              </p>
              <p className="mt-1 font-display text-4xl leading-none">
                {platform.studios}+
              </p>
              <p className="mt-1 text-[0.65rem] text-muted">
                spaces across {platform.locations} neighbourhoods
              </p>
            </div>

            <div className="absolute -left-3 top-6 hidden overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-xl md:block lg:-left-6">
              <div className="relative size-24 overflow-hidden rounded-xl">
                <MediaImage
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=85"
                  alt="Camera lens detail on set"
                  sizes="96px"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Why we built this</p>
            <h2 className="section-title mt-4">
              The best rooms shouldn&apos;t be{" "}
              <span className="text-brand">a secret</span>.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              <p>
                Dhaka has no shortage of brilliant creative space. What it has
                been missing is a simple way to find it. The best studios are
                often booked through a friend of a friend, a saved Instagram
                post or a phone number that has changed twice since the last
                shoot.
              </p>
              <p>
                Meanwhile, incredible rooms sit dark between productions. A
                photographer&apos;s cyc wall, a podcast booth, a stage built for
                music videos — all idle on the days they could be earning.
              </p>
              <p>
                StudioSpace puts both sides in one place: a searchable catalogue
                with real photos, live availability and itemised pricing, plus a
                booking record that survives the group chat. Creators get a
                room. Hosts get a calendar that works.
              </p>
              <p>
                We are independent, creator-owned in spirit, and deliberately
                focused on getting the details of a shoot day right before we
                get bigger.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/how-it-works" className="btn btn-primary">
                See how booking works
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/studios" className="btn btn-outline">
                Browse the rooms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-shell grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {[
            { icon: Building2, value: `${platform.studios}+`, label: "Curated spaces" },
            { icon: MapPin, value: platform.locations, label: "Neighbourhoods" },
            { icon: Users, value: `${platform.hosts}+`, label: "Verified hosts" },
            {
              icon: Star,
              value: platform.averageRating.toFixed(1),
              label: "Average host rating",
            },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 py-7 ${
                index % 2 === 0 ? "pr-4" : "pl-4 lg:pl-6"
              } ${index > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <item.icon className="hidden size-5 text-brand sm:block" strokeWidth={1.6} />
              <div>
                <p className="font-display text-3xl leading-none">{item.value}</p>
                <p className="mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What we believe"
            title={
              <>
                Small marketplace.{" "}
                <span className="text-brand">Strong opinions.</span>
              </>
            }
            description="These are the rules we use when a feature, a listing or a request is ambiguous. They keep the product honest."
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                  <value.icon className="size-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] leading-tight">
                  {value.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curation */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-shell section-pad grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">The catalogue standard</p>
            <h2 className="section-title mt-4 max-w-xl">
              A listing is a promise,{" "}
              <span className="text-brand">not a poster</span>.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              Anyone can host, but every listing is built around the same
              checklist. The goal is simple: a creator should be able to plan a
              shoot from the page without a second call.
            </p>

            <ul className="mt-7 space-y-3">
              {curation.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-brand/25 bg-brand/10 text-brand">
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  <span className="text-muted">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {disciplines.map((category) => (
                <Link
                  key={category.name}
                  href={`/studios?category=${encodeURIComponent(category.name)}`}
                  className="chip transition hover:border-brand hover:text-brand"
                >
                  {categoryLabels[category.name] ?? category.label}
                  {category.count > 0 && (
                    <span className="text-brand">{category.count}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-line bg-surface">
              <MediaImage
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85"
                alt="A bright creative studio interior with natural light"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-white/60">
                    Reviewed before launch
                  </p>
                  <p className="mt-1 font-display text-2xl text-white">
                    Real rooms. Real details.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">
                  <BadgeCheck className="size-3.5 text-brand" />
                  Catalogue standard
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="The people in the rooms"
            title={
              <>
                Hosts and crews,{" "}
                <span className="text-brand">not usernames</span>.
              </>
            }
            description="StudioSpace works because both sides show up as themselves. These are the kinds of people you will meet across the marketplace."
            align="center"
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              {
                quote:
                  "I used to juggle three calendars and a notebook to keep the stage booked. Now the request, the hours and the record live in one place — and I can say yes from my phone.",
                name: "Maya Rahman",
                role: "Host · Gulshan",
                initials: "MR",
              },
              {
                quote:
                  "The availability view is the part I did not know I needed. I can build a call sheet around real free hours instead of calling the studio and hoping.",
                name: "Araf Chowdhury",
                role: "Filmmaker & creator · Dhanmondi",
                initials: "AC",
              },
            ].map((item) => (
              <figure
                key={item.name}
                className="relative flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8"
              >
                <Quote className="size-7 text-brand/40" strokeWidth={1.5} />
                <blockquote className="mt-4 flex-1 font-display text-[1.5rem] leading-snug sm:text-[1.65rem]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full border border-brand/25 bg-brand/10 text-sm font-extrabold text-brand">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold">{item.name}</p>
                    <p className="text-xs text-muted">{item.role}</p>
                  </div>
                  <Star className="ml-auto size-4 fill-brand text-brand" />
                </figcaption>
              </figure>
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
                <p className="eyebrow">Come make something</p>
                <h2 className="section-title mt-4">
                  The next great room is{" "}
                  <span className="text-brand">already on the list</span>.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  Find a space for your next shoot, or turn the one you own into
                  a booking. Both start with the same catalogue.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/studios" className="btn btn-primary btn-lg">
                  Find a studio
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="/add-studio" className="btn btn-outline btn-lg">
                  List your space
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

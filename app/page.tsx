import Link from "next/link";
import { ArrowRight, Building2, MapPin, Star, Users } from "lucide-react";
import { HeroSlider } from "@/components/home/hero-slider";
import { CategoryGrid } from "@/components/home/category-grid";
import { HostGuarantee, HowBookingWorks } from "@/components/home/sections";
import { StudioCard } from "@/components/studio-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { EmptyState } from "@/components/ui/empty-state";
import { serverRequestSafe } from "@/lib/api";
import type { Category, PlatformStats, Studio } from "@/types";

export const revalidate = 120;

export default async function HomePage() {
  const [featured, categories, stats] = await Promise.all([
    serverRequestSafe<Studio[]>("/studios/featured", 120),
    serverRequestSafe<Category[]>("/meta/categories", 300),
    serverRequestSafe<PlatformStats>("/meta/stats", 300),
  ]);

  const studios = (featured ?? []).slice(0, 6);
  const platforms = stats ?? {
    studios: 10,
    bookings: 0,
    hosts: 2,
    locations: 10,
    creators: 0,
    averageRating: 4.7,
  };

  return (
    <>
      <HeroSlider />

      <section className="border-b border-line bg-surface/35">
        <div className="container-shell grid grid-cols-2 divide-x divide-line lg:grid-cols-4">
          {[
            {
              icon: Building2,
              value: `${platforms.studios}+`,
              label: "Curated spaces",
            },
            {
              icon: Star,
              value: platforms.averageRating.toFixed(1),
              label: "Average host rating",
            },
            {
              icon: MapPin,
              value: platforms.locations,
              label: "Neighbourhoods",
            },
            {
              icon: Users,
              value: `${platforms.hosts}+`,
              label: "Verified hosts",
            },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 py-6 ${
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

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured spaces"
            title={
              <>
                This week&apos;s most{" "}
                <span className="text-brand">bookable rooms</span>.
              </>
            }
            description="Six spaces our community is talking about — top rated, freshly listed, and ready for your next production."
            action={{ label: "Explore all studios", href: "/studios" }}
          />

          <div className="mt-9">
            {studios.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {studios.map((studio) => (
                  <StudioCard key={studio._id} studio={studio} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Building2}
                eyebrow="Spaces loading soon"
                title="The listings are taking a quick coffee break."
                description="We couldn't reach the studio catalogue right now. Refresh the page, or browse the full marketplace in a moment."
                actionLabel="Visit the marketplace"
                actionHref="/studios"
              />
            )}
          </div>
        </div>
      </section>

      <CategoryGrid categories={categories ?? []} />
      <HowBookingWorks />
      <HostGuarantee />

      <section className="pb-4">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl border border-brand/25 bg-gradient-to-br from-surface via-surface to-brand/10 px-6 py-12 sm:px-10 md:py-16">
            <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border border-brand/20" />
            <div className="pointer-events-none absolute -right-4 top-0 size-40 rounded-full border border-brand/15" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Own a space?</p>
                <h2 className="section-title mt-4">
                  Turn your studio into{" "}
                  <span className="text-brand">tomorrow&apos;s shoot</span>.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  List your cyc wall, stage or podcast room in minutes. Set your
                  rate, choose your hours and keep control of every booking.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/add-studio" className="btn btn-primary btn-lg">
                  List your space
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="/how-it-works" className="btn btn-outline btn-lg">
                  How hosting works
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

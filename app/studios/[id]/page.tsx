import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock3,
  Info,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { StudioGallery } from "@/components/studio/gallery";
import {
  BookingPanel,
  MobileBookingBar,
} from "@/components/studio/booking-panel";
import { ReviewSection } from "@/components/studio/review-section";
import { StudioCard } from "@/components/studio-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { serverRequestSafe } from "@/lib/api";
import { formatMoney, formatShortDate } from "@/lib/utils";
import type { Review, Studio } from "@/types";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const studio = await serverRequestSafe<Studio>(`/studios/${id}`, 60);
  if (!studio) return { title: "Studio not found" };

  return {
    title: studio.title,
    description: studio.overview.slice(0, 160),
    openGraph: {
      title: studio.title,
      description: studio.overview.slice(0, 160),
      images: [studio.image],
      type: "website",
    },
  };
}

export default async function StudioDetailPage({ params }: PageProps) {
  const { id } = await params;
  const studio = await serverRequestSafe<Studio>(`/studios/${id}`, 30);
  if (!studio) notFound();

  const [reviews, related] = await Promise.all([
    serverRequestSafe<Review[]>(`/studios/${id}/reviews`, 30),
    serverRequestSafe<Studio[]>(
      `/studios?category=${encodeURIComponent(studio.category)}&limit=4&sort=rating`,
      60,
    ),
  ]);

  const otherStudios = (related ?? [])
    .filter((item) => item._id !== studio._id)
    .slice(0, 3);

  return (
    <>
      <div className="border-b border-line bg-surface/25">
        <div className="container-shell py-7 md:py-9">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[0.68rem] font-semibold text-muted"
          >
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <ChevronRight className="size-3" />
            <Link href="/studios" className="transition hover:text-brand">
              Explore Studios
            </Link>
            <ChevronRight className="size-3" />
            <span className="max-w-[14rem] truncate text-foreground/80">
              {studio.title}
            </span>
          </nav>

          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-brand">
                  {studio.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-muted">
                  <MapPin className="size-3.5 text-brand" />
                  {studio.location}
                </span>
                <span className="text-[0.68rem] text-muted">·</span>
                <span className="text-[0.68rem] font-semibold text-muted">
                  Listed {formatShortDate(studio.createdAt)}
                </span>
              </div>
              <h1 className="display mt-4 max-w-3xl text-[2.7rem] leading-[1.02] sm:text-5xl lg:text-[3.8rem]">
                {studio.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`size-3.5 ${
                          studio.rating >= index + 0.75
                            ? "fill-amber-500 text-amber-500"
                            : "text-amber-500/25"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="font-bold text-foreground">
                    {studio.rating > 0 ? studio.rating.toFixed(1) : "New"}
                  </span>
                  <span>
                    ({studio.reviewCount} {studio.reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5 text-brand" />
                  Up to {studio.capacity} people
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-3.5 text-brand" />
                  {studio.totalBookings} bookings completed
                </span>
              </div>
            </div>

            <Link
              href="/studios"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-muted transition hover:border-brand hover:text-brand"
            >
              <ArrowLeft className="size-3.5" />
              Back to marketplace
            </Link>
          </div>
        </div>
      </div>

      <div className="container-shell pb-20 pt-8 lg:pb-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="min-w-0 space-y-10">
            <StudioGallery
              title={studio.title}
              image={studio.image}
              gallery={studio.gallery}
              category={studio.category}
            />

            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  icon: Users,
                  label: "Capacity",
                  value: `Up to ${studio.capacity}`,
                },
                {
                  icon: Clock3,
                  label: "Minimum",
                  value: "1 hour",
                },
                {
                  icon: ShieldCheck,
                  label: "Deposit",
                  value: `${formatMoney(studio.securityDeposit)} refundable`,
                },
                {
                  icon: Sparkles,
                  label: "Hourly rate",
                  value: formatMoney(studio.hourlyRate),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <item.icon className="size-4 text-brand" strokeWidth={1.7} />
                  <p className="mt-2.5 font-display text-xl leading-none">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[0.58rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </section>

            <section>
              <p className="eyebrow">The space</p>
              <h2 className="section-title mt-3 text-[2rem] sm:text-4xl">
                Built for the work you make.
              </h2>
              <p className="mt-4 text-sm leading-7 text-foreground/78">
                {studio.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {studio.amenities.slice(0, 6).map((amenity) => (
                  <span key={amenity} className="chip">
                    <Check className="size-3 text-brand" />
                    {amenity}
                  </span>
                ))}
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-2xl">What&apos;s included</h2>
                  <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    {studio.amenities.length} amenities
                  </span>
                </div>
                <ul className="mt-4 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                  {studio.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/80"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                        <Check className="size-2.5" />
                      </span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5">
                <h2 className="flex items-center gap-2 font-display text-2xl">
                  <Info className="size-4 text-brand" />
                  House rules
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-foreground/75">
                  {studio.rules ||
                    "Treat the space and equipment with care. Load-in and load-out are included in your booked hours."}
                </p>
                <div className="mt-4 space-y-2 border-t border-line pt-4 text-[0.68rem] text-muted">
                  <p className="flex justify-between gap-3">
                    <span>Deposit</span>
                    <span className="font-bold text-foreground">
                      {formatMoney(studio.securityDeposit)}
                    </span>
                  </p>
                  <p className="flex justify-between gap-3">
                    <span>Cancellation</span>
                    <span className="font-bold text-foreground">Free while pending</span>
                  </p>
                  <p className="flex justify-between gap-3">
                    <span>Overtime</span>
                    <span className="font-bold text-foreground">Billed hourly</span>
                  </p>
                </div>
              </div>
            </section>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-brand/10 text-brand">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold">
                    Every booking is protected
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    Platform liability cover, verified host profiles and 24/7
                    support sit under every confirmed StudioSpace booking.
                  </p>
                </div>
              </div>
            </div>

            <ReviewSection
              studioId={studio._id}
              studioSlug={`/studios/${studio._id}`}
              initialReviews={reviews ?? []}
              rating={studio.rating}
              reviewCount={studio.reviewCount}
            />
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <BookingPanel studio={studio} />
            </div>
          </aside>
        </div>
      </div>

      <MobileBookingBar studio={studio} />

      {otherStudios.length > 0 && (
        <section className="section-pad border-t border-line bg-surface/25">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Keep exploring"
              title={
                <>
                  More {studio.category.toLowerCase()} spaces{" "}
                  <span className="text-brand">worth a look</span>.
                </>
              }
              action={{ label: "See all studios", href: "/studios" }}
            />
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherStudios.map((item) => (
                <StudioCard key={item._id} studio={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

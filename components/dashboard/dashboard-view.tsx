"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck2,
  CalendarClock,
  Check,
  CheckCircle2,
  Compass,
  Heart,
  Hourglass,
  Loader2,
  MapPin,
  Plus,
  ReceiptText,
  Star,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { MediaImage } from "@/components/ui/media-image";
import { StatusBadge } from "@/components/ui/status-badge";
import { apiRequest, getErrorMessage } from "@/lib/api";
import {
  formatDate,
  formatMoney,
  formatTime,
  todayISO,
} from "@/lib/utils";
import type { Booking, BookingStatus, Studio } from "@/types";

type ActionState = { id: string; status: BookingStatus } | null;

export function DashboardView() {
  const { user } = useAuth();
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [received, setReceived] = useState<Booking[]>([]);
  const [listings, setListings] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [action, setAction] = useState<ActionState>(null);
  const [declining, setDeclining] = useState<Booking | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [mine, hostBookings, hostListings] = await Promise.all([
        apiRequest<Booking[]>("/bookings/my-bookings"),
        apiRequest<Booking[]>("/bookings/received"),
        apiRequest<Studio[]>("/studios/my-listings"),
      ]);
      setMyBookings(mine);
      setReceived(hostBookings);
      setListings(hostListings);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const upcoming = useMemo(
    () =>
      myBookings
        .filter(
          (booking) =>
            booking.status === "Confirmed" && booking.date >= todayISO(),
        )
        .sort((a, b) => a.date.localeCompare(b.date)),
    [myBookings],
  );

  const pendingRequests = useMemo(
    () =>
      received
        .filter((booking) => booking.status === "Pending")
        .sort((a, b) => a.date.localeCompare(b.date)),
    [received],
  );

  const stats = useMemo(() => {
    const hostEarned = received
      .filter(
        (booking) =>
          booking.status === "Confirmed" || booking.status === "Completed",
      )
      .reduce((total, booking) => total + booking.total, 0);
    return {
      upcoming: upcoming.length,
      pending: pendingRequests.length,
      listings: listings.length,
      hostEarned,
      completed: myBookings.filter(
        (booking) => booking.status === "Completed",
      ).length,
    };
  }, [listings.length, myBookings, pendingRequests.length, received, upcoming.length]);

  async function setStatus(booking: Booking, status: BookingStatus) {
    setAction({ id: booking._id, status });
    try {
      await apiRequest<Booking>(`/bookings/${booking._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setReceived((current) =>
        current.map((item) =>
          item._id === booking._id ? { ...item, status } : item,
        ),
      );
      if (status === "Confirmed") {
        toast.success(
          `${booking.bookingCode} confirmed. The slot is locked for ${booking.userName}.`,
        );
      } else if (status === "Completed") {
        toast.success(`${booking.bookingCode} marked as completed.`);
      } else {
        toast.success(`${booking.bookingCode} was declined and released.`);
      }
      setDeclining(null);
    } catch (statusError) {
      toast.error(getErrorMessage(statusError));
    } finally {
      setAction(null);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-line bg-surface p-4"
            >
              <div className="skeleton h-4 w-4" />
              <div className="skeleton mt-3 h-7 w-16" />
              <div className="skeleton mt-2 h-3 w-24" />
            </div>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="skeleton h-5 w-40" />
              <div className="skeleton mt-5 h-20 w-full" />
              <div className="skeleton mt-3 h-20 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={CalendarClock}
        eyebrow="Dashboard unavailable"
        title="We couldn't load your workspace."
        description={error}
        actionLabel="Try again"
        onAction={() => void load()}
      />
    );
  }

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Your workspace</p>
          <h2 className="mt-2 font-display text-3xl leading-tight">
            Welcome back, {firstName}.
          </h2>
          <p className="mt-1 text-sm text-muted">
            Here is what needs your attention across bookings and listings.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/add-studio" className="btn btn-primary btn-sm">
            <Plus className="size-3.5" />
            Add studio
          </Link>
          <Link href="/studios" className="btn btn-outline btn-sm">
            <Compass className="size-3.5" />
            Explore
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: CalendarCheck2,
            label: "Upcoming shoots",
            value: String(stats.upcoming),
            hint: stats.upcoming ? "Confirmed and on the calendar" : "No confirmed shoots yet",
          },
          {
            icon: Hourglass,
            label: "Requests to review",
            value: String(stats.pending),
            hint: stats.pending ? "Waiting for your decision" : "Inbox is clear",
          },
          {
            icon: Building2,
            label: "Active listings",
            value: String(stats.listings),
            hint: stats.listings ? "Live in the marketplace" : "List your first room",
          },
          {
            icon: ReceiptText,
            label: "Host revenue",
            value: formatMoney(stats.hostEarned),
            hint: "Confirmed + completed bookings",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-4"
          >
            <stat.icon className="size-4 text-brand" />
            <p className="mt-2 font-display text-2xl leading-none">{stat.value}</p>
            <p className="mt-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-muted">
              {stat.label}
            </p>
            <p className="mt-1.5 hidden text-[0.62rem] text-muted sm:block">
              {stat.hint}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* Upcoming shoots */}
        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl leading-tight">
                Upcoming shoots
              </h3>
              <p className="mt-1 text-xs text-muted">
                Confirmed bookings that are still ahead of you.
              </p>
            </div>
            <Link
              href="/my-bookings"
              className="inline-flex shrink-0 items-center gap-1 text-[0.68rem] font-extrabold text-brand hover:underline"
            >
              All bookings
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-line-strong bg-background/50 p-5 text-center">
              <CalendarClock className="mx-auto size-7 text-brand/70" />
              <p className="mt-3 text-sm font-bold">No confirmed shoot days yet</p>
              <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted">
                Find a room, send a request and your confirmed days will show up
                here.
              </p>
              <Link href="/studios" className="btn btn-primary btn-sm mt-4">
                Browse studios
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {upcoming.slice(0, 3).map((booking) => (
                <Link
                  key={booking._id}
                  href={`/studios/${booking.studioId}`}
                  className="group flex gap-3 rounded-xl border border-line bg-background/60 p-2.5 transition hover:border-brand/40"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                    <MediaImage
                      src={booking.studioImage}
                      alt={booking.studioTitle}
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-1 text-sm font-bold transition group-hover:text-brand">
                        {booking.studioTitle}
                      </p>
                      <span className="shrink-0 text-[0.6rem] font-bold text-muted">
                        {booking.bookingCode}
                      </span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-[0.66rem] text-muted">
                      <CalendarCheck2 className="size-3 text-brand" />
                      {formatDate(booking.date)} · {formatTime(booking.startTime)}–
                      {formatTime(booking.endTime)}
                    </p>
                    <p className="mt-1 flex items-center justify-between gap-2 text-[0.66rem]">
                      <span className="truncate text-muted">
                        with {booking.ownerName}
                      </span>
                      <span className="font-display text-lg leading-none">
                        {formatMoney(booking.total)}
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Pending host requests */}
        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl leading-tight">
                Requests to review
              </h3>
              <p className="mt-1 text-xs text-muted">
                Pending guest requests for the spaces you host.
              </p>
            </div>
            <span className="chip shrink-0 text-[0.62rem]">
              <Hourglass className="size-3 text-brand" />
              {pendingRequests.length}
            </span>
          </div>

          {pendingRequests.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-line-strong bg-background/50 p-5 text-center">
              <CheckCircle2 className="mx-auto size-7 text-emerald-500" />
              <p className="mt-3 text-sm font-bold">Your request inbox is clear</p>
              <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted">
                When a creator asks for a slot, it lands here with the date, crew
                size and note.
              </p>
              {listings.length === 0 && (
                <Link href="/add-studio" className="btn btn-outline btn-sm mt-4">
                  List a space
                  <ArrowRight className="size-3.5" />
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {pendingRequests.slice(0, 3).map((booking) => {
                const busy = action?.id === booking._id;
                return (
                  <article
                    key={booking._id}
                    className="rounded-xl border border-line bg-background/60 p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-sm font-bold">
                          {booking.studioTitle}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.66rem] text-muted">
                          <span className="inline-flex items-center gap-1">
                            <CalendarCheck2 className="size-3 text-brand" />
                            {formatDate(booking.date)}
                          </span>
                          <span>
                            {formatTime(booking.startTime)}–
                            {formatTime(booking.endTime)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="size-3 text-brand" />
                            {booking.guests}
                          </span>
                        </p>
                      </div>
                      <span className="shrink-0 font-display text-lg leading-none">
                        {formatMoney(booking.total)}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="min-w-0 truncate text-[0.66rem] text-muted">
                        {booking.userName} · {booking.bookingCode}
                      </p>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          disabled={Boolean(action)}
                          onClick={() => setDeclining(booking)}
                          className="btn btn-sm border border-line text-muted hover:border-red-500/40 hover:text-red-500"
                        >
                          <X className="size-3.5" />
                          Decline
                        </button>
                        <button
                          type="button"
                          disabled={Boolean(action)}
                          onClick={() => void setStatus(booking, "Confirmed")}
                          className="btn btn-primary btn-sm"
                        >
                          {busy && action?.status === "Confirmed" ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <Check className="size-3.5" />
                          )}
                          Confirm
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
              {pendingRequests.length > 3 && (
                <p className="pt-1 text-center text-[0.66rem] text-muted">
                  +{pendingRequests.length - 3} more requests in My Bookings
                </p>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Listings */}
      <section className="mt-5 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl leading-tight">Your spaces</h3>
            <p className="mt-1 text-xs text-muted">
              Live listings, pricing and booking totals.
            </p>
          </div>
          <Link
            href="/my-listings"
            className="inline-flex shrink-0 items-center gap-1 text-[0.68rem] font-extrabold text-brand hover:underline"
          >
            Manage listings
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        {listings.length === 0 ? (
          <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-dashed border-line-strong bg-background/50 p-6 text-center sm:flex-row sm:text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
              <Building2 className="size-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-bold">You are not hosting yet</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Turn a room you already own into a bookable space. It takes a few
                minutes and you set every rule.
              </p>
            </div>
            <Link href="/add-studio" className="btn btn-primary btn-sm shrink-0">
              List your space
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {listings.slice(0, 3).map((studio) => (
              <Link
                key={studio._id}
                href={`/studios/${studio._id}`}
                className="group flex gap-3 rounded-xl border border-line bg-background/60 p-2.5 transition hover:border-brand/40"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                  <MediaImage
                    src={studio.image}
                    alt={studio.title}
                    sizes="96px"
                    className="transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-bold transition group-hover:text-brand">
                    {studio.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.62rem] text-muted">
                    <MapPin className="size-3 text-brand" />
                    <span className="truncate">{studio.location}</span>
                  </p>
                  <p className="mt-1 text-[0.62rem] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-amber-500" />
                      {studio.rating > 0 ? studio.rating.toFixed(1) : "New"}
                    </span>
                    <span className="mx-1.5">·</span>
                    {studio.totalBookings} booked
                  </p>
                  <p className="mt-0.5 font-display text-lg leading-none">
                    {formatMoney(studio.hourlyRate)}
                    <span className="ml-1 font-sans text-[0.55rem] font-bold uppercase text-muted">
                      / hr
                    </span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Quick actions */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          {
            href: "/my-bookings",
            icon: CalendarCheck2,
            title: "My Bookings",
            description: `${myBookings.length} total · ${stats.completed} completed`,
          },
          {
            href: "/wishlist",
            icon: Heart,
            title: "Saved Studios",
            description: "Rooms you want to come back to",
          },
          {
            href: "/how-it-works",
            icon: Compass,
            title: "How It Works",
            description: "The booking flow, start to wrap",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand/40"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                <item.icon className="size-4" />
              </span>
              <ArrowUpRight className="size-4 text-muted transition group-hover:text-brand" />
            </div>
            <p className="mt-3 text-sm font-extrabold">{item.title}</p>
            <p className="mt-0.5 text-[0.68rem] text-muted">{item.description}</p>
          </Link>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(declining)}
        onClose={() => {
          if (!action) setDeclining(null);
        }}
        onConfirm={() => {
          if (declining) void setStatus(declining, "Cancelled");
        }}
        busy={Boolean(action && declining && action.id === declining._id)}
        title="Decline this request?"
        description={
          declining
            ? `${declining.bookingCode} for ${declining.studioTitle} on ${formatDate(declining.date)} will be cancelled. The guest will see the declined status in My Bookings.`
            : ""
        }
        confirmLabel="Decline request"
        cancelLabel="Keep pending"
      />
    </>
  );
}

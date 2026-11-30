"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CalendarX2,
  CheckCircle2,
  Clock3,
  Download,
  Hourglass,
  Loader2,
  MapPin,
  ReceiptText,
  SearchX,
  Users,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { BookingCardSkeleton } from "@/components/ui/skeletons";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { MediaImage } from "@/components/ui/media-image";
import { StatusBadge } from "@/components/ui/status-badge";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { downloadBookingInvoice } from "@/lib/invoice";
import {
  cn,
  formatDate,
  formatMoney,
  formatTime,
  todayISO,
} from "@/lib/utils";
import type { Booking, BookingStatus } from "@/types";

type TabValue = "All" | BookingStatus;

const tabs: TabValue[] = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

export function MyBookingsView() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabValue>("All");
  const [selected, setSelected] = useState<Booking | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest<Booking[]>("/bookings/my-bookings");
      setBookings(
        [...data].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
      );
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(() => {
    return tabs.reduce<Record<TabValue, number>>(
      (result, tab) => {
        result[tab] =
          tab === "All"
            ? bookings.length
            : bookings.filter((booking) => booking.status === tab).length;
        return result;
      },
      { All: 0, Pending: 0, Confirmed: 0, Completed: 0, Cancelled: 0 },
    );
  }, [bookings]);

  const filtered = useMemo(
    () =>
      activeTab === "All"
        ? bookings
        : bookings.filter((booking) => booking.status === activeTab),
    [activeTab, bookings],
  );

  const stats = useMemo(() => {
    const active = bookings.filter((booking) => booking.status !== "Cancelled");
    return {
      upcoming: bookings.filter(
        (booking) =>
          booking.status === "Confirmed" && booking.date >= todayISO(),
      ).length,
      pending: bookings.filter((booking) => booking.status === "Pending").length,
      hours: active.reduce((total, booking) => total + booking.hours, 0),
      value: active.reduce((total, booking) => total + booking.total, 0),
    };
  }, [bookings]);

  async function confirmCancel() {
    if (!selected) return;
    setCancelling(true);
    try {
      await apiRequest<Booking>(`/bookings/${selected._id}/cancel`, {
        method: "PATCH",
        body: JSON.stringify({}),
      });
      setBookings((current) =>
        current.map((booking) =>
          booking._id === selected._id
            ? { ...booking, status: "Cancelled" }
            : booking,
        ),
      );
      toast.success(`Booking ${selected.bookingCode} was cancelled.`);
      setSelected(null);
    } catch (cancelError) {
      toast.error(getErrorMessage(cancelError));
    } finally {
      setCancelling(false);
    }
  }

  async function invoice(booking: Booking) {
    if (!user) return;
    setDownloading(booking._id);
    try {
      await downloadBookingInvoice(booking, user);
      toast.success(`Invoice ${booking.bookingCode} downloaded.`);
    } catch {
      toast.error("We couldn't generate that invoice. Please try again.");
    } finally {
      setDownloading(null);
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
        <div className="space-y-3.5 pt-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <BookingCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={CalendarX2}
        eyebrow="Could not load bookings"
        title="Your shoot days are temporarily out of reach."
        description={error}
        actionLabel="Try again"
        onAction={() => void load()}
      />
    );
  }

  if (bookings.length === 0) {
    return (
      <EmptyState
        icon={CalendarX2}
        eyebrow="No bookings yet"
        title="Your first shoot day starts with a search."
        description="Browse cyc walls, stages, podcast lounges and music suites, then send a request. Every booking you make will live here with its status, invoice and host details."
        actionLabel="Explore studios"
        actionHref="/studios"
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: CheckCircle2,
            label: "Upcoming shoots",
            value: String(stats.upcoming),
          },
          {
            icon: Hourglass,
            label: "Awaiting host",
            value: String(stats.pending),
          },
          {
            icon: Clock3,
            label: "Hours booked",
            value: String(stats.hours),
          },
          {
            icon: ReceiptText,
            label: "Booked value",
            value: formatMoney(stats.value),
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
          </div>
        ))}
      </div>

      <div className="mt-7 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-extrabold transition",
              activeTab === tab
                ? "border-brand bg-brand text-brand-ink"
                : "border-line bg-surface text-muted hover:border-brand/40 hover:text-brand",
            )}
          >
            {tab}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[0.58rem]",
                activeTab === tab
                  ? "bg-brand-ink/15 text-brand-ink"
                  : "bg-surface-2 text-muted",
              )}
            >
              {counts[tab]}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5">
        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            eyebrow={`No ${activeTab.toLowerCase()} bookings`}
            title="Nothing in this lane right now."
            description={
              activeTab === "All"
                ? "Your booking history will appear here."
                : `You have no ${activeTab.toLowerCase()} bookings. Switch tabs to see the rest of your history.`
            }
            actionLabel="View all bookings"
            onAction={() => setActiveTab("All")}
          />
        ) : (
          <div className="space-y-3.5">
            {filtered.map((booking) => {
              const isUpcoming = booking.date >= todayISO();
              const canCancel =
                (booking.status === "Pending" ||
                  booking.status === "Confirmed") &&
                isUpcoming;
              const canInvoice = booking.status !== "Pending";
              return (
                <article
                  key={booking._id}
                  className={cn(
                    "group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-brand/35 sm:flex-row",
                    booking.status === "Cancelled" && "opacity-80",
                  )}
                >
                  <Link
                    href={`/studios/${booking.studioId}`}
                    className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:aspect-auto sm:h-36 sm:w-52"
                  >
                    <MediaImage
                      src={booking.studioImage}
                      alt={booking.studioTitle}
                      sizes="(max-width: 640px) 100vw, 208px"
                      className="transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 text-[0.55rem] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur">
                      {booking.studioCategory}
                    </span>
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                          <span>{booking.bookingCode}</span>
                          <span className="size-1 rounded-full bg-brand" />
                          <span>Booked {formatDate(booking.createdAt)}</span>
                        </div>
                        <Link href={`/studios/${booking.studioId}`}>
                          <h3 className="mt-1.5 font-display text-2xl leading-tight transition group-hover:text-brand">
                            {booking.studioTitle}
                          </h3>
                        </Link>
                      </div>
                      <StatusBadge status={booking.status} />
                    </div>

                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] font-semibold text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3 text-brand" />
                        {booking.studioLocation}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="size-3 text-brand" />
                        {formatDate(booking.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="size-3 text-brand" />
                        {formatTime(booking.startTime)} –{" "}
                        {formatTime(booking.endTime)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="size-3 text-brand" />
                        {booking.guests}{" "}
                        {booking.guests === 1 ? "person" : "people"}
                      </span>
                    </p>

                    {booking.note && (
                      <p className="mt-2 line-clamp-1 text-xs text-muted">
                        &ldquo;{booking.note}&rdquo;
                      </p>
                    )}

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line pt-3">
                      <div>
                        <p className="text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                          Total · hosted by {booking.ownerName}
                        </p>
                        <p className="font-display text-2xl leading-none">
                          {formatMoney(booking.total)}
                          <span className="ml-2 font-sans text-[0.58rem] font-bold text-muted">
                            + {formatMoney(booking.securityDeposit)} deposit
                          </span>
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {canInvoice && (
                          <button
                            type="button"
                            onClick={() => void invoice(booking)}
                            disabled={downloading === booking._id}
                            className="btn btn-outline btn-sm"
                          >
                            {downloading === booking._id ? (
                              <Loader2 className="size-3.5 animate-spin" />
                            ) : (
                              <Download className="size-3.5" />
                            )}
                            Invoice
                          </button>
                        )}
                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setSelected(booking)}
                            className="btn btn-sm border border-red-500/25 bg-red-500/5 text-red-500 hover:bg-red-500/10"
                          >
                            <XCircle className="size-3.5" />
                            Cancel
                          </button>
                        )}
                        <Link
                          href={`/studios/${booking.studioId}`}
                          className="btn btn-ghost btn-sm"
                        >
                          View studio
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(selected)}
        onClose={() => {
          if (!cancelling) setSelected(null);
        }}
        onConfirm={() => void confirmCancel()}
        busy={cancelling}
        title="Cancel this booking?"
        description={
          selected
            ? `${selected.bookingCode} at ${selected.studioTitle} on ${formatDate(selected.date)} will move to Cancelled. The host will see the change and the hours may be released to other creators.`
            : ""
        }
        confirmLabel="Cancel booking"
        cancelLabel="Keep booking"
      />
    </>
  );
}

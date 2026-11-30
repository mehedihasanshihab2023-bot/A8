"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { BookingModal } from "@/components/studio/booking-modal";
import { useWishlist } from "@/components/wishlist-provider";
import { Avatar } from "@/components/ui/avatar";
import { formatMoney } from "@/lib/utils";
import type { Studio } from "@/types";

export function MobileBookingBar({ studio }: { studio: Studio }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-2xl leading-none">
              {formatMoney(studio.hourlyRate)}
              <span className="ml-1 font-sans text-[0.6rem] font-bold uppercase tracking-wider text-muted">
                / hr
              </span>
            </p>
            <p className="mt-0.5 text-[0.6rem] font-semibold text-muted">
              {studio.rating > 0 ? `${studio.rating.toFixed(1)} ★` : "New"} · Up to{" "}
              {studio.capacity} people
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn btn-primary"
          >
            Book Workspace Now
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <BookingModal studio={studio} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export function BookingPanel({ studio }: { studio: Studio }) {
  const [open, setOpen] = useState(false);
  const { isSaved, toggle, pending } = useWishlist();
  const saved = isSaved(studio._id);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: studio.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Studio link copied to your clipboard.");
    } catch {
      // User dismissed the native share sheet — no toast needed.
    }
  }

  return (
    <>
      <div className="card-surface overflow-hidden">
        <div className="border-b border-line bg-surface-2/45 p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                Hourly rate
              </p>
              <p className="mt-1 font-display text-4xl leading-none">
                {formatMoney(studio.hourlyRate)}
                <span className="ml-1 font-sans text-[0.66rem] font-bold uppercase tracking-wider text-muted">
                  / hr
                </span>
              </p>
            </div>
            <div className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              <span className="mr-1 text-amber-500">★</span>
              {studio.rating > 0 ? studio.rating.toFixed(1) : "New"}
              {studio.reviewCount > 0 && (
                <span className="ml-1 font-semibold opacity-70">
                  ({studio.reviewCount})
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-[0.7rem] font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5 text-brand" />
              Up to {studio.capacity} people
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-brand" />
              {formatMoney(studio.securityDeposit)} deposit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-brand" />
              {studio.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5 text-brand" />
              Hourly booking
            </span>
          </div>
        </div>

        <div className="p-5">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn btn-primary w-full"
          >
            Book Workspace Now
            <ArrowRight className="size-4" />
          </button>
          <p className="mt-3 flex items-start gap-1.5 text-[0.66rem] leading-relaxed text-muted">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
            Request first, pay after host confirmation. Free cancellation while
            pending.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => void share()}
              className="btn btn-outline btn-sm flex-1"
            >
              <Share2 className="size-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={() => void toggle(studio._id, studio.title)}
              disabled={pending === studio._id}
              className={`btn btn-sm flex-1 ${
                saved
                  ? "border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/15"
                  : "btn-outline"
              }`}
            >
              <Heart className={`size-3.5 ${saved ? "fill-current" : ""}`} />
              {saved ? "Saved" : "Save"}
            </button>
          </div>

          <div className="my-5 h-px bg-line" />

          <div className="flex items-center gap-3">
            <Avatar
              src={studio.ownerPhoto}
              name={studio.ownerName}
              className="size-11"
              ring
            />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-bold">
                {studio.ownerName}
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[0.56rem] font-extrabold uppercase tracking-[0.08em] text-emerald-600 dark:text-emerald-400">
                  <Check className="size-2.5" />
                  Verified
                </span>
              </p>
              <p className="truncate text-[0.68rem] text-muted">{studio.ownerEmail}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
            <div>
              <p className="font-display text-xl">{studio.totalBookings}</p>
              <p className="text-[0.56rem] font-extrabold uppercase tracking-[0.1em] text-muted">
                Bookings
              </p>
            </div>
            <div>
              <p className="font-display text-xl">
                {studio.reviewCount > 0 ? studio.rating.toFixed(1) : "New"}
              </p>
              <p className="text-[0.56rem] font-extrabold uppercase tracking-[0.1em] text-muted">
                Rating
              </p>
            </div>
            <div>
              <p className="font-display text-xl">1h</p>
              <p className="text-[0.56rem] font-extrabold uppercase tracking-[0.1em] text-muted">
                Reply time
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-dashed border-line-strong bg-surface/50 p-4">
        <p className="flex items-center gap-2 text-xs font-extrabold">
          <Sparkles className="size-4 text-brand" />
          Need a custom block?
        </p>
        <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
          Multi-day shoots, recurring podcasts and full buyouts are welcome. Book a
          standard window and add your requirements in the host note.
        </p>
        <Link
          href="/how-it-works"
          className="mt-2 inline-flex items-center gap-1 text-[0.68rem] font-bold text-brand hover:underline"
        >
          Read the booking guide
          <ArrowRight className="size-3" />
        </Link>
      </div>

      <BookingModal studio={studio} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

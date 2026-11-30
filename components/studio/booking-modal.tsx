"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Loader2,
  LockKeyhole,
  Minus,
  Plus,
  ShieldCheck,
  TriangleAlert,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { Modal } from "@/components/ui/modal";
import { apiRequest, getErrorMessage } from "@/lib/api";
import {
  addDaysISO,
  cn,
  formatMoney,
  formatTime,
  minutesToTime,
  timeToMinutes,
  todayISO,
} from "@/lib/utils";
import type { Availability, Booking, Studio } from "@/types";

const START_HOURS = Array.from({ length: 14 }, (_, index) => 8 + index);
const END_HOURS = Array.from({ length: 15 }, (_, index) => 8 + index + 1);

export function BookingModal({
  studio,
  open,
  onClose,
}: {
  studio: Studio;
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { user } = useAuth();
  const [date, setDate] = useState(addDaysISO(1));
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("13:00");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoadingAvailability(true);
    setError(null);

    apiRequest<Availability>(
      `/studios/${studio._id}/availability?date=${encodeURIComponent(date)}`,
    )
      .then((data) => {
        if (active) setAvailability(data);
      })
      .catch((availabilityError) => {
        if (active) {
          setAvailability(null);
          setError(getErrorMessage(availabilityError));
        }
      })
      .finally(() => {
        if (active) setLoadingAvailability(false);
      });

    return () => {
      active = false;
    };
  }, [date, open, reloadToken, studio._id]);

  useEffect(() => {
    if (!open) {
      setError(null);
      setSubmitting(false);
    }
  }, [open]);

  const bookedSlots = availability?.bookedSlots ?? [];
  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);
  const hours = Math.max(0, (endMinutes - startMinutes) / 60);

  const conflict = useMemo(
    () =>
      bookedSlots.find(
        (slot) =>
          startMinutes < timeToMinutes(slot.endTime) &&
          timeToMinutes(slot.startTime) < endMinutes,
      ),
    [bookedSlots, endMinutes, startMinutes],
  );

  const subtotal = Math.round(hours * studio.hourlyRate * 100) / 100;
  const serviceFee = Math.round(subtotal * 0.05 * 100) / 100;
  const total = Math.round((subtotal + serviceFee) * 100) / 100;

  const endOptions = END_HOURS.filter((hour) => hour > startMinutes / 60);
  const valid =
    Boolean(user) &&
    Boolean(date) &&
    hours >= 1 &&
    hours <= 12 &&
    !conflict &&
    guests >= 1 &&
    guests <= studio.capacity;

  async function submit() {
    if (!user) {
      setError("Sign in to send a booking request.");
      return;
    }
    if (!valid) {
      const message = conflict
        ? "That window overlaps an existing booking. Pick different hours."
        : "Choose a valid date, time window and guest count.";
      setError(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await apiRequest<Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify({
          studioId: studio._id,
          date,
          startTime,
          endTime,
          guests,
          note: note.trim(),
        }),
      });
      toast.success(
        `Booking request sent to ${studio.ownerName}. It is pending host confirmation.`,
      );
      onClose();
      router.push("/my-bookings");
      router.refresh();
    } catch (submitError) {
      const message = getErrorMessage(submitError);
      setError(message);
      toast.error(message);
      setReloadToken((token) => token + 1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Book this workspace"
      description={`${studio.title} · ${studio.location}`}
      size="lg"
    >
      {!user ? (
        <div className="rounded-2xl border border-line bg-surface-2/60 p-6 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full border border-brand/25 bg-brand/10 text-brand">
            <LockKeyhole className="size-6" />
          </span>
          <h3 className="mt-4 font-display text-2xl">Sign in to request a slot</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Bookings are tied to a verified account so hosts know who is coming
            and can confirm your request securely.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            <Link
              href={`/login?next=${encodeURIComponent(`/studios/${studio._id}`)}`}
              className="btn btn-primary"
            >
              Sign in to book
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href={`/register?from=booking&next=${encodeURIComponent(`/studios/${studio._id}`)}`}
              className="btn btn-outline"
            >
              Create an account
            </Link>
          </div>
          <p className="mt-4 text-[0.68rem] text-muted">
            {formatMoney(studio.hourlyRate)} / hour ·{" "}
            {formatMoney(studio.securityDeposit)} refundable deposit
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-3 text-xs font-semibold text-red-600 dark:text-red-300"
            >
              <TriangleAlert className="mt-0.5 size-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-date" className="label">
                Shoot date
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input
                  id="booking-date"
                  type="date"
                  min={todayISO()}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="field pl-10"
                />
              </div>
            </div>
            <div>
              <span className="label">Availability</span>
              <div className="flex h-[2.85rem] items-center gap-2 rounded-xl border border-line bg-surface-2/60 px-3.5 text-xs font-semibold">
                {loadingAvailability ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin text-brand" />
                    Checking the calendar…
                  </>
                ) : bookedSlots.length === 0 ? (
                  <>
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Open all day — {availability?.date ?? date}
                  </>
                ) : (
                  <>
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    {bookedSlots.length} booked{" "}
                    {bookedSlots.length === 1 ? "window" : "windows"}
                  </>
                )}
              </div>
            </div>
          </div>

          {bookedSlots.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-2/40 p-3">
              <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                Already booked
              </span>
              {bookedSlots.map((slot) => (
                <span
                  key={slot._id}
                  className="chip border-amber-500/25 bg-amber-500/10 text-[0.65rem] text-amber-700 dark:text-amber-300"
                >
                  <Clock3 className="size-3" />
                  {formatTime(slot.startTime)} – {formatTime(slot.endTime)}
                </span>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="booking-start" className="label">
                Start time
              </label>
              <select
                id="booking-start"
                value={startTime}
                onChange={(event) => {
                  const nextStart = event.target.value;
                  setStartTime(nextStart);
                  if (timeToMinutes(endTime) <= timeToMinutes(nextStart)) {
                    setEndTime(
                      minutesToTime(
                        Math.min(22 * 60, timeToMinutes(nextStart) + 120),
                      ),
                    );
                  }
                }}
                className="field"
              >
                {START_HOURS.map((hour) => (
                  <option key={hour} value={`${String(hour).padStart(2, "0")}:00`}>
                    {formatTime(`${String(hour).padStart(2, "0")}:00`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="booking-end" className="label">
                End time
              </label>
              <select
                id="booking-end"
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                className="field"
              >
                {endOptions.map((hour) => (
                  <option key={hour} value={`${String(hour).padStart(2, "0")}:00`}>
                    {formatTime(`${String(hour).padStart(2, "0")}:00`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="label">Crew size</span>
              <div className="flex h-[2.85rem] items-center justify-between rounded-xl border border-line bg-surface px-2">
                <button
                  type="button"
                  aria-label="Remove a guest"
                  onClick={() => setGuests((value) => Math.max(1, value - 1))}
                  className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-foreground"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                  <Users className="size-3.5 text-brand" />
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label="Add a guest"
                  onClick={() =>
                    setGuests((value) => Math.min(studio.capacity, value + 1))
                  }
                  className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-foreground"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>
          </div>

          {conflict && (
            <p className="flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <TriangleAlert className="size-4 shrink-0" />
              Those hours overlap a booking from {formatTime(conflict.startTime)} to{" "}
              {formatTime(conflict.endTime)}. Pick another window.
            </p>
          )}

          <div>
            <label htmlFor="booking-note" className="label">
              Note for the host <span className="text-muted/70">(optional)</span>
            </label>
            <textarea
              id="booking-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Tell the host about your shoot, load-in needs or equipment."
              className="field min-h-20"
              maxLength={500}
            />
          </div>

          <div className="rounded-2xl border border-line bg-surface-2/50 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">
                {formatMoney(studio.hourlyRate)} × {hours} {hours === 1 ? "hour" : "hours"}
              </span>
              <span className="font-bold">{formatMoney(subtotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted">Service fee (5%)</span>
              <span className="font-bold">{formatMoney(serviceFee)}</span>
            </div>
            <div className="my-3 h-px bg-line" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted">
                Total due
              </span>
              <span className="font-display text-2xl">{formatMoney(total)}</span>
            </div>
            <p className="mt-2 text-[0.66rem] text-muted">
              Plus a refundable {formatMoney(studio.securityDeposit)} security
              deposit. Nothing is charged until the host confirms.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-1.5 text-[0.66rem] text-muted">
              <ShieldCheck className="size-3.5 text-emerald-500" />
              Free cancellation while the request is pending.
            </p>
            <button
              type="button"
              onClick={() => void submit()}
              disabled={submitting || loadingAvailability || Boolean(conflict)}
              className={cn("btn btn-primary", !valid && "opacity-60")}
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending request…
                </>
              ) : (
                <>
                  Send booking request
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

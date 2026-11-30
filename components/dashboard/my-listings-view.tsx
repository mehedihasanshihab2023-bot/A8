"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CalendarCheck2,
  Eye,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { MediaImage } from "@/components/ui/media-image";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Spinner } from "@/components/ui/spinner";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/utils";
import type { Studio } from "@/types";

export function MyListingsView() {
  const router = useRouter();
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest<Studio[]>("/studios/my-listings");
      setStudios(data);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function confirmDelete() {
    if (!selected) return;
    setDeleting(true);
    try {
      await apiRequest<{ id: string }>(`/studios/${selected._id}`, {
        method: "DELETE",
      });
      setStudios((current) =>
        current.filter((studio) => studio._id !== selected._id),
      );
      toast.success(`“${selected.title}” was deleted.`);
      setSelected(null);
      router.refresh();
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError));
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-20">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-muted">Loading your listings…</p>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={Building2}
        title="We couldn't load your listings."
        description={error}
        actionLabel="Try again"
        onAction={() => void load()}
      />
    );
  }

  if (studios.length === 0) {
    return (
      <EmptyState
        icon={Building2}
        eyebrow="No listings yet"
        title="Your first studio could be live tonight."
        description="Publish a photo studio, stage, podcast lounge or workshop. Set your own rate and hours, then let creators find you."
        actionLabel="Add your first studio"
        actionHref="/add-studio"
      />
    );
  }

  const totalBookings = studios.reduce(
    (total, studio) => total + (studio.totalBookings ?? 0),
    0,
  );
  const averageRating =
    studios.filter((studio) => studio.rating > 0).length > 0
      ? studios
          .filter((studio) => studio.rating > 0)
          .reduce((total, studio) => total + studio.rating, 0) /
        studios.filter((studio) => studio.rating > 0).length
      : 0;

  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: Building2,
            label: "Active listings",
            value: String(studios.length),
          },
          {
            icon: CalendarCheck2,
            label: "Bookings earned",
            value: String(totalBookings),
          },
          {
            icon: Star,
            label: "Avg. rating",
            value: averageRating ? averageRating.toFixed(1) : "New",
          },
          {
            icon: Users,
            label: "Total capacity",
            value: String(
              studios.reduce((total, studio) => total + studio.capacity, 0),
            ),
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

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Your spaces</h2>
          <p className="text-xs text-muted">
            Update pricing, fix a typo or retire a listing.
          </p>
        </div>
        <Link href="/add-studio" className="btn btn-primary btn-sm">
          <Plus className="size-3.5" />
          Add new studio
        </Link>
      </div>

      <div className="space-y-3.5">
        {studios.map((studio) => (
          <article
            key={studio._id}
            className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-brand/35 sm:flex-row"
          >
            <Link
              href={`/studios/${studio._id}`}
              className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:aspect-auto sm:h-32 sm:w-48"
            >
              <MediaImage
                src={studio.image}
                alt={studio.title}
                sizes="(max-width: 640px) 100vw, 192px"
                className="transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-2 top-2 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 text-[0.55rem] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur">
                {studio.category}
              </span>
            </Link>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link href={`/studios/${studio._id}`}>
                    <h3 className="font-display text-2xl leading-tight transition group-hover:text-brand">
                      {studio.title}
                    </h3>
                  </Link>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] font-semibold text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3 text-brand" />
                      {studio.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3 text-brand" />
                      {studio.capacity} people
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-amber-500" />
                      {studio.rating > 0 ? studio.rating.toFixed(1) : "New"}
                      {studio.reviewCount > 0 && ` (${studio.reviewCount})`}
                    </span>
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.1em] text-emerald-600 dark:text-emerald-400 sm:inline-flex">
                  Live
                </span>
              </div>

              <p className="mt-2 line-clamp-1 text-xs text-muted">
                {studio.overview}
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                <div className="flex items-center gap-4">
                  <p className="font-display text-2xl leading-none">
                    {formatMoney(studio.hourlyRate)}
                    <span className="ml-1 font-sans text-[0.58rem] font-bold uppercase tracking-wider text-muted">
                      / hr
                    </span>
                  </p>
                  <p className="text-[0.64rem] text-muted">
                    <span className="font-bold text-foreground">
                      {studio.totalBookings}
                    </span>{" "}
                    bookings
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/studios/${studio._id}`}
                    className="btn btn-ghost btn-sm"
                    title="View public listing"
                  >
                    <Eye className="size-3.5" />
                    <span className="hidden sm:inline">View</span>
                  </Link>
                  <Link
                    href={`/studios/edit/${studio._id}`}
                    className="btn btn-outline btn-sm"
                  >
                    <Pencil className="size-3.5" />
                    Update
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelected(studio)}
                    className="btn btn-sm border border-red-500/25 bg-red-500/5 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(selected)}
        onClose={() => {
          if (!deleting) setSelected(null);
        }}
        onConfirm={() => void confirmDelete()}
        busy={deleting}
        title="Delete this studio?"
        description={
          selected
            ? `“${selected.title}” will be removed from the marketplace and your public listing. Existing bookings stay on record. This cannot be undone.`
            : ""
        }
        confirmLabel="Delete studio"
        cancelLabel="Keep listing"
      />

      {deleting && (
        <span className="sr-only" aria-live="polite">
          <Loader2 className="size-1 animate-spin" />
          Deleting studio
        </span>
      )}
    </>
  );
}

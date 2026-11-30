"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { StudioCard } from "@/components/studio-card";
import { EmptyState } from "@/components/ui/empty-state";
import { StudioGridSkeleton } from "@/components/ui/skeletons";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/utils";
import type { Studio } from "@/types";

export function WishlistView() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest<Studio[]>("/wishlist");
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

  const summary = useMemo(() => {
    const rated = studios.filter((studio) => studio.rating > 0);
    return {
      count: studios.length,
      cheapest: studios.length
        ? Math.min(...studios.map((studio) => studio.hourlyRate))
        : 0,
      rating: rated.length
        ? rated.reduce((total, studio) => total + studio.rating, 0) / rated.length
        : 0,
      capacity: studios.reduce((total, studio) => total + studio.capacity, 0),
    };
  }, [studios]);

  if (loading) {
    return (
      <div className="space-y-6">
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
        <StudioGridSkeleton count={6} />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={Heart}
        eyebrow="Wishlist unavailable"
        title="We couldn't load your saved studios."
        description={error}
        actionLabel="Try again"
        onAction={() => void load()}
      />
    );
  }

  if (studios.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        eyebrow="Nothing saved yet"
        title="Start a shortlist for your next shoot."
        description="Tap the heart on any studio and it will wait for you here — with its price, location and availability in one place."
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
            icon: Heart,
            label: "Saved studios",
            value: String(summary.count),
          },
          {
            icon: Star,
            label: "Avg. rating",
            value: summary.rating ? summary.rating.toFixed(1) : "New",
          },
          {
            icon: MapPin,
            label: "From",
            value: `${formatMoney(summary.cheapest)}/hr`,
          },
          {
            icon: Users,
            label: "Combined capacity",
            value: String(summary.capacity),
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

      <div className="mb-5 mt-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Your shortlist</h2>
          <p className="text-xs text-muted">
            Tap the heart again to remove a room from this list.
          </p>
        </div>
        <Link href="/studios" className="btn btn-outline btn-sm">
          <Compass className="size-3.5" />
          Add more studios
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio) => (
          <StudioCard
            key={studio._id}
            studio={studio}
            onWishlistToggled={(saved) => {
              if (!saved) {
                setStudios((current) =>
                  current.filter((item) => item._id !== studio._id),
                );
              }
            }}
          />
        ))}
      </div>
    </>
  );
}

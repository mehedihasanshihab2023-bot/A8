import { cn } from "@/lib/utils";

export function StudioCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-surface",
        className,
      )}
    >
      <div className="skeleton aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <div className="flex gap-2">
          <div className="skeleton h-3 w-24" />
          <div className="skeleton h-3 w-16" />
        </div>
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-5/6" />
        <div className="flex items-center justify-between border-t border-line pt-4">
          <div className="skeleton h-8 w-20" />
          <div className="skeleton h-8 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function StudioGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <StudioCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function BookingCardSkeleton() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="skeleton h-28 w-full rounded-xl sm:w-40" />
        <div className="flex-1 space-y-3">
          <div className="flex justify-between gap-3">
            <div className="skeleton h-4 w-28" />
            <div className="skeleton h-6 w-20 rounded-full" />
          </div>
          <div className="skeleton h-6 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
          <div className="flex gap-2 pt-2">
            <div className="skeleton h-9 w-28 rounded-full" />
            <div className="skeleton h-9 w-24 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-2xl border border-line bg-surface p-5">
          <div className="skeleton h-3 w-20" />
          <div className="skeleton mt-3 h-8 w-16" />
          <div className="skeleton mt-2 h-3 w-28" />
        </div>
      ))}
    </div>
  );
}

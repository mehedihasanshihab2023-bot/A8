import { StudioGridSkeleton } from "@/components/ui/skeletons";
import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div>
      <div className="container-shell py-14">
        <div className="flex items-center gap-3">
          <Spinner size="sm" />
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted">
            Setting the lights…
          </p>
        </div>
        <div className="skeleton mt-8 h-12 w-2/3 max-w-xl" />
        <div className="skeleton mt-4 h-4 w-1/2 max-w-md" />
        <div className="mt-10">
          <StudioGridSkeleton />
        </div>
      </div>
    </div>
  );
}

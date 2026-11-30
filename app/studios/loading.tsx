import { StudioGridSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div>
      <div className="border-b border-line bg-surface/30">
        <div className="container-shell py-14">
          <div className="skeleton h-3 w-32" />
          <div className="skeleton mt-5 h-12 w-3/4 max-w-2xl" />
          <div className="skeleton mt-4 h-4 w-1/2 max-w-xl" />
        </div>
      </div>
      <div className="container-shell py-10">
        <div className="skeleton mb-8 h-20 w-full rounded-2xl" />
        <StudioGridSkeleton count={9} />
      </div>
    </div>
  );
}

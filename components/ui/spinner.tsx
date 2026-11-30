import { Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions = {
    sm: "size-5",
    md: "size-8",
    lg: "size-12",
  }[size];

  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      <Aperture
        className={cn(dimensions, "animate-spin text-brand")}
        strokeWidth={1.4}
        style={{ animationDuration: "1.8s" }}
        aria-hidden="true"
      />
    </span>
  );
}

export function LoadingState({
  label = "Opening the studio…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 py-24 text-center",
        className,
      )}
    >
      <div className="relative grid size-16 place-items-center rounded-full border border-brand/25 bg-brand/10">
        <span className="absolute inset-0 rounded-full border border-brand/20 animate-ping" />
        <Spinner />
      </div>
      <p className="text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

export function InlineLoading({ label = "Loading" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <Spinner size="sm" />
      {label}
    </span>
  );
}
